package com.clipforge.engine

import org.json.JSONArray
import org.json.JSONObject
import java.security.MessageDigest
import java.util.Locale

/** Kanonik JSON: anahtarlar sıralı, boşluk yok. Telefon ile ajan arasında hash eşitliğinin temeli. */
object Canonical {
    private fun quote(value: String): String = buildString {
        append('"')
        var i = 0
        while (i < value.length) {
            val c = value[i]
            when (c) {
                '"' -> append("\\\"")
                '\\' -> append("\\\\")
                '\b' -> append("\\b")
                '\u000c' -> append("\\f")
                '\n' -> append("\\n")
                '\r' -> append("\\r")
                '\t' -> append("\\t")
                else -> if (c.code < 0x20 || (c.isHighSurrogate() && (i + 1 >= value.length || !value[i + 1].isLowSurrogate())) || (c.isLowSurrogate() && (i == 0 || !value[i - 1].isHighSurrogate()))) {
                    append("\\u").append(c.code.toString(16).padStart(4, '0'))
                } else append(c)
            }
            i++
        }
        append('"')
    }

    fun stringOf(v: Any?): String = when (v) {
        null, JSONObject.NULL -> "null"
        is JSONObject -> buildString {
            append('{')
            val names = v.names() ?: JSONArray()
            val keys: List<String> = (0 until names.length()).map { i -> names.getString(i) }.sorted()
            keys.forEachIndexed { i, k ->
                if (i > 0) append(',')
                append(quote(k)).append(':').append(stringOf(v.get(k)))
            }
            append('}')
        }
        is JSONArray -> buildString {
            append('[')
            for (i in 0 until v.length()) {
                if (i > 0) append(',')
                append(stringOf(v.get(i)))
            }
            append(']')
        }
        is Double -> if (v == v && !v.isInfinite()) {
            val s = String.format(Locale.US, "%.6f", v).trimEnd('0').trimEnd('.')
            if (s == "-0" || s.isEmpty()) "0" else s
        } else "0"
        is Float -> stringOf(v.toDouble())
        is Number -> v.toString()
        is Boolean -> v.toString()
        else -> quote(v.toString())
    }

    fun hash(v: Any?): String = rawHash(stringOf(v))

    fun rawHash(value: String): String {
        val md = MessageDigest.getInstance("SHA-256")
        return md.digest(value.toByteArray(Charsets.UTF_8)).joinToString("") { "%02x".format(it) }
    }
}

