package com.clipforge.engine

import android.media.MediaCodec
import android.media.MediaCodecInfo
import android.media.MediaExtractor
import android.media.MediaFormat
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import kotlin.math.roundToInt
import kotlin.math.roundToLong

/**
 * WP-9 (sesli export): projedeki audio kliplerini dosyalarından çözüp 44.1 kHz mono PCM'e
 * indirger ve export zaman penceresine karıştırır. Kaynak dosyalar MediaTransfers düzeninde
 * `media/files/<asset_id>.<uzantı>` altında aranır. Çözümlenemeyen klip sessizce atlanır
 * (export görseli her koşulda üretilir).
 *
 * Gain: klip `volume` alanı + `volume` keyframe'leri (KeyframeEvaluator, local ms) —
 * preview'daki MediaPlayer davranışı ile aynı semantik.
 */
class AudioMixer(private val mediaFiles: File, private val project: JSONObject) {

    class ClipAudio(
        val clip: JSONObject,
        val startMs: Long,
        val durMs: Long,
        val srcInMs: Long,
        val pcm: ShortArray
    )

    private val clips = ArrayList<ClipAudio>()
    val isEmpty: Boolean get() = clips.isEmpty()

    init {
        val assets = project.optJSONArray("assets") ?: JSONArray()
        val assetIds = HashSet<String>()
        for (i in 0 until assets.length()) {
            val a = assets.optJSONObject(i) ?: continue
            if (a.optString("type") == "audio") assetIds.add(a.getString("id"))
        }
        val tracks = project.optJSONArray("tracks") ?: JSONArray()
        for (t in 0 until tracks.length()) {
            val track = tracks.optJSONObject(t) ?: continue
            if (track.optString("type") != "audio") continue
            val trackClips = track.optJSONArray("clips") ?: JSONArray()
            for (c in 0 until trackClips.length()) {
                val clip = trackClips.optJSONObject(c) ?: continue
                if (clip.optString("kind") != "audio") continue
                val assetId = clip.optString("asset_id")
                if (assetId !in assetIds && mediaFiles.listFiles()?.none { it.name.startsWith("$assetId.") } == true) continue
                val file = resolveFile(assetId) ?: continue
                val pcm = try { decodeMono44k(file) } catch (e: Exception) { continue }
                if (pcm.isEmpty()) continue
                clips.add(ClipAudio(clip, clip.optLong("timeline_start_ms", 0),
                    clip.optLong("duration_ms", 0), clip.optLong("source_in_ms", 0), pcm))
            }
        }
        clips.sortBy { it.startMs }
    }

    private fun resolveFile(assetId: String): File? =
        mediaFiles.listFiles()?.filter { it.name.startsWith("$assetId.") }?.maxByOrNull { it.length() }

