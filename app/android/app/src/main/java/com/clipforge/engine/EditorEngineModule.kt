package com.clipforge.engine

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.RuntimeShader
import android.media.MediaMetadataRetriever
import android.media.MediaPlayer
import android.net.Uri
import android.provider.OpenableColumns
import android.os.Build
import android.os.Environment
import android.os.SystemClock
import android.util.Base64
import com.facebook.react.bridge.*
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.FileInputStream
import kotlin.math.roundToInt

class EditorEngineModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val ctx: Context = reactContext.applicationContext
    private val rootDir = File(ctx.filesDir, "clipforge")
    private val exportsDir = File(ctx.getExternalFilesDir(Environment.DIRECTORY_MOVIES) ?: rootDir, "exports")
    private val executor = OpExecutor(rootDir)
    private val engine = RenderEngine(ctx)
    private val secrets = BridgeSecrets(ctx)
    private val transfers = MediaTransfers(File(rootDir, "media"))
    private val jobs = HashMap<String, ExportJob>()
    private var agentEnabled = true
    private var pickerPromise: Promise? = null
    private var audioPlayer: MediaPlayer? = null

    init {
        java.util.Timer("clipmcp-media-cleanup", true).scheduleAtFixedRate(object : java.util.TimerTask() {
            override fun run() { transfers.cleanup() }
        }, 60000L, 60000L)
        reactContext.addActivityEventListener(object : BaseActivityEventListener() {
            override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
                if (requestCode != PICK_MEDIA) return
                val promise = pickerPromise ?: return
                pickerPromise = null
                if (resultCode != Activity.RESULT_OK || data?.data == null) {
                    promise.resolve(JSONObject().put("cancelled", true).toString()); return
                }
                try {
                    val uri = data.data!!
                    try { ctx.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION) } catch (_: Exception) {}
                    promise.resolve(addMediaInternal(uri, displayName(uri)).toString())
                } catch (e: Exception) { promise.reject("MEDIA_ERROR", e.message) }
            }
        })
    }

    override fun getName(): String = "EditorEngine"

    companion object { private const val PICK_MEDIA = 7012 }

    private fun ok(promise: Promise, block: () -> Any?) {
        try { promise.resolve(block().toString()) }
        catch (e: OpException) { promise.reject(e.code, e.message) }
        catch (e: Exception) { promise.reject("ENGINE_ERROR", e.message) }
    }

    @ReactMethod fun initProject(configJson: String, promise: Promise) = ok(promise) {
        val cfg = runCatching { JSONObject(configJson) }.getOrDefault(JSONObject())
        if (cfg.optBoolean("reset_demo", false)) executor.resetDemo()
        executor.state()
    }

    @ReactMethod fun getProjectState(promise: Promise) = ok(promise) { executor.state() }

    @ReactMethod fun applyOps(payloadJson: String, promise: Promise) = ok(promise) {
        val payload = JSONObject(payloadJson)
        if (payload.optString("source", "ajan") == "ajan") requireAgent()
        executor.applyOps(payload)
    }

    @ReactMethod fun setAgentEnabled(enabled: Boolean, promise: Promise) = ok(promise) {
        agentEnabled = enabled
        JSONObject().put("agent_enabled", enabled)
    }

    @ReactMethod fun takeover(promise: Promise) = ok(promise) {
        agentEnabled = false
        jobs.values.forEach { it.cancel() }
        JSONObject().put("agent_enabled", false).put("takeover", true)
    }

    @ReactMethod fun getBridgeConfig(promise: Promise) = ok(promise) { secrets.config() }

    @ReactMethod fun saveBridgeConfig(url: String, token: String, promise: Promise) = ok(promise) { secrets.save(url, token) }

    @ReactMethod fun clearBridgeConfig(promise: Promise) = ok(promise) { secrets.clear() }

    private fun requireAgent() {
        if (!agentEnabled) throw OpException("HUMAN_TAKEOVER", "insan devraldı; ajan yazamaz")
    }

    @ReactMethod fun pickMedia(promise: Promise) {
        val activity = currentActivity
        if (activity == null) { promise.reject("NO_ACTIVITY", "Medya seçmek için uygulama açık olmalı"); return }
        if (pickerPromise != null) { promise.reject("PICKER_BUSY", "Başka bir medya seçimi açık"); return }
        pickerPromise = promise
        try {
            val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType("*/*").putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("video/*", "image/*", "audio/*"))
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
            activity.startActivityForResult(intent, PICK_MEDIA)
        } catch (e: Exception) { pickerPromise = null; promise.reject("MEDIA_ERROR", e.message) }
    }

    @ReactMethod fun getFrames(timesJson: String, maxSize: Double, promise: Promise) = ok(promise) {
        frames(executor.state(), executor.version(), JSONArray(timesJson), maxSize, "png")
    }

    private fun frames(state: JSONObject, version: Int, times: JSONArray, maxSize: Double, format: String): JSONObject {
        if (times.length() < 1 || times.length() > 4) throw OpException("INVALID_TIMES", "en fazla 4 kare")
        val p = state
        val sw = p.optJSONObject("settings")?.optInt("width", 1280) ?: 1280
        val sh = p.optJSONObject("settings")?.optInt("height", 720) ?: 720
        val cap = maxSize.coerceIn(64.0, 640.0)
        val scale = minOf(1.0, cap / maxOf(sw, sh))
        val w = maxOf(64, (sw * scale).roundToInt() / 2 * 2)
        val h = maxOf(64, (sh * scale).roundToInt() / 2 * 2)
        val out = JSONArray()
        for (i in 0 until times.length()) {
            val t = times.optLong(i, -1)
            if (t < 0) throw OpException("INVALID_TIMES", "kare zamanı negatif olamaz")
            val bmp = engine.renderFrame(p, t, w, h)
            val frame = JSONObject().put("time_ms", t).put("width", w).put("height", h)
            if (format == "png") frame.put("png_base64", pngBase64(bmp))
            else frame.put("jpeg_base64", jpegBase64(bmp))
            out.put(frame); bmp.recycle()
        }
        return JSONObject().put("version", version).put("frames", out)
    }

    /** WP-2: dry-run — op paketini geçici kopyada uygular, kare JPEG döndürür; proje kaydedilmez. */
    private fun previewOps(p: JSONObject): JSONObject {
        val ops = p.getJSONArray("ops")
        if (ops.length() < 1 || ops.length() > 100) throw OpException("BAD_REQUEST", "ops 1-100 arası olmalı")
        val tmp = File(rootDir, "preview_" + System.nanoTime())
        try {
            tmp.mkdirs()
            File(tmp, "project.json").writeText(Canonical.stringOf(executor.state()))
            val preview = OpExecutor(tmp)
            preview.applyOps(JSONObject().put("base_version", preview.version())
                .put("source", "ajan").put("ops", ops))
            val frames = frames(preview.state(), preview.version(), p.getJSONArray("times"),
                p.optDouble("max_size", 480.0), "jpeg")
            return JSONObject().put("version_dry", preview.version()).put("state_hash_dry", preview.hash())
                .put("applied", ops.length()).put("frames", frames.getJSONArray("frames"))
        } finally { tmp.deleteRecursively() }
    }

    /** WP-4: yüksek çözünürlüklü tek kare (kapak/thumbnail üretimi). */
    private fun renderStill(p: JSONObject): JSONObject {
        val t = p.getLong("time_ms")
        val width = p.optInt("width", 1280).coerceIn(64, 2160)
        val state = executor.state()
        val sw = state.optJSONObject("settings")?.optInt("width", 1280) ?: 1280
        val sh = state.optJSONObject("settings")?.optInt("height", 720) ?: 720
        val scale = width.toDouble() / maxOf(sw, 1)
        val h = ((sh * scale).roundToInt() / 2 * 2).coerceAtLeast(64).coerceAtMost(3840)
        val bmp = engine.renderFrame(state, t, maxOf(64, width / 2 * 2), h)
        try {
            val bos = ByteArrayOutputStream()
            bmp.compress(Bitmap.CompressFormat.JPEG, 90, bos)
            return JSONObject().put("time_ms", t).put("width", bmp.width).put("height", bmp.height)
                .put("jpeg_base64", Base64.encodeToString(bos.toByteArray(), Base64.NO_WRAP))
        } finally { bmp.recycle() }
    }

    /** WP-4: bitmiş export dosyasını AI'a chunked aktarma. */
    private fun exportFile(p: JSONObject): JSONObject {
        val job = jobs[p.getString("job_id")] ?: throw OpException("NOT_FOUND", "export işi yok: " + p.getString("job_id"))
        if (job.state != "done") throw OpException("EXPORT_NOT_DONE", "export bitmedi: " + job.state)
        val path = job.outputPath ?: throw OpException("EXPORT_NOT_DONE", "çıkış dosyası yok")
        val file = File(path)
        if (!file.isFile) throw OpException("MEDIA_UNAVAILABLE", "export dosyası bulunamadı")
        return transfers.startDownload("export_" + p.getString("job_id"), file.name, "video/mp4") { FileInputStream(file) }
    }

    @ReactMethod fun verifyParity(timesJson: String, promise: Promise) = ok(promise) { parity(JSONArray(timesJson)) }

    private fun parity(times: JSONArray): JSONObject {
        if (times.length() < 1 || times.length() > 4) throw OpException("INVALID_TIMES", "en fazla 4 kare")
        val p = executor.state(); val out = JSONArray()
        for (i in 0 until times.length()) {
            val t = times.optLong(i, -1)
            if (t < 0) throw OpException("INVALID_TIMES", "kare zamanı negatif olamaz")
            out.put(JSONObject().put("time_ms", t).put("mean_abs_diff", engine.parityDelta(p, t, 160, 90)).put("threshold", 0.5))
        }
        return JSONObject().put("version", executor.version()).put("results", out)
    }

    @ReactMethod fun bridgeRequest(action: String, payloadJson: String, promise: Promise) = ok(promise) {
        val p = JSONObject(payloadJson)
        when (action) {
            "get_project" -> executor.state()
            "get_op_log" -> JSONObject().put("project_id", executor.state().getString("id")).put("op_log", executor.opLog(p.optInt("limit", 25).coerceIn(1, 200), p.optLong("since_seq", -1)))
            "get_capabilities" -> capabilities()
            "get_frames" -> frames(executor.state(), executor.version(), p.getJSONArray("times"), p.optDouble("max_size", 480.0), p.optString("format", "jpeg"))
            "verify_parity" -> parity(p.getJSONArray("times"))
            "preview_ops" -> previewOps(p)
            "render_still" -> renderStill(p)
            "get_export_file" -> exportFile(p)
            "list_media" -> listMedia()
            "get_media" -> getMedia(p)
            "get_media_chunk" -> transfers.readChunk(p.getString("transfer_id"), p.getLong("offset"), p.optInt("length", MediaTransfers.CHUNK_BYTES))
            "upload_media" -> { requireAgent(); uploadMedia(p) }
            "upload_media_chunk" -> { requireAgent(); transfers.writeChunk(p.getString("transfer_id"), p.getLong("offset"), p.getString("data_base64")) }
            "finish_media_upload" -> { requireAgent(); finishUpload(p.getString("transfer_id")) }
            "cancel_media_transfer" -> { requireAgent(); transfers.cancel(p.getString("transfer_id")) }
            "undo" -> { requireAgent(); executor.undo() }
            "redo" -> { requireAgent(); executor.redo() }
            "start_export" -> { requireAgent(); startExportInternal(p) }
            "get_export_status" -> exportStatus(p.getString("job_id"))
            "cancel_export" -> { requireAgent(); cancelExport(p.getString("job_id")) }
            "backup_project" -> backupSnapshot(p.optInt("limit", 25).coerceIn(1, 200))
            "import_template" -> { requireAgent(); importTemplateInternal(p) }
            "install_shader" -> { requireAgent(); installShaderInternal(p) }
            "list_user_shaders" -> listUserShadersInternal()
            "remove_user_shader" -> { requireAgent(); removeUserShaderInternal(p.getString("id")) }
            else -> throw OpException("UNKNOWN_ACTION", "bilinmeyen köprü işlemi: $action")
        }
    }

    @ReactMethod fun getOpLog(limit: Double, promise: Promise) = ok(promise) {
        executor.opLog(limit.toInt().coerceIn(1, 200))
    }

    @ReactMethod fun undo(promise: Promise) = ok(promise) { executor.undo() }
    @ReactMethod fun redo(promise: Promise) = ok(promise) { executor.redo() }

    @ReactMethod fun addMedia(uri: String, name: String, promise: Promise) = ok(promise) {
        addMediaInternal(Uri.parse(uri), name)
    }

    /** Varlık karesi: klip şeridi ve medya kütüphanesi thumbnail'ları. */
    @ReactMethod fun getAssetThumbnail(assetId: String, timeMs: Double, size: Double, promise: Promise) = ok(promise) {
        val a = asset(assetId)
        if (a.optString("local_uri", "").startsWith("demo://")) throw OpException("DEMO_ASSET", "demo medyasının karesi yok")
        val type = a.optString("type")
        if (type != "video" && type != "image") throw OpException("MEDIA_NOT_SUPPORTED", "ses varlığının karesi yok")
        val uri = assetUri(a)
        val cap = size.coerceIn(64.0, 640.0).toInt()
        val bmp: Bitmap = if (type == "video") {
            val r = MediaMetadataRetriever()
            try {
                r.setDataSource(ctx, uri)
                r.getFrameAtTime(timeMs.toLong() * 1000, MediaMetadataRetriever.OPTION_CLOSEST)
                    ?: throw OpException("MEDIA_UNAVAILABLE", "video karesi alınamadı")
            } finally { r.release() }
        } else {
            val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, bounds) }
            val sample = maxOf(1, maxOf(bounds.outWidth, bounds.outHeight) / cap)
            val opts = BitmapFactory.Options().apply { inSampleSize = sample }
            ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, opts) }
                ?: throw OpException("MEDIA_UNAVAILABLE", "görsel açılamadı")
        }
        try {
            val scale = minOf(1.0, cap.toDouble() / maxOf(bmp.width, bmp.height))
            val w = maxOf(1, (bmp.width * scale).roundToInt()); val h = maxOf(1, (bmp.height * scale).roundToInt())
            val scaled = if (w == bmp.width && h == bmp.height) bmp else Bitmap.createScaledBitmap(bmp, w, h, true)
            val out = JSONObject().put("asset_id", assetId).put("time_ms", timeMs.toLong())
                .put("width", w).put("height", h).put("jpeg_base64", jpegBase64(scaled))
            if (scaled !== bmp) scaled.recycle()
            out
        } finally { bmp.recycle() }
    }

    /** Müzik önizlemesi: oynatma sırasında aktif ses klibi cihazda duyulur. */
    @ReactMethod fun previewAudio(assetId: String, timeMs: Double, volume: Double, promise: Promise) = ok(promise) {
        val a = asset(assetId)
        val uri = assetUri(a)
        audioPlayer?.release()
        audioPlayer = null
        val player = MediaPlayer()
        try {
            val afd = ctx.contentResolver.openAssetFileDescriptor(uri, "r")
                ?: throw OpException("MEDIA_UNAVAILABLE", "ses açılamadı")
            try { player.setDataSource(afd.fileDescriptor, afd.startOffset, afd.declaredLength) }
            finally { afd.close() }
        } catch (e: OpException) { player.release(); throw e }
        catch (e: Exception) { player.release(); throw OpException("MEDIA_UNAVAILABLE", "ses okunamadı: ${e.message}") }
        try {
            player.setVolume(volume.toFloat().coerceIn(0f, 2f), volume.toFloat().coerceIn(0f, 2f))
            player.prepare()
            player.seekTo(timeMs.toLong().coerceAtLeast(0).toInt())
            player.start()
        } catch (e: Exception) { player.release(); throw OpException("MEDIA_ERROR", "ses başlatılamadı: ${e.message}") }
        audioPlayer = player
        JSONObject().put("playing", true).put("asset_id", assetId).put("time_ms", timeMs.toLong())
    }

    @ReactMethod fun stopAudioPreview(promise: Promise) = ok(promise) {
        audioPlayer?.let { try { it.stop() } catch (_: Exception) {}; it.release() }
        audioPlayer = null
        JSONObject().put("playing", false)
    }

    override fun invalidate() {
        audioPlayer?.release()
        audioPlayer = null
    }

    private fun displayName(uri: Uri): String {
        ctx.contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use {
            if (it.moveToFirst()) return it.getString(0) ?: uri.lastPathSegment ?: "medya"
        }
        return uri.lastPathSegment ?: "medya"
    }

    private fun inferMime(name: String): String = when (name.substringAfterLast('.', "").lowercase()) {
        "jpg", "jpeg" -> "image/jpeg"; "png" -> "image/png"; "webp" -> "image/webp"; "gif" -> "image/gif"; "bmp" -> "image/bmp"
        "mp4" -> "video/mp4"; "mov" -> "video/quicktime"; "webm" -> "video/webm"; "mkv" -> "video/x-matroska"; "3gp" -> "video/3gpp"; "m4v" -> "video/x-m4v"
        "mp3" -> "audio/mpeg"; "m4a" -> "audio/mp4"; "aac" -> "audio/aac"; "wav" -> "audio/wav"; "ogg" -> "audio/ogg"; "flac" -> "audio/flac"
        else -> "application/octet-stream"
    }

    private fun uriSize(uri: Uri): Long {
        if (uri.scheme == "file" || uri.scheme == null) return uri.path?.let { File(it).length() } ?: -1
        return try { ctx.contentResolver.query(uri, arrayOf(OpenableColumns.SIZE), null, null, null)?.use { if (it.moveToFirst()) it.getLong(0) else -1 } ?: -1 } catch (_: Exception) { -1 }
    }

    private fun addMediaInternal(uri: Uri, name: String, source: String = "insan", addToTimeline: Boolean = true, mimeOverride: String? = null): JSONObject {
        val resolved = mimeOverride ?: ctx.contentResolver.getType(uri)
        val mime = if (resolved.isNullOrEmpty() || resolved == "application/octet-stream") inferMime(name) else resolved
        val isVideo = mime.startsWith("video/")
        val isAudio = mime.startsWith("audio/")
        if (source == "ajan" && !isVideo && !isAudio && !mime.startsWith("image/")) throw OpException("UNSUPPORTED_MEDIA", "yalnızca görsel, video veya ses")
        var dur = 5000L; var w = 1280; var h = 720
        if (isVideo) {
            val r = MediaMetadataRetriever()
            try {
                if (uri.scheme == "content" || uri.scheme == "file") r.setDataSource(ctx, uri) else r.setDataSource(uri.path)
                dur = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)?.toLongOrNull()?.coerceAtLeast(1) ?: 5000L
                w = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_WIDTH)?.toIntOrNull()?.coerceAtLeast(1) ?: 1280
                h = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_HEIGHT)?.toIntOrNull()?.coerceAtLeast(1) ?: 720
            } catch (e: Exception) { if (source == "ajan") throw OpException("INVALID_MEDIA", "video okunamadı") else throw e }
            finally { r.release() }
        } else if (isAudio) {
            val r = MediaMetadataRetriever()
            try {
                if (uri.scheme == "content" || uri.scheme == "file") r.setDataSource(ctx, uri) else r.setDataSource(uri.path)
                dur = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)?.toLongOrNull()?.coerceAtLeast(1) ?: 5000L
            } catch (e: Exception) { if (source == "ajan") throw OpException("INVALID_MEDIA", "ses okunamadı") else throw e }
            finally { r.release() }
            w = 0; h = 0
        } else {
            val options = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, options) }
            if (options.outWidth > 0 && options.outHeight > 0) { w = options.outWidth; h = options.outHeight }
            else if (source == "ajan") throw OpException("INVALID_MEDIA", "görsel okunamadı")
        }
        val assetId = "asset_" + java.util.UUID.randomUUID().toString().replace("-", "").take(12)
        val assetType = if (isVideo) "video" else if (isAudio) "audio" else "image"
        val asset = JSONObject().put("id", assetId).put("type", assetType)
            .put("local_uri", uri.toString()).put("duration_ms", dur).put("width", w).put("height", h).put("name", name)
            .put("mime_type", mime).put("size_bytes", uriSize(uri))
        val ops = JSONArray().put(JSONObject().put("type", "add_asset").put("asset", asset))
        if (addToTimeline) {
            val tracks = executor.state().getJSONArray("tracks")
            if (isAudio) {
                val audioTrack = (0 until tracks.length()).mapNotNull { tracks.optJSONObject(it) }
                    .firstOrNull { it.optString("type") == "audio" }
                val trackId: String
                var timelineStart = 0L
                if (audioTrack == null) {
                    trackId = "track_a1"
                    ops.put(JSONObject().put("type", "add_track").put("track", JSONObject()
                        .put("id", trackId).put("type", "audio").put("order", 3)
                        .put("blend_mode", "normal").put("opacity", 1.0).put("clips", JSONArray())))
                } else {
                    trackId = audioTrack.getString("id")
                    val existing = audioTrack.optJSONArray("clips") ?: JSONArray()
                    for (i in 0 until existing.length()) {
                        val c = existing.optJSONObject(i) ?: continue
                        timelineStart = maxOf(timelineStart, c.optLong("timeline_start_ms", 0) + c.optLong("duration_ms", 0))
                    }
                }
                val clip = JSONObject().put("id", "mus_" + java.util.UUID.randomUUID().toString().replace("-", "").take(12))
                    .put("kind", "audio").put("asset_id", assetId)
                    .put("source_in_ms", 0).put("source_out_ms", dur)
                    .put("timeline_start_ms", timelineStart).put("duration_ms", dur)
                    .put("opacity", 1.0).put("volume", 1.0)
                ops.put(JSONObject().put("type", "add_clip").put("track_id", trackId).put("clip", clip))
            } else {
                val track = (0 until tracks.length()).mapNotNull { tracks.optJSONObject(it) }.firstOrNull { it.optString("type") == "video" }
                    ?: throw OpException("NOT_FOUND", "video track bulunamadı")
                val existing = track.getJSONArray("clips")
                var timelineStart = 0L
                for (i in 0 until existing.length()) {
                    val c = existing.optJSONObject(i) ?: continue
                    timelineStart = maxOf(timelineStart, c.optLong("timeline_start_ms", 0) + c.optLong("duration_ms", 0))
                }
                val clip = JSONObject().put("id", "clip_" + java.util.UUID.randomUUID().toString().replace("-", "").take(12))
                    .put("kind", if (isVideo) "video" else "image").put("asset_id", assetId)
                    .put("source_in_ms", 0).put("source_out_ms", minOf(dur, 4000L))
                    .put("timeline_start_ms", timelineStart).put("duration_ms", minOf(dur, 4000L))
                    .put("opacity", 1.0).put("volume", 1.0)
                ops.put(JSONObject().put("type", "add_clip").put("track_id", track.getString("id")).put("clip", clip))
            }
        }
        val receipt = executor.applyOps(JSONObject().put("base_version", executor.version()).put("source", source)
            .put("summary_tr", "medya eklendi: $name").put("ops", ops))
        return receipt.put("asset_id", assetId).put("asset", asset).put("added_to_timeline", addToTimeline)
    }

    private fun asset(id: String): JSONObject {
        val assets = executor.state().optJSONArray("assets") ?: JSONArray()
        for (i in 0 until assets.length()) { val a = assets.optJSONObject(i); if (a?.optString("id") == id) return a }
        throw OpException("MEDIA_NOT_FOUND", "proje medyası bulunamadı")
    }

    private fun assetUri(asset: JSONObject): Uri {
        val raw = asset.optString("local_uri", "")
        if (raw.isEmpty()) throw OpException("MEDIA_UNAVAILABLE", "medya URI’si yok")
        val uri = Uri.parse(raw)
        if (uri.scheme == "demo") throw OpException("DEMO_ASSET", "demo medyası ham dosya değildir")
        if (uri.scheme == "content") return uri
        if (uri.scheme == "file" || uri.scheme == null) {
            val file = File(uri.path ?: raw)
            val base = rootDir.canonicalPath + File.separator
            if (file.canonicalPath.startsWith(base) && file.isFile) return Uri.fromFile(file)
        }
        throw OpException("MEDIA_UNAVAILABLE", "medya yalnızca proje veya uygulama alanından okunabilir")
    }

    private fun assetMetadata(asset: JSONObject): JSONObject {
        val uri = asset.optString("local_uri", "")
        val available = uri.startsWith("content://") || try { assetUri(asset); true } catch (_: Exception) { false }
        val name = asset.optString("name", asset.optString("id"))
        val mime = asset.optString("mime_type", inferMime(name))
        var size = asset.optLong("size_bytes", -1)
        if (size < 0 && uri.startsWith("content://")) size = uriSize(Uri.parse(uri))
        return JSONObject().put("id", asset.optString("id")).put("name", name).put("type", asset.optString("type"))
            .put("duration_ms", asset.optLong("duration_ms", 0)).put("width", asset.optInt("width", 0)).put("height", asset.optInt("height", 0))
            .put("mime_type", mime).put("size_bytes", size).put("available", available).put("demo", uri.startsWith("demo://"))
    }

    private fun listMedia(): JSONObject {
        val state = executor.state(); val assets = state.optJSONArray("assets") ?: JSONArray(); val out = JSONArray()
        for (i in 0 until assets.length()) assets.optJSONObject(i)?.let { out.put(assetMetadata(it)) }
        return JSONObject().put("project_id", state.optString("id")).put("version", state.optInt("version"))
            .put("assets", out).put("count", out.length()).put("max_bytes", MediaTransfers.MAX_BYTES).put("chunk_size", MediaTransfers.CHUNK_BYTES)
    }

    private fun getMedia(p: JSONObject): JSONObject {
        val asset = asset(p.getString("asset_id")); val mode = p.optString("mode", "preview")
        if (mode == "metadata") return assetMetadata(asset).put("mode", "metadata")
        if (mode == "raw") {
            val uri = assetUri(asset)
            val size = uriSize(uri); if (size > MediaTransfers.MAX_BYTES) throw OpException("MEDIA_TOO_LARGE", "ham medya sınırı ${MediaTransfers.MAX_BYTES} bayt")
            val name = asset.optString("name", asset.optString("id")); val mime = asset.optString("mime_type", inferMime(name))
            return try { transfers.startDownload(asset.getString("id"), name, mime) { ctx.contentResolver.openInputStream(uri) ?: throw OpException("MEDIA_UNAVAILABLE", "medya açılamadı") } }
            catch (e: OpException) { throw e }
            catch (_: Exception) { throw OpException("MEDIA_UNAVAILABLE", "Android medya izni yok veya dosya açılamadı") }
        }
        return previewAsset(asset, p.optLong("time_ms", 0), p.optInt("max_size", 480))
    }

    private fun previewAsset(asset: JSONObject, time: Long, maxSize: Int): JSONObject {
        val raw = asset.optString("local_uri", "")
        val demo = raw.startsWith("demo://")
        val bmp = if (demo) {
            val state = executor.state(); val tracks = state.optJSONArray("tracks") ?: JSONArray(); var timeline = 0L
            for (i in 0 until tracks.length()) {
                val clips = tracks.optJSONObject(i)?.optJSONArray("clips") ?: continue
                for (j in 0 until clips.length()) { val c = clips.optJSONObject(j); if (c?.optString("asset_id") == asset.optString("id")) { timeline = c.optLong("timeline_start_ms", 0); break } }
            }
            engine.renderFrame(state, timeline + time, maxSize.coerceIn(64, 640), (maxSize.coerceIn(64, 640) * 9.0 / 16).roundToInt())
        } else {
            val uri = assetUri(asset)
            try {
                if (asset.optString("type") == "video") {
                    val r = MediaMetadataRetriever(); try { r.setDataSource(ctx, uri); r.getFrameAtTime(time * 1000, MediaMetadataRetriever.OPTION_CLOSEST) } finally { r.release() }
                } else {
                    val options = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                    ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, options) }
                    val sample = maxOf(1, maxOf(options.outWidth, options.outHeight) / maxSize.coerceIn(64, 640))
                    val decode = BitmapFactory.Options().apply { inSampleSize = sample }
                    ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, decode) }
                }
            } catch (e: OpException) { throw e }
            catch (_: Exception) { throw OpException("MEDIA_UNAVAILABLE", "Android medya izni yok veya dosya açılamadı") }
        } ?: throw OpException("MEDIA_UNAVAILABLE", "medya önizlemesi oluşturulamadı")
        val cap = maxSize.coerceIn(64, 640)
        val scale = minOf(1.0, cap.toDouble() / maxOf(bmp.width, bmp.height))
        val w = maxOf(1, (bmp.width * scale).roundToInt()); val h = maxOf(1, (bmp.height * scale).roundToInt())
        val scaled = if (w == bmp.width && h == bmp.height) bmp else Bitmap.createScaledBitmap(bmp, w, h, true)
        val result = JSONObject().put("mode", "preview").put("asset_id", asset.optString("id")).put("time_ms", time)
            .put("width", w).put("height", h).put("mime_type", "image/jpeg").put("jpeg_base64", jpegBase64(scaled)).put("demo", demo)
        if (scaled !== bmp) scaled.recycle(); bmp.recycle()
        return result
    }

    private fun uploadMedia(p: JSONObject): JSONObject {
        val name = p.getString("name")
        val direct = if (p.has("content_base64")) p.getString("content_base64") else null
        val directSize = if (direct == null) -1L else try { java.util.Base64.getDecoder().decode(direct).size.toLong() } catch (_: Exception) { throw OpException("INVALID_CHUNK", "geçersiz base64") }
        val size = if (direct == null) p.getLong("size_bytes") else if (p.has("size_bytes") && p.getLong("size_bytes") != directSize) throw OpException("INVALID_SIZE", "boyut ile veri uyuşmuyor") else directSize
        val start = transfers.startUpload(name, if (p.has("mime_type")) p.getString("mime_type") else null, size,
            if (p.has("sha256")) p.getString("sha256") else null, p.optBoolean("add_to_timeline", true))
        if (direct == null) return start
        val id = start.getString("transfer_id")
        try { transfers.writeChunk(id, 0, direct); return finishUpload(id) }
        catch (e: Exception) { transfers.cancel(id); throw e }
    }

    private fun finishUpload(id: String): JSONObject {
        val upload = transfers.finishUpload(id)
        val receipt = try { addMediaInternal(Uri.fromFile(upload.file), upload.name, "ajan", upload.addToTimeline, upload.mime) }
        catch (e: Exception) { upload.file.delete(); throw e }
        return receipt.put("transfer_id", id).put("size_bytes", upload.size).put("sha256", upload.sha256).put("mime_type", upload.mime)
    }

    @ReactMethod fun startExport(configJson: String, promise: Promise) = ok(promise) {
        startExportInternal(runCatching { JSONObject(configJson) }.getOrDefault(JSONObject()))
    }

    private fun startExportInternal(cfg: JSONObject): JSONObject {
        val p = executor.state()
        val sw = p.optJSONObject("settings")?.optInt("width", 1280) ?: 1280
        val sh = p.optJSONObject("settings")?.optInt("height", 720) ?: 720
        val scale = minOf(1.0, 720.0 / maxOf(sw, sh))
        val w = ((sw * scale).roundToInt() / 2 * 2).coerceAtLeast(64)
        val h = ((sh * scale).roundToInt() / 2 * 2).coerceAtLeast(64)
        val jobId = "job_" + System.currentTimeMillis()
        val job = ExportJob(engine, exportsDir, p, w, h, cfg.optInt("fps", 24).coerceIn(1, 60), File(rootDir, "media/files")) { _, _ -> }
        jobs[jobId] = job
        Thread(job, "clipforge-export").start()
        return JSONObject().put("job_id", jobId).put("exported_version", executor.version()).put("width", w).put("height", h)
    }

    @ReactMethod fun exportStatus(jobId: String, promise: Promise) = ok(promise) { exportStatus(jobId) }

    private fun exportStatus(jobId: String): JSONObject =
        (jobs[jobId] ?: throw OpException("NOT_FOUND", "export işi yok: $jobId")).status().put("job_id", jobId)

    @ReactMethod fun cancelExport(jobId: String, promise: Promise) = ok(promise) { cancelExport(jobId) }

    private fun cancelExport(jobId: String): JSONObject {
        val job = jobs[jobId] ?: throw OpException("NOT_FOUND", "export işi yok: $jobId")
        job.cancel(); return JSONObject().put("cancelled", true)
    }

    @ReactMethod fun importTemplate(payloadJson: String, promise: Promise) = ok(promise) { importTemplateInternal(JSONObject(payloadJson)) }

    private val userShadersDir = File(rootDir, "usershaders")

    /** WP-7: kullanıcı shader kurulumu — derleme denemesi + uniform/param eşleşmesi + kota. */
    @ReactMethod fun installShader(payloadJson: String, promise: Promise) = ok(promise) { installShaderInternal(JSONObject(payloadJson)) }

    private fun installShaderInternal(p: JSONObject): JSONObject {
        if (Build.VERSION.SDK_INT < 33) throw OpException("UNSUPPORTED_DEVICE", "AGSL Android 13+ gerekir")
        val rawId = p.getString("id")
        val id = if (rawId.startsWith("user_")) rawId else "user_" + rawId
        if (!Regex("^[a-z0-9][a-z0-9_.-]{2,48}$").matches(id)) throw OpException("BAD_REQUEST", "geçersiz shader id: $id")
        val source = p.getString("agsl")
        if (source.toByteArray(Charsets.UTF_8).size > 16384) throw OpException("SHADER_TOO_LARGE", "kaynak 16 KB sınırını aşıyor")
        try { RuntimeShader(source) } catch (e: Exception) { throw OpException("SHADER_COMPILE_ERROR", "derleme hatası: ${e.message}") }
        val core = setOf("_from", "_to", "_resolution", "progress", "ratio")
        val uniforms = Regex("uniform\\s+\\w+\\s+(\\w+)").findAll(source).map { it.groupValues[1] }.toMutableSet()
        val params = p.optJSONArray("params") ?: JSONArray()
        for (i in 0 until params.length()) {
            val name = params.optJSONObject(i)?.optString("name") ?: continue
            if (name !in uniforms) throw OpException("UNIFORM_MISMATCH", "param shader'da uniform değil: $name")
            uniforms.remove(name)
        }
        uniforms.removeAll(core)
        if (uniforms.isNotEmpty()) throw OpException("UNIFORM_MISMATCH", "params'ta tanımsız uniform: $uniforms")
        userShadersDir.mkdirs()
        val indexFile = File(userShadersDir, "index.json")
        val idx = if (indexFile.exists()) runCatching { JSONObject(indexFile.readText()) }.getOrDefault(JSONObject()) else JSONObject()
        if (!File(userShadersDir, "$id.agsl").exists() && idx.length() >= 50) throw OpException("SHADER_QUOTA", "kullanıcı shader kotası dolu (50)")
        File(userShadersDir, "$id.agsl").writeText(source)
        idx.put(id, JSONObject().put("id", id).put("name_tr", p.optString("name_tr", id))
            .put("category", p.optString("category", "filter")).put("min_sdk", 33)
            .put("params", params).put("installed_at", System.currentTimeMillis()))
        indexFile.writeText(Canonical.stringOf(idx))
        return JSONObject().put("installed", true).put("id", id).put("params", params.length())
    }

    @ReactMethod fun listUserShaders(promise: Promise) = ok(promise) { listUserShadersInternal() }

    private fun listUserShadersInternal(): JSONObject {
        val indexFile = File(userShadersDir, "index.json")
        val idx = if (indexFile.exists()) runCatching { JSONObject(indexFile.readText()) }.getOrDefault(JSONObject()) else JSONObject()
        val out = JSONArray()
        val keys = ArrayList<String>()
        val it0 = idx.keys()
        while (it0.hasNext()) keys.add(it0.next())
        for (k in keys.sorted()) out.put(idx.getJSONObject(k))
        return JSONObject().put("shaders", out).put("count", out.length()).put("quota", 50)
    }

    @ReactMethod fun removeUserShader(shaderId: String, promise: Promise) = ok(promise) {
        removeUserShaderInternal(shaderId)
    }

    private fun removeUserShaderInternal(shaderId: String): JSONObject {
        val id = if (shaderId.startsWith("user_")) shaderId else "user_$shaderId"
        val file = File(userShadersDir, "$id.agsl")
        if (!file.isFile) throw OpException("NOT_FOUND", "kullanıcı shader yok: $id")
        file.delete()
        val indexFile = File(userShadersDir, "index.json")
        val idx = if (indexFile.exists()) runCatching { JSONObject(indexFile.readText()) }.getOrDefault(JSONObject()) else JSONObject()
        idx.remove(id)
        indexFile.writeText(Canonical.stringOf(idx))
        return JSONObject().put("removed", true).put("id", id)
    }

    /** WP-5: şablonu mevcut projeye uygular; slot→gerçek asset eşlemesi doğrulanır. */
    private fun importTemplateInternal(p: JSONObject): JSONObject {
        val template = JSONObject(p.getString("project_json"))
        val map = p.getJSONObject("asset_map")
        val current = executor.state()
        val realIds = HashSet<String>()
        val assets = current.optJSONArray("assets") ?: JSONArray()
        for (i in 0 until assets.length()) realIds.add(assets.getJSONObject(i).optString("id"))
        val keys = ArrayList<String>()
        val it0 = map.keys()
        while (it0.hasNext()) keys.add(it0.next())
        for (k in keys) if (!realIds.contains(map.optString(k))) throw OpException("UNKNOWN_ASSET", "asset_map gerçek asset içermiyor: " + map.optString(k))
        val merged = Templates.importTemplate(current, template, map)
        val receipt = executor.applyOps(JSONObject().put("base_version", executor.version())
            .put("source", "ajan").put("summary_tr", "şablon uygulandı: " + template.optString("name", "adsız"))
            .put("ops", JSONArray().put(JSONObject().put("type", "apply_project_patch").put("project", merged))))
        return receipt.put("imported", true).put("slots", keys.size)
    }

    @ReactMethod fun getCapabilities(promise: Promise) = ok(promise) { capabilities() }

    private fun capabilities(): JSONObject {
        val t0 = SystemClock.elapsedRealtime()
        engine.renderFrame(executor.state(), 1000L, 160, 90).recycle()
        val ms = SystemClock.elapsedRealtime() - t0
        val t1 = SystemClock.elapsedRealtime()
        engine.renderFrame(executor.state(), 1000L, 480, 270).recycle()
        val ms480 = SystemClock.elapsedRealtime() - t1
        return JSONObject().put("engine", "Kotlin + Skia Canvas")
            .put("shader_dialect", if (Build.VERSION.SDK_INT >= 33) "AGSL" else "SkSL/Canvas")
            .put("android_sdk", Build.VERSION.SDK_INT).put("version", executor.version()).put("state_hash", executor.hash())
            .put("ms_per_frame_160x90", ms).put("ms_per_frame_480x270", ms480).put("agent_enabled", agentEnabled)
            .put("bridge_tools", 25).put("agsl", Build.VERSION.SDK_INT >= 33).put("device_model", Build.MODEL)
            .put("user_shader_quota", 50).put("user_shader_sdk_min", 33)
            .put("media_max_bytes", MediaTransfers.MAX_BYTES).put("media_chunk_bytes", MediaTransfers.CHUNK_BYTES)
    }

    private fun backupSnapshot(limit: Int): JSONObject {
        val p = executor.state()
        return JSONObject().put("project_id", p.getString("id")).put("project_json", p.toString())
            .put("version", p.getInt("version")).put("op_log", executor.opLog(limit.coerceIn(1, 200)))
    }

    @ReactMethod fun getCatalogSeed(promise: Promise) = ok(promise) {
        ctx.assets.open("catalog/manifest_seed.json").bufferedReader().use { it.readText() }
    }

    @ReactMethod fun getCatalogIndex(promise: Promise) = ok(promise) {
        ctx.assets.open("catalog/manifest_200.json").bufferedReader().use { it.readText() }
    }

    private fun pngBase64(bmp: Bitmap): String {
        val bos = ByteArrayOutputStream()
        bmp.compress(Bitmap.CompressFormat.PNG, 90, bos)
        return Base64.encodeToString(bos.toByteArray(), Base64.NO_WRAP)
    }

    private fun jpegBase64(bmp: Bitmap): String {
        val bos = ByteArrayOutputStream()
        bmp.compress(Bitmap.CompressFormat.JPEG, 82, bos)
        return Base64.encodeToString(bos.toByteArray(), Base64.NO_WRAP)
    }
}
