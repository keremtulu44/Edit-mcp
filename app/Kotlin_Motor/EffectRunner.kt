package com.clipforge.engine

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapShader
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.RectF
import android.graphics.RuntimeShader
import android.graphics.Shader
import android.os.Build
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

/**
 * WP-6: efekt yürütücü — clip.effects dizisini AGSL RuntimeShader ile çizer (Android 13+).
 *
 * Kaynak çözümlemesi sırası: assets/shaders/catalog/<id>.agsl → assets/shaders/<id>.agsl
 * → filesDir/usershaders/<id>.agsl (WP-7 kullanıcı shader'ları). Bulunamazsa efekt atlanır.
 *
 * Uniform kuralı (gl-transitions resmî çeviri düzeni):
 *   uniform shader _from / _to, uniform float2 _resolution, uniform float progress, uniform float ratio
 * + shader_index.json'daki param tanımları; değerler: efekt params JSON →
 *   "effect.<effect_id>.<param>" keyframe'i → index default'u.
 */
class EffectRunner(private val context: Context, private val userShadersDir: File) {

    private val sources = HashMap<String, String>()
    private var index: JSONObject? = null

    val supported: Boolean get() = Build.VERSION.SDK_INT >= 33

    private fun shaderIndex(): JSONObject {
        if (index == null) {
            index = try {
                JSONObject(context.assets.open("catalog/shader_index.json").bufferedReader().use { it.readText() })
            } catch (e: Exception) {
                JSONObject()
            }
            // Kullanıcı shader'ları (WP-7): filesDir/usershaders/index.json girdilerini birleştir.
            val userIndex = File(userShadersDir, "index.json")
            if (userIndex.isFile) {
                try {
                    val user = JSONObject(userIndex.readText())
                    val keys = ArrayList<String>()
                    val it0 = user.keys()
                    while (it0.hasNext()) keys.add(it0.next())
                    for (k in keys) index!!.put(k, user.getJSONObject(k))
                } catch (e: Exception) {
                    // bozuk kullanıcı index'i: kataloğu olduğu gibi bırak
                }
            }
        }
        return index!!
    }

    fun loadSource(effectId: String): String? {
        if (!supported || effectId.isEmpty()) return null
        sources[effectId]?.let { return it }
        for (path in listOf("shaders/catalog/$effectId.agsl", "shaders/$effectId.agsl")) {
            try {
                val src = context.assets.open(path).bufferedReader().use { it.readText() }
                sources[effectId] = src
                return src
            } catch (e: Exception) {
                // sıradaki aday
            }
        }
        val file = File(userShadersDir, "$effectId.agsl")
        if (file.isFile) {
            return try {
                val src = file.readText()
                sources[effectId] = src
                src
            } catch (e: Exception) {
                null
            }
        }
        return null
    }

    private fun shaderFor(effectId: String): RuntimeShader? = try {
        RuntimeShader(loadSource(effectId) ?: return null)
    } catch (e: Exception) {
        null
    }

    private fun paramValue(eff: JSONObject, clip: JSONObject, local: Long, param: JSONObject): Double {
        val raw = eff.optJSONObject("params")?.opt(param.optString("name"))
        if (raw is Number) return raw.toDouble()
        if (raw is Boolean) return if (raw) 1.0 else 0.0
        val def = when (val d = param.opt("default")) {
            is Number -> d.toDouble()
            is Boolean -> if (d) 1.0 else 0.0
            else -> 0.0
        }
        return KeyframeEvaluator.property(clip, "effect." + eff.optString("effect_id") + "." + param.optString("name"), local, def)
    }

    private fun wire(shader: RuntimeShader, eff: JSONObject, clip: JSONObject, local: Long,
                     from: Bitmap, to: Bitmap, width: Int, height: Int) {
        val idx = shaderIndex().optJSONObject(eff.optString("effect_id")) ?: JSONObject()
        shader.setInputShader("_from", BitmapShader(from, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP))
        shader.setInputShader("_to", BitmapShader(to, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP))
        shader.setFloatUniform("_resolution", width.toFloat(), height.toFloat())
        shader.setFloatUniform("progress", 0f)
        shader.setFloatUniform("ratio", if (height > 0) width.toFloat() / height else 1f)
        val params = idx.optJSONArray("params") ?: JSONArray()
        for (i in 0 until params.length()) {
            val p = params.optJSONObject(i) ?: continue
            val name = p.optString("name")
            if (name.isEmpty() || name == "progress") continue
            val value = paramValue(eff, clip, local, p)
            when (p.optString("type")) {
                "color" -> shader.setColorUniform(name, Color.rgb(
                    (value * 255).toInt().coerceIn(0, 255), (value * 255).toInt().coerceIn(0, 255), (value * 255).toInt().coerceIn(0, 255)))
                "int", "ivec2" -> if (p.optString("type") == "ivec2") {
                    shader.setIntUniform(name, value.toInt(), value.toInt())
                } else shader.setIntUniform(name, value.toInt())
                "vec2" -> shader.setFloatUniform(name, value.toFloat(), value.toFloat())
                "vec3" -> shader.setFloatUniform(name, value.toFloat(), value.toFloat(), value.toFloat())
                "vec4" -> shader.setFloatUniform(name, value.toFloat(), value.toFloat(), value.toFloat(), 1f)
                else -> shader.setFloatUniform(name, value.toFloat())
            }
        }
    }

    /** Tek girişli efekt zincirini bitmap'e uygular; etki yoksa girdiyi aynen döndürür. */
    fun applyToBitmap(input: Bitmap?, effects: JSONArray?, local: Long, clip: JSONObject): Bitmap? {
        if (input == null || effects == null || effects.length() == 0 || !supported) return input
        var current = input
        var owned = false
        try {
            for (i in 0 until effects.length()) {
                val cur = current ?: break
                val eff = effects.optJSONObject(i) ?: continue
                if (eff.optString("scope", "clip") != "clip") continue
                val shader = shaderFor(eff.optString("effect_id")) ?: continue
                wire(shader, eff, clip, local, cur, cur, cur.width, cur.height)
                val paint = Paint(Paint.ANTI_ALIAS_FLAG)
                paint.shader = shader
                val out = Bitmap.createBitmap(cur.width, cur.height, Bitmap.Config.ARGB_8888)
                val canvas = Canvas(out)
                canvas.drawColor(Color.TRANSPARENT, PorterDuff.Mode.CLEAR)
                canvas.drawRect(RectF(0f, 0f, cur.width.toFloat(), cur.height.toFloat()), paint)
                if (owned) cur.recycle()
                current = out
                owned = true
            }
        } catch (e: Exception) {
            // Beklenmeyen shader hatası: zinciri kes, şimdiye kadar üretilen kısmı döndür.
        }
        return current
    }
}