    /** Ses kanalını MediaExtractor + MediaCodec ile mono 44.1 kHz ShortArray'e çözer. */
    private fun decodeMono44k(file: File): ShortArray {
        val extractor = MediaExtractor()
        try {
            extractor.setDataSource(file.absolutePath)
            var trackIndex = -1
            var format: MediaFormat? = null
            for (i in 0 until extractor.trackCount) {
                val f = extractor.getTrackFormat(i)
                if (f.getString(MediaFormat.KEY_MIME)?.startsWith("audio/") == true) {
                    trackIndex = i; format = f; break
                }
            }
            if (trackIndex < 0 || format == null) return ShortArray(0)
            extractor.selectTrack(trackIndex)
            val mime = format.getString(MediaFormat.KEY_MIME)!!
            val codec = MediaCodec.createDecoderByType(mime)
            codec.configure(format, null, null, 0)
            codec.start()
            val raw = ArrayList<ShortArray>() // kanal aralıklı ham bloklar
            var srcRate = format.getInteger(MediaFormat.KEY_SAMPLE_RATE)
            var srcChannels = format.getInteger(MediaFormat.KEY_CHANNEL_COUNT)
            val info = MediaCodec.BufferInfo()
            var eos = false
            var inputDone = false
            while (!eos) {
                if (!inputDone) {
                    val idx = codec.dequeueInputBuffer(10_000)
                    if (idx >= 0) {
                        val buf = codec.getInputBuffer(idx)!!
                        val n = extractor.readSampleData(buf, 0)
                        if (n < 0) { codec.queueInputBuffer(idx, 0, 0, 0, MediaCodec.BUFFER_FLAG_END_OF_STREAM); inputDone = true }
                        else { codec.queueInputBuffer(idx, 0, n, extractor.sampleTime, 0); extractor.advance() }
                    }
                }
                val out = codec.dequeueOutputBuffer(info, 10_000)
                when {
                    out == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED -> {
                        val f = codec.outputFormat
                        if (f.containsKey(MediaFormat.KEY_SAMPLE_RATE)) srcRate = f.getInteger(MediaFormat.KEY_SAMPLE_RATE)
                        if (f.containsKey(MediaFormat.KEY_CHANNEL_COUNT)) srcChannels = f.getInteger(MediaFormat.KEY_CHANNEL_COUNT)
                    }
                    out >= 0 -> {
                        if (info.size > 0) {
                            val buf = codec.getOutputBuffer(out)!!
                            buf.position(info.offset); buf.limit(info.offset + info.size)
                            val samples = info.size / 2 // 16-bit PCM
                            val block = ShortArray(samples)
                            for (s in 0 until samples) block[s] = buf.getShort()
                            raw.add(block)
                        }
                        codec.releaseOutputBuffer(out, false)
                        if (info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM != 0) eos = true
                    }
                }
                if (raw.size * 2048 > MAX_DECODE_SAMPLES) break // bellek guard'ı (~10 dk)
            }
            codec.stop(); codec.release()
            // kanal mixdown → mono
            val mono = ShortArray(raw.sumOf { it.size } / maxOf(1, srcChannels).coerceAtLeast(1))
            var w = 0
            for (block in raw) {
                var s = 0
                while (w < mono.size && s < block.size) {
                    var acc = 0
                    for (ch in 0 until srcChannels) { if (s + ch < block.size) acc += block[s + ch] }
                    mono[w++] = (acc / srcChannels).toShort(); s += srcChannels
                }
            }
            if (srcRate == 44100) return mono
            // lineer yeniden örnekleme → 44.1 kHz
            val outLen = (mono.size.toLong() * 44100 / srcRate).toInt()
            val out = ShortArray(outLen)
            for (i in 0 until outLen) {
                val pos = i.toDouble() * srcRate / 44100
                val i0 = pos.toInt(); val i1 = minOf(i0 + 1, mono.size - 1)
                val frac = pos - i0
                out[i] = (mono[i0] * (1 - frac) + mono[i1] * frac).roundToInt().toShort()
            }
            return out
        } finally {
            try { extractor.release() } catch (_: Exception) {}
        }
    }

    /** [windowStartMs, windowStartMs+durationMs) penceresini 44.1 kHz mono ShortArray'e karıştırır. */
    fun mix(windowStartMs: Long, sampleCount: Int): ShortArray {
        val out = ShortArray(sampleCount)
        if (clips.isEmpty()) return out
        val msPerSample = 1000.0 / 44100.0
        for (clip in clips) {
            val clipEnd = clip.startMs + clip.durMs
            if (windowStartMs >= clipEnd) continue
            val windowEndMs = windowStartMs + sampleCount * msPerSample
            if (windowEndMs <= clip.startMs) continue
            val defaultGain = clip.clip.optDouble("volume", 1.0)
            for (s in 0 until sampleCount) {
                val tMs = windowStartMs + s * msPerSample
                if (tMs < clip.startMs || tMs >= clipEnd) continue
                val localMs = tMs - clip.startMs
                val srcPos = (clip.srcInMs + localMs) * 44.1
                val idx = srcPos.toInt()
                if (idx < 0 || idx >= clip.pcm.size) continue
                val gain = KeyframeEvaluator.property(clip.clip, "volume", localMs.roundToLong(), defaultGain)
                val v = (out[s] + clip.pcm[idx] * gain).coerceIn(Short.MIN_VALUE.toDouble(), Short.MAX_VALUE.toDouble())
                out[s] = v.roundToInt().toShort()
            }
        }
        return out
    }

    companion object {
        private const val MAX_DECODE_SAMPLES = 44_100 * 60 * 10
        const val SAMPLE_RATE = 44100
        const val FRAME_SAMPLES = 1024
    }
}