object Invariants {
    /** Bütün paket uygulanmadan önce tek seferde doğrulanır; ihlalde hiçbir şey kaydedilmez. */
    fun validate(p: JSONObject): List<String> {
        val errs = mutableListOf<String>()
        if (!p.has("version") || p.getInt("version") < 0) errs.add("geçersiz sürüm")
        if (!p.optString("id", "").matches(Regex("^[a-zA-Z0-9_-]{8,96}$"))) errs.add("geçersiz proje id")
        val assets = p.optJSONArray("assets") ?: JSONArray()
        val assetIds = HashSet<String>()
        for (i in 0 until assets.length()) {
            val a = assets.optJSONObject(i) ?: continue
            val id = a.optString("id", "")
            if (id.isEmpty() || !assetIds.add(id)) errs.add("tekrarlı/boş asset id: $id")
            if (a.optDouble("duration_ms", -1.0) < 0) errs.add("asset süresi negatif: $id")
        }
        val tracks = p.optJSONArray("tracks") ?: JSONArray()
        val trackIds = HashSet<String>()
        val clipIds = HashSet<String>()
        for (i in 0 until tracks.length()) {
            val t = tracks.optJSONObject(i) ?: continue
            val tid = t.optString("id", "")
            if (tid.isEmpty() || !trackIds.add(tid)) errs.add("tekrarlı/boş track id: $tid")
            val clips = t.optJSONArray("clips") ?: JSONArray()
            val sorted = mutableListOf<Triple<Long, Long, JSONObject>>()
            for (j in 0 until clips.length()) {
                val c = clips.optJSONObject(j) ?: continue
                val cid = c.optString("id", "")
                if (cid.isEmpty() || !clipIds.add(cid)) errs.add("tekrarlı/boş clip id: $cid")
                if (c.optDouble("opacity", 1.0) !in 0.0..1.0) errs.add("opaklık aralık dışı: $cid")
                val start = c.optLong("timeline_start_ms", -1)
                val dur = c.optLong("duration_ms", -1)
                if (start < 0 || dur <= 0) errs.add("klip zamanı geçersiz: ${c.optString("id")}")
                val aid = c.optString("asset_id", "")
                if (aid.isNotEmpty() && !assetIds.contains(aid)) errs.add("bilinmeyen asset: $aid")
                val srcIn = c.optLong("source_in_ms", 0)
                val srcOut = c.optLong("source_out_ms", 0)
                if (c.has("source_out") && srcOut < srcIn) errs.add("source_out < source_in: ${c.optString("id")}")
                val tin = c.optJSONObject("transition_in")
                val tout = c.optJSONObject("transition_out")
                if ((tin?.optLong("duration_ms", 0) ?: 0) > dur || (tout?.optLong("duration_ms", 0) ?: 0) > dur) errs.add("geçiş klipten uzun")
                val kfs = c.optJSONArray("keyframes") ?: JSONArray()
                for (k in 0 until kfs.length()) {
                    val kf = kfs.optJSONObject(k) ?: continue
                    val kt = kf.optLong("time_ms", -1)
                    if (kt < 0 || kt > dur) errs.add("keyframe klip dışında: ${kf.optString("property")}")
                }
                sorted.add(Triple(start, start + dur, c))
            }
            // Aynı track'te çakışma yalnızca komşu kliplerin geçiş süresi kadar olabilir.
            sorted.sortBy { it.first }
            for (k in 1 until sorted.size) {
                val previous = sorted[k - 1]; val current = sorted[k]
                val overlap = previous.second - current.first
                val overlapLimit = maxOf(previous.third.optJSONObject("transition_out")?.optLong("duration_ms", 0) ?: 0,
                    current.third.optJSONObject("transition_in")?.optLong("duration_ms", 0) ?: 0)
                if (overlap > overlapLimit) {
                    errs.add("track $tid içinde geçiş sınırını aşan klip çakışması: ${overlap}ms")
                    break
                }
            }
        }
        return errs
    }
}

object Templates {
    /**
     * Şablon projesini mevcut proje üzerine uygulanabilir patch'e çevirir.
     * Şablondaki asset dizisi slot listesidir; klipler asset_map ile gerçek asset'lere bağlanır.
     * id/version apply_project_patch tarafından mevcut projeden korunur.
     */
    fun importTemplate(current: JSONObject, template: JSONObject, assetMap: JSONObject): JSONObject {
        val merged = JSONObject(Canonical.stringOf(template))
        val currentAssets = current.optJSONArray("assets") ?: JSONArray()
        merged.put("assets", JSONArray(currentAssets.toString()))
        val tracks = merged.optJSONArray("tracks") ?: JSONArray()
        for (t in 0 until tracks.length()) {
            val clips = tracks.optJSONObject(t)?.optJSONArray("clips") ?: continue
            for (c in 0 until clips.length()) {
                val clip = clips.optJSONObject(c) ?: continue
                val slot = clip.optString("asset_id", "")
                if (slot.isNotEmpty()) {
                    if (!assetMap.has(slot)) throw OpException("UNKNOWN_ASSET", "asset_map slot eksik: $slot")
                    clip.put("asset_id", assetMap.getString(slot))
                }
            }
        }
        return merged
    }
}

