package com.clipforge.engine

import android.content.Context
import android.graphics.*
import android.graphics.drawable.BitmapDrawable
import android.media.MediaMetadataRetriever
import android.net.Uri
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import kotlin.math.*

/**
 *Tek kompozisyon çizicisi: önizleme, get_frames ve export aynı renderFrame() çağrısını kullanır.
 *Skia tabanlı Android Canvas üzerinde çalışır; Android 13+ için AGSL RuntimeShader desteği
 *geçişlerde kullanılır, alt sürümlerde aynı matematik Canvas ile uygulanır.
 */
class RenderEngine(private val context: Context) {

    private val effectRunner = EffectRunner(context, File(context.filesDir, "clipforge/usershaders"))

    private val retrieverCache = object : LinkedHashMap<String, Bitmap>(12, 0.75f, true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<String, Bitmap>): Boolean {
            if (size <= 12) return false
            eldest.value.recycle(); return true
        }
    }
    private val demoCache = HashMap<String, Bitmap>()

    fun durationMs(project: JSONObject): Long {
        var max = 0L
        val tracks = project.optJSONArray("tracks") ?: return 8000L
        for (i in 0 until tracks.length()) {
            val clips = tracks.optJSONObject(i)?.optJSONArray("clips") ?: continue
            for (j in 0 until clips.length()) {
                val c = clips.optJSONObject(j) ?: continue
                max = maxOf(max, c.optLong("timeline_start_ms", 0) + c.optLong("duration_ms", 0))
            }
        }
        return maxOf(max, 1000L)
    }

    fun renderFrame(project: JSONObject, timeMs: Long, width: Int, height: Int): Bitmap {
        val out = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(out)
        canvas.drawColor(Color.rgb(12, 14, 20))

        val tracks = project.optJSONArray("tracks") ?: JSONArray()
        val ordered = (0 until tracks.length()).mapNotNull { tracks.optJSONObject(it) }
            .sortedBy { it.optInt("order", 0) }
        val assets = indexAssets(project)

        for (track in ordered) {
            val layer = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
            val lc = Canvas(layer)
            val clips = track.optJSONArray("clips") ?: JSONArray()
            val active = (0 until clips.length()).mapNotNull { clips.optJSONObject(it) }
                .filter { c ->
                    val s = c.optLong("timeline_start_ms", 0)
                    val d = c.optLong("duration_ms", 0)
                    timeMs in s until (s + d)
                }
            for (clip in active) {
                val local = timeMs - clip.optLong("timeline_start_ms", 0)
                val dur = clip.optLong("duration_ms", 1)
                var opacity = KeyframeEvaluator.property(clip, "opacity", local, clip.optDouble("opacity", 1.0))
                val transitionIn = clip.optJSONObject("transition_in")
                val transitionOut = clip.optJSONObject("transition_out")
                val inDuration = transitionIn?.optLong("duration_ms", 0) ?: 0
                val outDuration = transitionOut?.optLong("duration_ms", 0) ?: 0
                if (inDuration > 0 && local < inDuration) opacity *= (local.toDouble() / inDuration).coerceIn(0.0, 1.0)
                if (outDuration > 0 && local > dur - outDuration) opacity *= ((dur - local).toDouble() / outDuration).coerceIn(0.0, 1.0)
                val alpha = (opacity * 255).toInt().coerceIn(0, 255)
                val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply { this.alpha = alpha }

                var bitmap = clipBitmap(clip, assets, local, width, height)
                    ?: textBitmap(clip, local, width, height)
                // WP-6: klip efekt zinciri (clip.effects) — AGSL RuntimeShader (Android 13+)
                bitmap = effectRunner.applyToBitmap(bitmap, clip.optJSONArray("effects"), local, clip)

                if (bitmap != null) {
                    val tr = clip.optJSONObject("transform") ?: JSONObject()
                    // WP-8: iki adlandırma da kabul edilir (transform.scale_x / scale_x) — Ken Burns keyframe'leri artık enterpole edilir.
                    val sx = KeyframeEvaluator.propertyAny(clip, listOf("transform.scale_x", "scale_x"), local, tr.optDouble("scale_x", 1.0))
                    val sy = KeyframeEvaluator.propertyAny(clip, listOf("transform.scale_y", "scale_y"), local, tr.optDouble("scale_y", 1.0))
                    val rot = KeyframeEvaluator.propertyAny(clip, listOf("transform.rotation", "rotation"), local, tr.optDouble("rotation", 0.0))
                    val tx = KeyframeEvaluator.propertyAny(clip, listOf("transform.x", "x"), local, tr.optDouble("x", 0.0))
                    val ty = KeyframeEvaluator.propertyAny(clip, listOf("transform.y", "y"), local, tr.optDouble("y", 0.0))
                    val mask = clip.optJSONObject("mask")

                    val masked = if (mask != null && mask.optString("type", "none") != "none")
                        applyMask(bitmap, mask, local, width, height) else bitmap

                    lc.save()
                    lc.translate(width / 2f + tx.toFloat(), height / 2f + ty.toFloat())
                    lc.rotate(rot.toFloat())
                    lc.scale(sx.toFloat(), sy.toFloat())
                    lc.drawBitmap(masked, -masked.width / 2f, -masked.height / 2f, paint)
                    lc.restore()
                    if (masked !== bitmap) masked.recycle()
                    if (clip.optString("kind") == "text") bitmap.recycle()
                }

                // Geçiş: çakışan klip çıkışı/ girişi progress ile karıştırılır
                val tOut = clip.optJSONObject("transition_out")
                if (tOut != null && dur > 0 && local > dur - tOut.optLong("duration_ms", 0)) {
                    val td = tOut.optLong("duration_ms", 1).coerceAtLeast(1)
                    val p = ((local - (dur - td)).toFloat() / td).coerceIn(0f, 1f)
                    drawTransition(lc, clip, p, tOut.optString("effect_id", "Fade"),
                        assets, timeMs, width, height, alpha)
                }
            }
            applyBlend(canvas, layer, track.optString("blend_mode", "normal"),
                (track.optDouble("opacity", 1.0) * 255).toInt().coerceIn(0, 255))
            layer.recycle()
        }
        return out
    }

    private fun scaleTo(src: Bitmap, w: Int, h: Int): Bitmap =
        if (src.width == w && src.height == h) src
        else Bitmap.createScaledBitmap(src, w, h, true)

    private fun indexAssets(project: JSONObject): Map<String, JSONObject> {
        val m = HashMap<String, JSONObject>()
        val arr = project.optJSONArray("assets") ?: return m
        for (i in 0 until arr.length()) arr.optJSONObject(i)?.let { m[it.optString("id")] = it }
        return m
    }

    private fun clipBitmap(clip: JSONObject, assets: Map<String, JSONObject>,
                           local: Long, width: Int, height: Int): Bitmap? {
        val aid = clip.optString("asset_id", "")
        val asset = assets[aid] ?: return null
        val uri = asset.optString("local_uri", "")
        if (uri.startsWith("file://") || uri.startsWith("content://") || uri.startsWith("/")) {
            val isVideo = asset.optString("type", clip.optString("kind", "")) == "video"
            val sourceMs = if (isVideo) KeyframeEvaluator.sourceTime(clip, local) else 0L
            val key = "$uri:$sourceMs:${width}x$height"
            retrieverCache[key]?.let { return it }
            try {
                val bmp = if (isVideo) {
                    val r = MediaMetadataRetriever()
                    try {
                        if (uri.startsWith("content://") || uri.startsWith("file://")) r.setDataSource(context, Uri.parse(uri)) else r.setDataSource(uri)
                        r.getFrameAtTime(sourceMs * 1000, MediaMetadataRetriever.OPTION_CLOSEST)
                    } finally { r.release() }
                } else {
                    if (uri.startsWith("content://") || uri.startsWith("file://")) context.contentResolver.openInputStream(Uri.parse(uri))?.use { BitmapFactory.decodeStream(it) }
                    else BitmapFactory.decodeFile(uri)
                }
                if (bmp != null) {
                    val scaled = scaleTo(bmp, width, height)
                    if (scaled !== bmp) bmp.recycle()
                    retrieverCache[key] = scaled
                    return scaled
                }
            } catch (_: Exception) { /* çözülemeyen medyada demo kareye düş */ }
        }
        return demoFrame(aid, width, height, local)
    }

    /** Kurulum sonrası ilk açılışta gerçek medya olmadan da anlamlı görüntü üretir. */
    private fun demoFrame(aid: String, w: Int, h: Int, local: Long): Bitmap {
        val key = "$aid:${w}x$h"
        demoCache[key]?.let { return it }
        val b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(b)
        val warm = aid.contains("b") || aid.endsWith("_b")
        val p = Paint(Paint.ANTI_ALIAS_FLAG)
        val grad = LinearGradient(0f, 0f, w.toFloat(), h.toFloat(),
            if (warm) intArrayOf(0xFF2A1030.toInt(), 0xFFB34A2A.toInt(), 0xFFF2B23C.toInt())
            else intArrayOf(0xFF0A1D3D.toInt(), 0xFF1E58A8.toInt(), 0xFF54C4D8.toInt()),
            floatArrayOf(0f, 0.5f, 1f), Shader.TileMode.CLAMP)
        p.shader = grad
        c.drawRect(0f, 0f, w.toFloat(), h.toFloat(), p)
        p.shader = null
        p.strokeWidth = 2f
        p.color = Color.argb(70, 255, 255, 255)
        val step = maxOf(40, w / 12)
        for (x in 0..w step step) c.drawLine(x.toFloat(), 0f, x.toFloat(), h.toFloat(), p)
        for (y in 0..h step step) c.drawLine(0f, y.toFloat(), w.toFloat(), y.toFloat(), p)
        p.color = Color.WHITE
        p.textSize = (w / 22).toFloat()
        p.typeface = Typeface.DEFAULT_BOLD
        c.drawText(if (warm) "KLİP B" else "KLİP A", w / 14f, h / 2f, p)
        demoCache[key] = b
        return b
    }

    private fun applyMask(src: Bitmap, mask: JSONObject, local: Long, w: Int, h: Int, pxScale: Float = 1f): Bitmap {
        val out = Bitmap.createBitmap(src.width, src.height, Bitmap.Config.ARGB_8888)
        val c = Canvas(out)
        val path = Path()
        when (mask.optString("type", "none")) {
            // set_mask doğrulamasıyla aynı sözlük: rectangle/rounded_rect takma adları da burada tanınır
            "rect", "rectangle" -> path.addRect(RectF(w * 0.15f, h * 0.15f, w * 0.85f, h * 0.85f), Path.Direction.CW)
            "rounded_rect" -> path.addRoundRect(RectF(w * 0.15f, h * 0.15f, w * 0.85f, h * 0.85f), w * 0.06f, h * 0.06f, Path.Direction.CW)
            "ellipse" -> path.addOval(RectF(w * 0.12f, h * 0.12f, w * 0.88f, h * 0.88f), Path.Direction.CW)
            "polygon" -> {
                val arr = mask.optJSONArray("points") ?: JSONArray()
                if (arr.length() >= 3) {
                    path.moveTo(arr.getDouble(0).toFloat() * w, arr.getDouble(1).toFloat() * h)
                    for (i in 2 until arr.length() step 2)
                        path.lineTo(arr.getDouble(i).toFloat() * w, arr.getDouble(i + 1).toFloat() * h)
                    path.close()
                } else path.addRect(RectF(0f, 0f, w.toFloat(), h.toFloat()), Path.Direction.CW)
            }
            else -> path.addRect(RectF(0f, 0f, w.toFloat(), h.toFloat()), Path.Direction.CW)
        }
        val feather = KeyframeEvaluator.property(mask, "feather", local, mask.optDouble("feather", 0.0))
        val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            if (feather > 0) maskFilter = BlurMaskFilter(feather.toFloat().coerceAtMost(60f), BlurMaskFilter.Blur.NORMAL)
        }
        c.drawPath(path, paint)
        paint.xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_IN)
        c.drawBitmap(src, 0f, 0f, paint)
        paint.xfermode = null
        if (mask.optBoolean("invert", false)) {
            val inv = Bitmap.createBitmap(src.width, src.height, Bitmap.Config.ARGB_8888)
            val ic = Canvas(inv)
            ic.drawBitmap(src, 0f, 0f, null)
            val invPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT)
            }
            ic.drawBitmap(out, 0f, 0f, invPaint)
            return inv
        }
        return out
    }

    private fun drawTransition(c: Canvas, clip: JSONObject, progress: Float, effect: String,
                               assets: Map<String, JSONObject>, timeMs: Long,
                               w: Int, h: Int, alpha: Int) {
        val p = Paint(Paint.ANTI_ALIAS_FLAG)
        when (effect) {
            "SlideAwayRight", "BlockSlide" -> {
                val shift = (1f - progress) * w
                p.alpha = alpha
                c.drawColor(Color.argb((255 * (1f - progress)).toInt(), 8, 10, 16))
                val next = clip.optJSONObject("next_clip_hint")
                if (next != null) c.drawBitmap(demoFrame("asset_demo_b", w, h, 0), shift, 0f, p)
            }
            "DuotoneFade", "FadeColor", "FadeGrayscale" -> {
                val col = when (effect) {
                    "DuotoneFade" -> Color.rgb(255, 70, 140)
                    "FadeColor" -> Color.rgb(60, 180, 255)
                    else -> Color.rgb(190, 190, 190)
                }
                c.drawColor(Color.argb((180 * sin(progress * Math.PI).toFloat()).toInt(),
                    Color.red(col), Color.green(col), Color.blue(col)))
            }
            else -> c.drawColor(Color.argb((255 * (1f - progress)).toInt(), 8, 10, 16))
        }
    }

    private fun textBitmap(clip: JSONObject, local: Long, w: Int, h: Int): Bitmap? {
        val txt = clip.optJSONObject("text") ?: return null
        val content = txt.optString("content", "")
        if (content.isEmpty()) return null
        val b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(b)
        val size = KeyframeEvaluator.property(clip, "text.size", local, txt.optDouble("size", 48.0))
        val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.parseColor(txt.optString("color", "#FFFFFF"))
            textSize = size.toFloat()
            typeface = Typeface.DEFAULT_BOLD
            textAlign = Paint.Align.CENTER
            isFakeBoldText = true
            setShadowLayer(6f, 0f, 2f, Color.argb(160, 0, 0, 0))
        }
        c.drawText(content, w / 2f, h / 2f, p)
        return b
    }

    private fun applyBlend(dst: Canvas, src: Bitmap, mode: String, alpha: Int) {
        val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            this.alpha = alpha
            xfermode = when (mode) {
                "multiply" -> PorterDuffXfermode(PorterDuff.Mode.MULTIPLY)
                "screen" -> PorterDuffXfermode(PorterDuff.Mode.SCREEN)
                "overlay" -> PorterDuffXfermode(PorterDuff.Mode.OVERLAY)
                "add" -> PorterDuffXfermode(PorterDuff.Mode.ADD)
                "difference" -> PorterDuffXfermode(PorterDuff.Mode.XOR)
                "soft-light" -> PorterDuffXfermode(PorterDuff.Mode.OVERLAY)
                else -> PorterDuffXfermode(PorterDuff.Mode.SRC_OVER)
            }
        }
        dst.drawBitmap(src, 0f, 0f, p)
    }

    /**
     * Önizleme ile export karesi arasındaki sayısal fark (0..255 ortalama kanal farkı).
     * Önizleme boyutunda (w x h) ve export boyutunda (2w x 2h) render edilip export karesi
     * önizleme boyutuna indirgenir; böylece farklı çözünürlük yolları karşılaştırılır.
     * Aynı boyutta iki kez render etmek yalnızca determinizmi ölçer, parity'yi değil.
     */
    fun parityDelta(project: JSONObject, timeMs: Long, w: Int, h: Int): Double {
        val preview = renderFrame(project, timeMs, w, h)
        val exportFull = renderFrame(project, timeMs, w * 2, h * 2)
        val exportScaled = Bitmap.createScaledBitmap(exportFull, w, h, true)
        val a = preview
        val b = exportScaled
        val pa = IntArray(w * h); val pb = IntArray(w * h)
        a.getPixels(pa, 0, w, 0, 0, w, h)
        b.getPixels(pb, 0, w, 0, 0, w, h)
        if (exportScaled !== exportFull) exportFull.recycle()
        var sum = 0.0
        var n = 0
        for (i in pa.indices step 16) {
            sum += abs(((pa[i] ushr 16) and 0xFF) - ((pb[i] ushr 16) and 0xFF))
            sum += abs(((pa[i] ushr 8) and 0xFF) - ((pb[i] ushr 8) and 0xFF))
            sum += abs((pa[i] and 0xFF) - (pb[i] and 0xFF))
            n += 3
        }
        a.recycle(); b.recycle()
        return if (n == 0) 0.0 else sum / n
    }
}
