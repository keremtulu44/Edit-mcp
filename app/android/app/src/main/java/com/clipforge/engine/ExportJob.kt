package com.clipforge.engine

import android.graphics.Bitmap
import android.media.MediaCodec
import android.media.MediaCodecInfo
import android.media.MediaFormat
import android.media.MediaMuxer
import org.json.JSONObject
import java.io.File
import java.nio.ByteBuffer
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.math.roundToInt

/** Cihazda MP4 export: önizleme ile aynı renderFrame() bitmapsini H.264 kodlar. */
class ExportJob(
    private val engine: RenderEngine,
    private val outDir: File,
    private val project: JSONObject,
    private val width: Int,
    private val height: Int,
    private val fps: Int,
    private val mediaFiles: File? = null, // WP-9: media/files dizisi — verildiğinde ses kanalı eklenir
    private val onProgress: (Double, String) -> Unit
) : Runnable {
    @Volatile var progress = 0.0; private set
    @Volatile var state = "queued"; private set
    @Volatile var outputPath: String? = null; private set
    @Volatile var error: String? = null; private set
    val exportedVersion: Int = project.optInt("version")
    private val cancelled = AtomicBoolean(false)

    fun cancel() { cancelled.set(true) }

    override fun run() {
        state = "running"
        val file = File(outDir, "export_${System.currentTimeMillis()}.mp4")
        outDir.mkdirs()
        var codec: MediaCodec? = null
        var muxer: MediaMuxer? = null
        var audioCodec: MediaCodec? = null
        try {
            val format = MediaFormat.createVideoFormat(MediaFormat.MIMETYPE_VIDEO_AVC, width, height).apply {
                setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatYUV420SemiPlanar)
                setInteger(MediaFormat.KEY_BIT_RATE, width * height * 5)
                setInteger(MediaFormat.KEY_FRAME_RATE, fps)
                setInteger(MediaFormat.KEY_I_FRAME_INTERVAL, 2)
            }
            codec = MediaCodec.createEncoderByType(MediaFormat.MIMETYPE_VIDEO_AVC)
            val info = codec.codecInfo.getCapabilitiesForType(MediaFormat.MIMETYPE_VIDEO_AVC)
            val nv12 = info.colorFormats.contains(MediaCodecInfo.CodecCapabilities.COLOR_FormatYUV420SemiPlanar)
            format.setInteger(MediaFormat.KEY_COLOR_FORMAT,
                if (nv12) MediaCodecInfo.CodecCapabilities.COLOR_FormatYUV420SemiPlanar
                else MediaCodecInfo.CodecCapabilities.COLOR_FormatYUV420Planar)
            codec.configure(format, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE)
            codec.start()
            muxer = MediaMuxer(file.path, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4)

            // WP-9: ses kanalı — audio klipler varsa AAC encoder + mixdown
            var mixer: AudioMixer? = null
            var audioTrackIndex = -1
            var audioEos = false
            var audioFrames = 0L
            var muxerStarted = false
            fun feedAudioChunk() {
                val a = audioCodec ?: return
                val m = mixer ?: return
                val windowStartMs = audioFrames * AudioMixer.FRAME_SAMPLES * 1000.0 / AudioMixer.SAMPLE_RATE
                val pcm = m.mix(windowStartMs.toLong(), AudioMixer.FRAME_SAMPLES)
                val idx = a.dequeueInputBuffer(10_000)
                if (idx < 0) return
                val buf = a.getInputBuffer(idx)!!
                buf.clear()
                buf.order(java.nio.ByteOrder.LITTLE_ENDIAN)
                for (s in pcm) buf.putShort(s)
                a.queueInputBuffer(idx, 0, pcm.size * 2,
                    audioFrames * AudioMixer.FRAME_SAMPLES * 1_000_000L / AudioMixer.SAMPLE_RATE, 0)
                audioFrames++
            }
            fun drainAudio(timeout: Long) {
                val a = audioCodec ?: return
                val m = muxer ?: return
                val infoA = MediaCodec.BufferInfo()
                var outIndex = a.dequeueOutputBuffer(infoA, timeout)
                while (outIndex != MediaCodec.INFO_TRY_AGAIN_LATER) {
                    if (outIndex == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED && audioTrackIndex < 0) {
                        audioTrackIndex = m.addTrack(a.outputFormat)
                    } else if (outIndex >= 0) {
                        if (audioTrackIndex >= 0 && muxerStarted && infoA.size > 0 &&
                            (infoA.flags and MediaCodec.BUFFER_FLAG_CODEC_CONFIG) == 0) {
                            val outBuf = a.getOutputBuffer(outIndex)!!
                            outBuf.position(infoA.offset); outBuf.limit(infoA.offset + infoA.size)
                            m.writeSampleData(audioTrackIndex, outBuf, infoA)
                        }
                        a.releaseOutputBuffer(outIndex, false)
                        if (infoA.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM != 0) { audioEos = true; return }
                    }
                    outIndex = a.dequeueOutputBuffer(infoA, 0)
                }
            }
            if (mediaFiles != null) {
                try {
                    val m = AudioMixer(mediaFiles, project)
                    if (!m.isEmpty) {
                        val aFormat = MediaFormat.createAudioFormat(MediaFormat.MIMETYPE_AUDIO_AAC, AudioMixer.SAMPLE_RATE, 1).apply {
                            setInteger(MediaFormat.KEY_AAC_PROFILE, MediaCodecInfo.CodecProfileLevel.AACObjectLC)
                            setInteger(MediaFormat.KEY_BIT_RATE, 128_000)
                            setInteger(MediaFormat.KEY_MAX_INPUT_SIZE, 65536)
                        }
                        val aCodec = MediaCodec.createEncoderByType(MediaFormat.MIMETYPE_AUDIO_AAC)
                        aCodec.configure(aFormat, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE)
                        aCodec.start()
                        audioCodec = aCodec; mixer = m
                        feedAudioChunk(); drainAudio(10_000) // prime: ses formatı video'dan önce hazır olsun
                    }
                } catch (e: Exception) {
                    try { audioCodec?.stop(); audioCodec?.release() } catch (_: Exception) {}
                    audioCodec = null; mixer = null
                }
            }
            val hasAudio = audioCodec != null

            val totalMs = engine.durationMs(project)
            val totalFrames = maxOf(1, (totalMs * fps / 1000.0).roundToInt())
            val bufferInfo = MediaCodec.BufferInfo()
            var trackIndex = -1
            var eos = false
            fun drain(timeout: Long) {
                var outIndex = codec!!.dequeueOutputBuffer(bufferInfo, timeout)
                while (outIndex != MediaCodec.INFO_TRY_AGAIN_LATER) {
                    if (outIndex == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED && !muxerStarted) {
                        trackIndex = muxer!!.addTrack(codec!!.outputFormat)
                        var tries = 0
                        while (hasAudio && audioTrackIndex < 0 && !audioEos && tries < 20) { drainAudio(10_000); tries++ }
                        if (hasAudio && audioTrackIndex < 0) { // ses formatı gelmedi: video-only devam
                            try { audioCodec?.stop(); audioCodec?.release() } catch (_: Exception) {}
                            audioCodec = null; mixer = null
                        }
                        muxer!!.start(); muxerStarted = true
                    } else if (outIndex >= 0) {
                        if (muxerStarted && bufferInfo.size > 0 && (bufferInfo.flags and MediaCodec.BUFFER_FLAG_CODEC_CONFIG) == 0) {
                            val outBuf = codec!!.getOutputBuffer(outIndex)!!
                            outBuf.position(bufferInfo.offset); outBuf.limit(bufferInfo.offset + bufferInfo.size)
                            muxer!!.writeSampleData(trackIndex, outBuf, bufferInfo)
                        }
                        codec!!.releaseOutputBuffer(outIndex, false)
                        if ((bufferInfo.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM) != 0) { eos = true; return }
                    }
                    outIndex = codec!!.dequeueOutputBuffer(bufferInfo, 0)
                }
            }
            fun inputIndex(): Int {
                val deadline = System.nanoTime() + 10_000_000_000L
                var idx = codec!!.dequeueInputBuffer(10_000)
                while (idx < 0) {
                    if (cancelled.get()) return -1
                    if (System.nanoTime() > deadline) throw IllegalStateException("Kodlayıcı giriş tamponu zaman aşımı")
                    drain(0); idx = codec!!.dequeueInputBuffer(10_000)
                }
                return idx
            }
            for (frame in 0 until totalFrames) {
                if (cancelled.get()) { state = "cancelled"; return }
                val tMs = (frame * 1000.0 / fps).toLong()
                val bmp = engine.renderFrame(project, tMs, width, height)
                val yuv = rgbToYuv420(bmp, nv12); bmp.recycle()
                val idx = inputIndex(); if (idx < 0) { state = "cancelled"; return }
                val buf = codec!!.getInputBuffer(idx)!!; buf.clear(); buf.put(yuv)
                codec!!.queueInputBuffer(idx, 0, yuv.size, frame * 1_000_000L / fps, 0)
                drain(0)
                if (audioCodec != null) { // WP-9: ses pompası — video ilerlemesine yetişsin
                    val untilSamples = (frame + 1) * AudioMixer.SAMPLE_RATE / fps
                    var guard = 0
                    while (!audioEos && audioFrames * AudioMixer.FRAME_SAMPLES < untilSamples && guard < 100) {
                        feedAudioChunk(); drainAudio(2_000); guard++
                    }
                    drainAudio(0)
                }
                progress = (frame + 1).toDouble() / totalFrames
                if (frame % 5 == 0) onProgress(progress, "kodlanıyor")
            }
            val end = inputIndex(); if (end < 0) { state = "cancelled"; return }
            codec!!.queueInputBuffer(end, 0, 0, totalFrames * 1_000_000L / fps, MediaCodec.BUFFER_FLAG_END_OF_STREAM)
            val deadline = System.nanoTime() + 10_000_000_000L
            while (!eos && System.nanoTime() < deadline) { if (cancelled.get()) { state = "cancelled"; return }; drain(100_000) }
            if (!eos) throw IllegalStateException("Kodlayıcı zaman aşımı")
            if (audioCodec != null) { // WP-9: ses kanalını kapat — kalan örnekler + EOS
                val totalSamples = totalMs * AudioMixer.SAMPLE_RATE / 1000
                var guard = 0
                while (!audioEos && audioFrames * AudioMixer.FRAME_SAMPLES < totalSamples && guard < 5000) {
                    feedAudioChunk(); drainAudio(5_000); guard++
                }
                if (!audioEos) {
                    val a = audioCodec!!
                    val idxA = a.dequeueInputBuffer(10_000)
                    if (idxA >= 0) a.queueInputBuffer(idxA, 0, 0,
                        audioFrames * AudioMixer.FRAME_SAMPLES * 1_000_000L / AudioMixer.SAMPLE_RATE,
                        MediaCodec.BUFFER_FLAG_END_OF_STREAM)
                    val audioDeadline = System.nanoTime() + 5_000_000_000L
                    while (!audioEos && System.nanoTime() < audioDeadline) drainAudio(100_000)
                }
            }
            if (!muxerStarted) throw IllegalStateException("Kodlayıcı çıktı formatı alınamadı")
            if (muxerStarted) { muxer!!.stop(); muxer!!.release(); muxer = null }
            codec!!.stop(); codec!!.release(); codec = null
            outputPath = file.path
            progress = 1.0
            state = "done"
            onProgress(1.0, "tamamlandı")
        } catch (e: Exception) {
            error = e.message ?: "export hatası"
            state = "error"
            onProgress(progress, error!!)
            try { muxer?.release() } catch (_: Exception) {}
            try { codec?.release() } catch (_: Exception) {}
            try { audioCodec?.release() } catch (_: Exception) {}
            file.delete()
        } finally {
            try { muxer?.release() } catch (_: Exception) {}
            try { codec?.release() } catch (_: Exception) {}
            try { audioCodec?.release() } catch (_: Exception) {}
            if (state == "cancelled") file.delete()
        }
    }

    fun status(): JSONObject = JSONObject()
        .put("state", state).put("progress", progress)
        .put("output_path", outputPath ?: JSONObject.NULL)
        .put("error", error ?: JSONObject.NULL)
        .put("exported_version", exportedVersion)

    private fun rgbToYuv420(bmp: Bitmap, semiPlanar: Boolean): ByteArray {
        val w = bmp.width; val h = bmp.height
        val argb = IntArray(w * h)
        bmp.getPixels(argb, 0, w, 0, 0, w, h)
        val ySize = w * h
        val uvSize = ySize / 2
        val out = ByteArray(ySize + uvSize)
        fun yOf(p: Int): Int {
            val r = (p ushr 16) and 0xFF; val g = (p ushr 8) and 0xFF; val b = p and 0xFF
            return ((66 * r + 129 * g + 25 * b + 128) shr 8) + 16
        }
        for (i in argb.indices) out[i] = yOf(argb[i]).toByte()
        var ui = ySize; var vi = ySize + uvSize / 2
        for (y in 0 until h step 2) {
            for (x in 0 until w step 2) {
                val p00 = argb[y * w + x]; val p10 = argb[y * w + x + 1]
                val p01 = argb[(y + 1) * w + x]; val p11 = argb[(y + 1) * w + x + 1]
                val r = (((p00 ushr 16) and 0xFF) + ((p10 ushr 16) and 0xFF) +
                    ((p01 ushr 16) and 0xFF) + ((p11 ushr 16) and 0xFF)) / 4
                val g = (((p00 ushr 8) and 0xFF) + ((p10 ushr 8) and 0xFF) +
                    ((p01 ushr 8) and 0xFF) + ((p11 ushr 8) and 0xFF)) / 4
                val b = ((p00 and 0xFF) + (p10 and 0xFF) + (p01 and 0xFF) + (p11 and 0xFF)) / 4
                val u = ((-38 * r - 74 * g + 112 * b + 128) shr 8) + 128
                val v = ((112 * r - 94 * g - 18 * b + 128) shr 8) + 128
                if (semiPlanar) {
                    out[ui++] = u.toByte(); out[ui++] = v.toByte()
                } else {
                    out[ui++] = u.toByte(); out[vi++] = v.toByte()
                }
            }
        }
        return out
    }
}