object Defaults {
    fun project(name: String = "Yeni Proje"): JSONObject = JSONObject().apply {
        put("schema_version", 1)
        put("id", "proj_" + java.util.UUID.randomUUID().toString().replace("-", "").take(20))
        put("name", name)
        put("version", 1)
        put("settings", JSONObject().apply {
            put("fps", 30); put("width", 1280); put("height", 720); put("aspect", "16:9")
        })
        put("assets", JSONArray())
        put("tracks", JSONArray().apply {
            put(JSONObject().apply {
                put("id", "track_v1"); put("type", "video"); put("order", 0)
                put("blend_mode", "normal"); put("opacity", 1.0)
                put("clips", JSONArray())
            })
            put(JSONObject().apply {
                put("id", "track_o1"); put("type", "overlay"); put("order", 1)
                put("blend_mode", "normal"); put("opacity", 1.0)
                put("clips", JSONArray())
            })
            put(JSONObject().apply {
                put("id", "track_t1"); put("type", "text"); put("order", 2)
                put("blend_mode", "normal"); put("opacity", 1.0)
                put("clips", JSONArray())
            })
        })
        put("markers", JSONArray())
    }

    /** Demo medyası olmadan da gerçek kare doğrulaması yapılabilsin diye örnek proje. */
    fun demoProject(): JSONObject = project("ClipMcp Demo").apply {
        val assets = getJSONArray("assets")
        assets.put(JSONObject().apply {
            put("id", "asset_demo_a"); put("type", "image"); put("local_uri", "demo://a")
            put("duration_ms", 8000); put("width", 1280); put("height", 720)
        })
        assets.put(JSONObject().apply {
            put("id", "asset_demo_b"); put("type", "image"); put("local_uri", "demo://b")
            put("duration_ms", 8000); put("width", 1280); put("height", 720)
        })
        val v = getJSONArray("tracks").getJSONObject(0).getJSONArray("clips")
        v.put(JSONObject().apply {
            put("id", "clip_a"); put("kind", "image"); put("asset_id", "asset_demo_a")
            put("source_in_ms", 0); put("source_out_ms", 4000)
            put("timeline_start_ms", 0); put("duration_ms", 4000)
            put("speed", JSONObject().put("base", 1.0))
            put("transform", JSONObject().apply {
                put("x", 0.0); put("y", 0.0); put("scale_x", 1.0); put("scale_y", 1.0)
                put("rotation", 0.0)
            })
            put("opacity", 1.0); put("volume", 1.0)
            put("effects", JSONArray()); put("keyframes", JSONArray())
            put("transition_out", JSONObject().put("effect_id", "Fade").put("duration_ms", 600))
            put("mask", JSONObject().put("type", "none").put("feather", 0.0))
        })
        v.put(JSONObject().apply {
            put("id", "clip_b"); put("kind", "image"); put("asset_id", "asset_demo_b")
            put("source_in_ms", 0); put("source_out_ms", 4000)
            put("timeline_start_ms", 3400); put("duration_ms", 4000)
            put("speed", JSONObject().put("base", 1.0))
            put("transform", JSONObject().apply {
                put("x", 0.0); put("y", 0.0); put("scale_x", 1.0); put("scale_y", 1.0)
                put("rotation", 0.0)
            })
            put("opacity", 1.0); put("volume", 1.0)
            put("effects", JSONArray()); put("keyframes", JSONArray())
            put("mask", JSONObject().put("type", "ellipse").put("feather", 12.0))
            put("transition_in", JSONObject().put("effect_id", "Fade").put("duration_ms", 600))
        })
        getJSONArray("tracks").getJSONObject(2).getJSONArray("clips").put(JSONObject().apply {
            put("id", "text_1"); put("kind", "text")
            put("timeline_start_ms", 500); put("duration_ms", 3500)
            put("opacity", 1.0)
            put("text", JSONObject().apply {
                put("content", "ClipMcp · AI Editör")
                put("size", 48.0); put("color", "#FFFFFF")
            })
            put("transform", JSONObject().put("x", 0.0).put("y", 180.0)
                .put("scale_x", 1.0).put("scale_y", 1.0).put("rotation", 0.0))
            put("keyframes", JSONArray().apply {
                put(JSONObject().apply {
                    put("property", "opacity"); put("time_ms", 0); put("value", 0.0)
                    put("easing", "ease-out")
                })
                put(JSONObject().apply {
                    put("property", "opacity"); put("time_ms", 600); put("value", 1.0)
                    put("easing", "linear")
                })
            })
        })
    }
}
