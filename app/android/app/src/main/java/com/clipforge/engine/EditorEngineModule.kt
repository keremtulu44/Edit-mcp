package com.clipforge.engine

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.media.MediaMetadataRetriever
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
import kotlin.math.roundToInt

class EditorEngineModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val ctx: Context = reactContext.applicationContext
    private val rootDir = File(ctx.filesDir, "clipforge")
    private val exportsDir = File(ctx.getExternalFilesDir(Environment.DIRECTORY_MOVIES) ?: rootDir, "exports")
    private val executor = OpExecutor(rootDir)
    private val engine = RenderEngine(ctx)
    private val secrets = BridgeSecrets(ctx)
    private val jobs = HashMap<String, ExportJob>()
    private var agentEnabled = true
    private var pendingApproval: JSONObject? = null
    private var pairCodeValue = ""
    private var pickerPromise: Promise? = null

    init {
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
        val source = payload.optString("source", "ajan")
        if (source == "ajan" && !agentEnabled)
            throw OpException("HUMAN_TAKEOVER", "insan devraldı; ajan yazamaz")
        if (pendingApproval != null)
            throw OpException("APPROVAL_PENDING", "önceki onay bekliyor")
        val ops = payload.optJSONArray("ops") ?: JSONArray()
        val destructive = (0 until ops.length()).any {
            ops.optJSONObject(it)?.optString("type") in setOf("delete", "apply_project_patch")
        }
        if (destructive && source == "ajan" && !payload.optBoolean("preapproved", false)) {
            pendingApproval = payload
            throw OpException("APPROVAL_REQUIRED", "yıkıcı işlem için insan onayı gerekli")
        }
        executor.applyOps(payload)
    }

    @ReactMethod fun approvePending(approved: Boolean, promise: Promise) = ok(promise) {
        val p = pendingApproval ?: throw OpException("NO_PENDING", "bekleyen onay yok")
        pendingApproval = null
        if (!approved) return@ok JSONObject().put("approved", false)
        p.put("preapproved", true)
        val receipt = executor.applyOps(p)
        JSONObject().put("approved", true).put("receipt", receipt)
    }

    @ReactMethod fun setAgentEnabled(enabled: Boolean, promise: Promise) = ok(promise) {
        agentEnabled = enabled
        JSONObject().put("agent_enabled", enabled)
    }

    @ReactMethod fun takeover(promise: Promise) = ok(promise) {
        agentEnabled = false
        pendingApproval = null
        jobs.values.forEach { it.cancel() }
        JSONObject().put("agent_enabled", false).put("takeover", true)
    }

    @ReactMethod fun getBridgeIdentity(promise: Promise) = ok(promise) {
        val id = executor.state().getString("id")
        JSONObject().put("project_id", id).put("device_secret", secrets.secret(id))
    }

    @ReactMethod fun pairCode(promise: Promise) = ok(promise) {
        pairCodeValue = (100000..999999).random().toString()
        JSONObject().put("code", pairCodeValue)
            .put("project_id", executor.state().optString("id"))
            .put("version", executor.version())
            .put("token_ttl_sec", 900)
    }

    @ReactMethod fun pickMedia(promise: Promise) {
        val activity = currentActivity
        if (activity == null) { promise.reject("NO_ACTIVITY", "Medya seçmek için uygulama açık olmalı"); return }
        if (pickerPromise != null) { promise.reject("PICKER_BUSY", "Başka bir medya seçimi açık"); return }
        pickerPromise = promise
        try {
            val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType("*/*").putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("video/*", "image/*"))
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
            activity.startActivityForResult(intent, PICK_MEDIA)
        } catch (e: Exception) { pickerPromise = null; promise.reject("MEDIA_ERROR", e.message) }
    }

    @ReactMethod fun getFrames(timesJson: String, maxSize: Double, promise: Promise) = ok(promise) {
        val times = JSONArray(timesJson)
        val p = executor.state()
        val sw = p.optJSONObject("settings")?.optInt("width", 1280) ?: 1280
        val sh = p.optJSONObject("settings")?.optInt("height", 720) ?: 720
        val scale = if (maxSize > 0) minOf(1.0, maxSize / maxOf(sw, sh)) else 0.4
        val w = maxOf(64, (sw * scale).roundToInt() / 2 * 2)
        val h = maxOf(64, (sh * scale).roundToInt() / 2 * 2)
        val out = JSONArray()
        for (i in 0 until times.length()) {
            val t = times.optLong(i)
            val bmp = engine.renderFrame(p, t, w, h)
            out.put(JSONObject()
                .put("time_ms", t)
                .put("width", w).put("height", h)
                .put("png_base64", pngBase64(bmp)))
            bmp.recycle()
        }
        JSONObject().put("version", executor.version()).put("frames", out)
    }

    @ReactMethod fun verifyParity(timesJson: String, promise: Promise) = ok(promise) {
        val times = JSONArray(timesJson)
        val p = executor.state()
        val out = JSONArray()
        for (i in 0 until times.length()) {
            val t = times.optLong(i)
            out.put(JSONObject()
                .put("time_ms", t)
                .put("mean_abs_diff", engine.parityDelta(p, t, 160, 90))
                .put("threshold", 0.5))
        }
        JSONObject().put("version", executor.version()).put("results", out)
    }

    @ReactMethod fun getOpLog(limit: Double, promise: Promise) = ok(promise) {
        executor.opLog(limit.toInt().coerceIn(1, 200))
    }

    @ReactMethod fun undo(promise: Promise) = ok(promise) { executor.undo() }
    @ReactMethod fun redo(promise: Promise) = ok(promise) { executor.redo() }

    @ReactMethod fun addMedia(uri: String, name: String, promise: Promise) = ok(promise) {
        addMediaInternal(Uri.parse(uri), name)
    }

    private fun displayName(uri: Uri): String {
        ctx.contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use {
            if (it.moveToFirst()) return it.getString(0) ?: uri.lastPathSegment ?: "medya"
        }
        return uri.lastPathSegment ?: "medya"
    }

    private fun addMediaInternal(uri: Uri, name: String): JSONObject {
        val mime = ctx.contentResolver.getType(uri) ?: ""
        val isVideo = mime.startsWith("video/") || name.lowercase().endsWith(".mp4") || name.lowercase().endsWith(".mov")
        var dur = 5000L; var w = 1280; var h = 720
        if (isVideo) {
            val r = MediaMetadataRetriever()
            try {
                if (uri.scheme == "content" || uri.scheme == "file") r.setDataSource(ctx, uri) else r.setDataSource(uri.path)
                dur = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)?.toLongOrNull()?.coerceAtLeast(1) ?: 5000L
                w = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_WIDTH)?.toIntOrNull() ?: 1280
                h = r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_HEIGHT)?.toIntOrNull() ?: 720
            } finally { r.release() }
        } else {
            val options = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, options) }
            if (options.outWidth > 0 && options.outHeight > 0) { w = options.outWidth; h = options.outHeight }
        }
        val assetId = "asset_" + java.util.UUID.randomUUID().toString().take(8)
        val asset = JSONObject().put("id", assetId).put("type", if (isVideo) "video" else "image")
            .put("local_uri", uri.toString()).put("duration_ms", dur).put("width", w).put("height", h).put("name", name)
        val existing = executor.state().getJSONArray("tracks").getJSONObject(0).getJSONArray("clips")
        var timelineStart = 0L
        for (i in 0 until existing.length()) {
            val c = existing.optJSONObject(i) ?: continue
            timelineStart = maxOf(timelineStart, c.optLong("timeline_start_ms", 0) + c.optLong("duration_ms", 0))
        }
        val clip = JSONObject().put("id", "clip_" + java.util.UUID.randomUUID().toString().take(8))
            .put("kind", if (isVideo) "video" else "image").put("asset_id", assetId)
            .put("source_in_ms", 0).put("source_out_ms", minOf(dur, 4000L))
            .put("timeline_start_ms", timelineStart).put("duration_ms", minOf(dur, 4000L))
            .put("opacity", 1.0).put("volume", 1.0)
        return executor.applyOps(JSONObject().put("base_version", executor.version()).put("source", "insan")
            .put("summary_tr", "medya eklendi: $name").put("ops", JSONArray()
                .put(JSONObject().put("type", "add_asset").put("asset", asset))
                .put(JSONObject().put("type", "add_clip").put("track_id", "track_v1").put("clip", clip))))
    }

    @ReactMethod fun startExport(configJson: String, promise: Promise) = ok(promise) {
        val cfg = runCatching { JSONObject(configJson) }.getOrDefault(JSONObject())
        val p = executor.state()
        val sw = p.optJSONObject("settings")?.optInt("width", 1280) ?: 1280
        val sh = p.optJSONObject("settings")?.optInt("height", 720) ?: 720
        val scale = minOf(1.0, 720.0 / maxOf(sw, sh))
        val w = ((sw * scale).roundToInt() / 2 * 2).coerceAtLeast(64)
        val h = ((sh * scale).roundToInt() / 2 * 2).coerceAtLeast(64)
        val jobId = "job_" + System.currentTimeMillis()
        val job = ExportJob(engine, exportsDir, p, w, h, cfg.optInt("fps", 24).coerceIn(1, 60)) { _, _ -> }
        jobs[jobId] = job
        Thread(job, "clipforge-export").start()
        JSONObject().put("job_id", jobId).put("exported_version", executor.version())
            .put("width", w).put("height", h)
    }

    @ReactMethod fun exportStatus(jobId: String, promise: Promise) = ok(promise) {
        (jobs[jobId] ?: throw OpException("NOT_FOUND", "export işi yok: $jobId")).status()
    }

    @ReactMethod fun cancelExport(jobId: String, promise: Promise) = ok(promise) {
        val job = jobs[jobId] ?: throw OpException("NOT_FOUND", "export işi yok: $jobId")
        job.cancel()
        JSONObject().put("cancelled", true)
    }

    @ReactMethod fun getCapabilities(promise: Promise) = ok(promise) {
        val t0 = SystemClock.elapsedRealtime()
        engine.renderFrame(executor.state(), 1000L, 160, 90).recycle()
        val ms = SystemClock.elapsedRealtime() - t0
        JSONObject()
            .put("engine", "Kotlin + Skia Canvas")
            .put("shader_dialect", if (Build.VERSION.SDK_INT >= 33) "AGSL" else "SkSL/Canvas")
            .put("android_sdk", Build.VERSION.SDK_INT)
            .put("version", executor.version())
            .put("state_hash", executor.hash())
            .put("ms_per_frame_160x90", ms)
            .put("agent_enabled", agentEnabled)
            .put("approval_pending", pendingApproval != null)
            .put("approval_summary", pendingApproval?.optString("summary_tr", "AI op paketi") ?: "")
            .put("pair_code", pairCodeValue)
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
}
