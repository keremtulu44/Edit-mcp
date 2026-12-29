package com.clipforge.engine

import org.json.JSONArray
import org.json.JSONObject
import kotlin.math.*

/** Tek keyframe değerlendiricisi: easing + keyframe'li her özellik için deterministik ara değer. */
object KeyframeEvaluator {

    fun bezier(x1: Double, y1: Double, x2: Double, y2: Double, x: Double): Double {
        if (x <= 0.0) return 0.0
        if (x >= 1.0) return 1.0
        fun cx(t: Double, a: Double, b: Double) =
            ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t
        var lo = 0.0; var hi = 1.0; var t = x
        repeat(24) {
            t = (lo + hi) / 2
            if (cx(t, x1, x2) < x) lo = t else hi = t
        }
        return cx(t, y1, y2)
    }

    fun ease(name: String, u: Double): Double = when (name) {
        "linear" -> u
        "ease-in" -> u * u * u
        "ease-out" -> 1.0 - (1.0 - u).pow(3)
        "ease-in-out" -> if (u < 0.5) 4 * u * u * u else 1 - ((-2 * u + 2).pow(3)) / 2
        else -> {
            val m = Regex("cubic-bezier\\(([^)]+)\\)").matchEntire(name)
            if (m != null) {
                val p = m.groupValues[1].split(",").mapNotNull { it.trim().toDoubleOrNull() }
                if (p.size == 4) bezier(p[0], p[1], p[2], p[3], u) else u
            } else u
        }
    }

    fun number(keyframes: JSONArray?, timeMs: Long, default: Double): Double {
        if (keyframes == null || keyframes.length() == 0) return default
        val list = (0 until keyframes.length()).mapNotNull { keyframes.optJSONObject(it) }
            .filter { it.has("value") }
            .sortedBy { it.optLong("time_ms", 0) }
        if (list.isEmpty()) return default
        if (timeMs <= list.first().optLong("time_ms", 0)) return list.first().getDouble("value")
        if (timeMs >= list.last().optLong("time_ms", 0)) return list.last().getDouble("value")
        for (i in 1 until list.size) {
            val a = list[i - 1]; val b = list[i]
            val ta = a.optLong("time_ms", 0); val tb = b.optLong("time_ms", 0)
            if (timeMs in ta..tb && tb > ta) {
                val u = (timeMs - ta).toDouble() / (tb - ta)
                val e = ease(a.optString("easing", "linear"), u)
                val va = a.getDouble("value"); val vb = b.getDouble("value")
                return va + (vb - va) * e
            }
        }
        return default
    }

    fun property(clip: JSONObject, prop: String, timeMs: Long, default: Double): Double {
        val kfs = clip.optJSONArray("keyframes") ?: JSONArray()
        val relevant = JSONArray()
        for (i in 0 until kfs.length()) {
            val k = kfs.optJSONObject(i) ?: continue
            if (k.optString("property") == prop) relevant.put(k)
        }
        return number(if (relevant.length() > 0) relevant else null, timeMs, default)
    }

    /** Takma adlı özellik araması: "transform.scale_x" veya "scale_x" gibi adları tek keyframe setinde birleştirir. */
    fun propertyAny(clip: JSONObject, props: List<String>, timeMs: Long, default: Double): Double {
        val kfs = clip.optJSONArray("keyframes") ?: JSONArray()
        val relevant = JSONArray()
        for (i in 0 until kfs.length()) {
            val k = kfs.optJSONObject(i) ?: continue
            if (k.optString("property") in props) relevant.put(k)
        }
        return number(if (relevant.length() > 0) relevant else null, timeMs, default)
    }

    /** Hız eğrisinin integrali: kaynak zaman = source_in + ∫ speed(u) du (1ms tablo). */
    fun sourceTime(clip: JSONObject, localMs: Long): Long {
        val base = clip.optJSONObject("speed")?.optDouble("base", 1.0) ?: 1.0
        val kfs = clip.optJSONObject("speed")?.optJSONArray("ramp_keyframes")
        val srcIn = clip.optLong("source_in_ms", 0)
        if (kfs == null || kfs.length() == 0) return srcIn + (localMs * base).toLong()
        var acc = 0.0
        val step = 1L
        var t = 0L
        while (t < localMs) {
            acc += number(kfs, t, base)
            t += step
        }
        return srcIn + acc.toLong()
    }
}
