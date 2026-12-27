package com.clipforge.engine

import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.security.MessageDigest

class OpException(val code: String, message: String) : Exception(message)

/** Tek op kapısı: insan arayüzü ve ajan (REST/MCP) aynı yürütücüyü çağırır. */
class OpExecutor(private val dir: File) {
    private val projectFile = File(dir, "project.json")
    private val logFile = File(dir, "op_log.jsonl")
    private val undoStack = ArrayDeque<String>()
    private val redoStack = ArrayDeque<String>()
    private var lastHash: String = "genesis"

    var project: JSONObject = Defaults.demoProject()
        private set

    init {
        dir.mkdirs()
        if (projectFile.exists()) {
            project = JSONObject(projectFile.readText())
            lastHash = Canonical.hash(project)
            if (logFile.exists()) logFile.readLines().lastOrNull()?.let {
                runCatching { lastHash = JSONObject(it).optString("hash", lastHash) }
            }
        } else {
            commit(project, "sistem", "başlangıç projesi")
        }
    }

    fun state(): JSONObject = JSONObject(Canonical.stringOf(project))

    fun version(): Int = project.optInt("version", 1)

    fun hash(): String = Canonical.hash(project)

    fun resetDemo(): JSONObject {
        val oldId = project.optString("id")
        val next = Defaults.demoProject()
        if (oldId.isNotEmpty()) next.put("id", oldId)
        next.put("version", version() + 1)
        project = next
        undoStack.clear(); redoStack.clear()
        commit(project, "insan", "demo projesi yüklendi")
        return state()
    }

    fun opLog(limit: Int = 60, sinceSeq: Long = -1): JSONArray {
        if (!logFile.exists()) return JSONArray()
        val lines = logFile.readLines().mapNotNull { runCatching { JSONObject(it) }.getOrNull() }
            .filter { sinceSeq < 0 || it.optLong("seq", 0) > sinceSeq }
        return JSONArray().apply { lines.takeLast(limit).forEach { put(it) } }
    }

    /** Atomik paket: doğrulama hatasında hiçbir op kaydedilmez. */
    fun applyOps(payload: JSONObject): JSONObject {
        val base = payload.optInt("base_version", -1)
        if (base != version()) {
            throw OpException("VERSION_CONFLICT", "sürüm uyuşmazlığı: beklenen $base, güncel ${version()}")
        }
        val ops = payload.optJSONArray("ops")
            ?: throw OpException("BAD_REQUEST", "ops dizisi eksik")
        // Rapor düzeltmesi: boş paket sürüm tüketmez, log şişirmez.
        if (ops.length() == 0) {
            return JSONObject()
                .put("version_before", version()).put("version_after", version())
                .put("before_hash", hash()).put("after_hash", hash())
                .put("applied", 0).put("version_changed", false)
                .put("project", state())
        }
        val beforeHash = hash()
        val candidate = JSONObject(Canonical.stringOf(project))
        for (i in 0 until ops.length()) {
            val op = ops.optJSONObject(i) ?: throw OpException("BAD_REQUEST", "op $i geçersiz")
            applyOne(candidate, op)
        }
        val errs = Invariants.validate(candidate)
        if (errs.isNotEmpty()) throw OpException("INVARIANT_VIOLATION", errs.joinToString("; "))
        candidate.put("version", version() + 1)
        undoStack.addLast(Canonical.stringOf(project))
        if (undoStack.size > 40) undoStack.removeFirst()
        redoStack.clear()
        project = candidate
        commit(project, payload.optString("source", "ajan"),
            payload.optString("summary_tr", "${ops.length()} işlem"))
        val receipt = JSONObject()
            .put("version_before", version() - 1)
            .put("version_after", version())
            .put("before_hash", beforeHash)
            .put("after_hash", hash())
            .put("applied", ops.length())
            .put("project", state())
        return receipt
    }

    fun undo(): JSONObject {
        if (undoStack.isEmpty()) throw OpException("EMPTY_STACK", "geri alınacak işlem yok")
        redoStack.addLast(Canonical.stringOf(project))
        val next = JSONObject(undoStack.removeLast())
        next.put("version", version() + 1)
        project = next
        commit(project, "insan", "geri al")
        return state()
    }

    fun redo(): JSONObject {
        if (redoStack.isEmpty()) throw OpException("EMPTY_STACK", "ileri alınacak işlem yok")
        undoStack.addLast(Canonical.stringOf(project))
        val next = JSONObject(redoStack.removeLast())
        next.put("version", version() + 1)
        project = next
        commit(project, "insan", "ileri al")
        return state()
    }

    private fun commit(p: JSONObject, source: String, summary: String) {
        val tmp = File(dir, "project.json.tmp")
        val canonical = Canonical.stringOf(p)
        tmp.writeText(canonical)
        if (!tmp.renameTo(projectFile)) throw OpException("IO", "proje kaydedilemedi")
        val entry = JSONObject()
            .put("seq", if (logFile.exists()) logFile.readLines().size else 0)
            .put("version", p.optInt("version"))
            .put("source", source)
            .put("summary_tr", summary)
            .put("state_hash", Canonical.hash(p))
            .put("prev_hash", lastHash)
            .put("ts", System.currentTimeMillis())
        lastHash = Canonical.rawHash(entry.optString("prev_hash", "genesis") + Canonical.stringOf(entry))
        entry.put("hash", lastHash)
        logFile.appendText(Canonical.stringOf(entry) + "\n")
    }

    private fun track(p: JSONObject, id: String): JSONObject {
        val tracks = p.getJSONArray("tracks")
        for (i in 0 until tracks.length()) {
            val t = tracks.getJSONObject(i)
            if (t.optString("id") == id) return t
        }
        throw OpException("NOT_FOUND", "track bulunamadı: $id")
    }

    private fun clip(p: JSONObject, trackId: String, clipId: String): JSONObject {
        val clips = track(p, trackId).getJSONArray("clips")
        for (i in 0 until clips.length()) {
            val c = clips.optJSONObject(i) ?: continue
            if (c.optString("id") == clipId) return c
        }
        throw OpException("NOT_FOUND", "klip bulunamadı: $clipId")
    }

    private fun applyOne(p: JSONObject, op: JSONObject) {
        when (op.optString("type")) {
            "set_settings" -> {
                val s = p.getJSONObject("settings")
                for (k in s.keys()) if (op.has(k)) s.put(k, op.get(k))
            }
            "add_asset" -> {
                val a = op.getJSONObject("asset")
                p.getJSONArray("assets").put(a)
            }
            "add_track" -> {
                val t = op.getJSONObject("track")
                p.getJSONArray("tracks").put(t)
            }
            "add_clip" -> {
                val arr = track(p, op.getString("track_id")).getJSONArray("clips")
                val c = op.getJSONObject("clip")
                if (!c.has("keyframes")) c.put("keyframes", JSONArray())
                if (!c.has("effects")) c.put("effects", JSONArray())
                if (!c.has("transform")) c.put("transform", JSONObject()
                    .put("x", 0).put("y", 0).put("scale_x", 1).put("scale_y", 1).put("rotation", 0))
                if (!c.has("speed")) c.put("speed", JSONObject().put("base", 1.0))
                arr.put(c)
                val sorted = (0 until arr.length()).mapNotNull { arr.optJSONObject(it) }
                    .sortedBy { it.optLong("timeline_start_ms", 0) }
                for (i in arr.length() - 1 downTo 0) arr.remove(i)
                sorted.forEach { arr.put(it) }
            }
            "trim" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val start = op.optLong("timeline_start_ms", c.getLong("timeline_start_ms"))
                val dur = op.optLong("duration_ms", c.getLong("duration_ms"))
                if (dur <= 0) throw OpException("BAD_REQUEST", "süre <= 0")
                c.put("timeline_start_ms", start).put("duration_ms", dur)
                c.put("source_in_ms", c.optLong("source_in_ms", 0))
                c.put("source_out_ms", c.optLong("source_in_ms", 0) + dur)
            }
            "split" -> {
                val arr = track(p, op.getString("track_id")).getJSONArray("clips")
                val idx = (0 until arr.length()).firstOrNull { arr.getJSONObject(it).optString("id") == op.getString("clip_id") }
                    ?: throw OpException("NOT_FOUND", "bölünecek klip yok")
                val c = arr.getJSONObject(idx)
                val at = op.getLong("at_ms")
                val s = c.getLong("timeline_start_ms"); val d = c.getLong("duration_ms")
                if (at <= s || at >= s + d) throw OpException("BAD_REQUEST", "bölme noktası klip dışında")
                val right = JSONObject(Canonical.stringOf(c))
                c.remove("transition_out"); right.remove("transition_in")
                // Kimlik deterministik olmalı: operasyon günlüğü replay edildiğinde (telefon/DO)
                // aynı durum ve aynı hash üretilmelidir. Rastgele UUID bunu bozar.
                val usedIds = HashSet<String>()
                for (t in 0 until p.getJSONArray("tracks").length()) {
                    val cs = p.getJSONArray("tracks").getJSONObject(t).optJSONArray("clips") ?: continue
                    for (j in 0 until cs.length()) usedIds.add(cs.getJSONObject(j).optString("id"))
                }
                val base = c.optString("id") + "_b"
                var newId = base; var n = 2
                while (!usedIds.add(newId)) newId = base + n++
                right.put("id", newId)
                right.put("timeline_start_ms", at)
                right.put("duration_ms", s + d - at)
                right.put("source_in_ms", c.optLong("source_in_ms", 0) + (at - s))
                val leftKeys = JSONArray(); val rightKeys = JSONArray()
                val keys = c.optJSONArray("keyframes") ?: JSONArray()
                for (i in 0 until keys.length()) {
                    val k = keys.optJSONObject(i) ?: continue
                    val t = k.optLong("time_ms", 0)
                    if (t <= at - s) leftKeys.put(JSONObject(Canonical.stringOf(k)))
                    if (t >= at - s) { val shifted = JSONObject(Canonical.stringOf(k)); shifted.put("time_ms", t - (at - s)); rightKeys.put(shifted) }
                }
                c.put("keyframes", leftKeys); right.put("keyframes", rightKeys)
                c.put("duration_ms", at - s)
                c.put("source_out_ms", c.optLong("source_in_ms", 0) + (at - s))
                c.optJSONObject("transition_in")?.let { if (it.optLong("duration_ms", 0) > at - s) it.put("duration_ms", at - s) }
                right.optJSONObject("transition_out")?.let { if (it.optLong("duration_ms", 0) > s + d - at) it.put("duration_ms", s + d - at) }
                arr.put(right)
                val sorted = (0 until arr.length()).map { arr.getJSONObject(it) }.sortedBy { it.optLong("timeline_start_ms", 0) }
                for (i in arr.length() - 1 downTo 0) arr.remove(i)
                sorted.forEach { arr.put(it) }
            }
            "move" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val targetId = op.optString("target_track_id", "")
                if (targetId.isNotEmpty() && targetId != op.getString("track_id")) {
                    // Track'ler arası taşıma: klip nesnesi kaynak diziden hedefe taşınır, hedef sıralanır.
                    val targetTrack = track(p, targetId)
                    val arr = track(p, op.getString("track_id")).getJSONArray("clips")
                    val idx = (0 until arr.length()).firstOrNull { arr.getJSONObject(it).optString("id") == op.getString("clip_id") }
                        ?: throw OpException("NOT_FOUND", "klip yok")
                    c.put("timeline_start_ms", op.getLong("timeline_start_ms"))
                    arr.remove(idx)
                    targetTrack.getJSONArray("clips").put(c)
                    val dest = targetTrack.getJSONArray("clips")
                    val sorted = (0 until dest.length()).mapNotNull { dest.optJSONObject(it) }
                        .sortedBy { it.optLong("timeline_start_ms", 0) }
                    for (i in dest.length() - 1 downTo 0) dest.remove(i)
                    sorted.forEach { dest.put(it) }
                } else {
                    c.put("timeline_start_ms", op.getLong("timeline_start_ms"))
                }
            }
            "delete" -> {
                val arr = track(p, op.getString("track_id")).getJSONArray("clips")
                val idx = (0 until arr.length()).firstOrNull { arr.getJSONObject(it).optString("id") == op.getString("clip_id") }
                    ?: throw OpException("NOT_FOUND", "silinecek klip yok")
                arr.remove(idx)
            }
            "duplicate" -> {
                val arr = track(p, op.getString("track_id")).getJSONArray("clips")
                val idx = (0 until arr.length()).firstOrNull { arr.getJSONObject(it).optString("id") == op.getString("clip_id") }
                    ?: throw OpException("NOT_FOUND", "klip yok")
                val copy = JSONObject(Canonical.stringOf(arr.getJSONObject(idx)))
                copy.put("id", copy.optString("id") + "_copy_" + java.util.UUID.randomUUID().toString().replace("-", "").take(8))
                copy.put("timeline_start_ms", copy.getLong("timeline_start_ms") + copy.getLong("duration_ms"))
                arr.put(copy)
            }
            "set_transform" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val tr = c.optJSONObject("transform") ?: JSONObject().also { c.put("transform", it) }
                // transform alanı yoksa/eksikse kanonik varsayılanlarla tohumla (rapor: "No value for transform")
                val defaults = mapOf("x" to 0.0, "y" to 0.0, "scale_x" to 1.0, "scale_y" to 1.0, "rotation" to 0.0)
                for ((k, v) in defaults) if (!tr.has(k)) tr.put(k, v)
                // İki şema da kabul: düz alanlar veya iç içe transform{} (rapor: tutarsızlık giderildi)
                val src = op.optJSONObject("transform") ?: op
                for (k in defaults.keys) if (src.has(k) && (src.get(k) is Number || src.get(k) is Boolean)) tr.put(k, src.get(k))
            }
            "set_opacity" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val v = when {
                    op.has("value") -> op.getDouble("value")
                    op.has("opacity") -> op.getDouble("opacity")
                    else -> throw OpException("BAD_REQUEST", "set_opacity: value (veya opacity) gerekli")
                }
                c.put("opacity", v.coerceIn(0.0, 1.0))
            }
            "set_blend_mode" -> track(p, op.getString("track_id")).put("blend_mode", op.getString("value"))
            "set_effect" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val arr = c.optJSONArray("effects") ?: JSONArray().also { c.put("effects", it) }
                val eff = JSONObject().put("instance_id", "e_" + java.util.UUID.randomUUID().toString().replace("-", "").take(12))
                    .put("effect_id", op.getString("effect_id"))
                    .put("params", op.optJSONObject("params") ?: JSONObject())
                    .put("scope", op.optString("scope", "clip"))
                arr.put(eff)
            }
            "set_effect_param" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val arr = c.optJSONArray("effects") ?: JSONArray().also { c.put("effects", it) }
                for (i in 0 until arr.length()) {
                    val e = arr.getJSONObject(i)
                    if (e.optString("instance_id") == op.optString("instance_id") ||
                        e.optString("effect_id") == op.optString("effect_id")) {
                        e.getJSONObject("params").put(op.getString("param"), op.get("value"))
                        break
                    }
                }
            }
            "set_transition" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val effect = op.optString("effect_id", "Fade")
                val key = if (op.optString("when", "out") == "in") "transition_in" else "transition_out"
                if (effect == "none") {
                    // Açık temizleme: alanı siler, kayıt bırakmaz.
                    c.remove(key)
                } else {
                    c.put(key, JSONObject().put("effect_id", effect)
                        .put("duration_ms", op.optLong("duration_ms", 500)))
                }
            }
            "set_mask" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                // Rapor bug'ı: op'nin kendi "type"ı değil, mask_type (veya mask.type) okunur.
                val nested = if (op.optJSONObject("mask")?.has("type") == true) op.optJSONObject("mask")!!.optString("type") else ""
                val maskType = op.optString("mask_type", nested).ifEmpty { "none" }
                if (maskType !in setOf("none", "ellipse", "rectangle", "rounded_rect"))
                    throw OpException("INVALID_MASK_TYPE", "izinli mask türleri: none, ellipse, rectangle, rounded_rect")
                c.put("mask", JSONObject()
                    .put("type", maskType)
                    .put("feather", op.optDouble("feather", 0.0))
                    .put("invert", op.optBoolean("invert", false)))
            }
            "set_keyframe", "set_volume_keyframe" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val kfs = c.optJSONArray("keyframes") ?: JSONArray().also { c.put("keyframes", it) }
                val prop = op.optString("property", if (op.optString("type") == "set_volume_keyframe") "volume" else "opacity")
                val time = op.getLong("time_ms")
                val value = op.get("value")
                var replaced = false
                for (i in 0 until kfs.length()) {
                    val k = kfs.getJSONObject(i)
                    if (k.optString("property") == prop && k.optLong("time_ms") == time) {
                        k.put("value", value).put("easing", op.optString("easing", "linear"))
                        replaced = true; break
                    }
                }
                if (!replaced) kfs.put(JSONObject()
                    .put("property", prop).put("time_ms", time).put("value", value)
                    .put("easing", op.optString("easing", "linear")))
            }
            "remove_keyframe" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val kfs = c.optJSONArray("keyframes") ?: JSONArray()
                for (i in kfs.length() - 1 downTo 0) {
                    val k = kfs.getJSONObject(i)
                    if (k.optString("property") == op.getString("property") &&
                        k.optLong("time_ms") == op.getLong("time_ms")) { kfs.remove(i); break }
                }
            }
            "add_text" -> {
                // İki şema da kabul: düz alanlar veya iç içe clip{}; timeline_start_ms verilmezse track sonuna yerleşir.
                val inner = op.optJSONObject("clip") ?: op
                val trackId = inner.optString("track_id", op.optString("track_id", "track_t1")).ifEmpty { "track_t1" }
                val arr = track(p, trackId).getJSONArray("clips")
                val settings = p.optJSONObject("settings")
                val h = settings?.optInt("height", 720) ?: 720
                var start = inner.optLong("timeline_start_ms", op.optLong("timeline_start_ms", -1L))
                if (start < 0) {
                    var end = 0L
                    for (i in 0 until arr.length()) {
                        val c = arr.getJSONObject(i)
                        end = maxOf(end, c.optLong("timeline_start_ms", 0) + c.optLong("duration_ms", 0))
                    }
                    start = end
                }
                arr.put(JSONObject().apply {
                    put("id", "text_" + java.util.UUID.randomUUID().toString().replace("-", "").take(12))
                    put("kind", "text")
                    put("timeline_start_ms", start)
                    put("duration_ms", inner.optLong("duration_ms", op.optLong("duration_ms", 2000)))
                    put("opacity", 1.0)
                    put("text", JSONObject().apply {
                        put("content", inner.optString("content", op.optString("content", "Yeni Yazı")))
                        put("size", inner.optDouble("size", op.optDouble("size", 48.0)))
                        put("color", inner.optString("color", op.optString("color", "#FFFFFF")))
                    })
                    // Güvenli alan: varsayılan y, kare yüksekliğinin %30'u (rapor: alt kenara taşma)
                    put("transform", JSONObject().put("x", 0).put("y", h * 0.3)
                        .put("scale_x", 1.0).put("scale_y", 1.0).put("rotation", 0.0))
                    put("keyframes", JSONArray()); put("effects", JSONArray())
                })
            }
            "set_volume" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                c.put("volume", op.getDouble("value").coerceIn(0.0, 2.0))
            }
            "set_text" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val t = c.optJSONObject("text") ?: JSONObject()
                for (k in listOf("content", "size", "color")) if (op.has(k)) t.put(k, op.get(k))
                c.put("text", t)
            }
            "set_speed" -> {
                val c = clip(p, op.getString("track_id"), op.getString("clip_id"))
                val hasBase = op.has("base")
                val hasRamp = op.has("ramp_keyframes")
                if (!hasBase && !hasRamp) throw OpException("BAD_REQUEST", "set_speed: base veya ramp_keyframes gerekli")
                val dur = c.optLong("duration_ms", 0)
                val speed = c.optJSONObject("speed") ?: JSONObject().put("base", 1.0)
                if (hasBase) {
                    val base = op.getDouble("base")
                    if (base <= 0) throw OpException("BAD_REQUEST", "hız pozitif olmalı")
                    speed.put("base", base)
                }
                if (hasRamp) {
                    val ramp = op.getJSONArray("ramp_keyframes")
                    if (ramp.length() < 1) throw OpException("BAD_REQUEST", "ramp_keyframes boş olamaz")
                    for (i in 0 until ramp.length()) {
                        val k = ramp.optJSONObject(i) ?: throw OpException("BAD_REQUEST", "ramp keyframe geçersiz")
                        val t = k.optLong("time_ms", -1)
                        if (t < 0 || t > dur) throw OpException("BAD_REQUEST", "ramp keyframe klip dışında: $t")
                        if (k.optDouble("value", 0.0) <= 0) throw OpException("BAD_REQUEST", "ramp değeri pozitif olmalı")
                    }
                    speed.put("ramp_keyframes", ramp)
                }
                c.put("speed", speed)
            }
            "add_marker" -> {
                val time = op.getLong("time_ms")
                if (time < 0) throw OpException("BAD_REQUEST", "marker zamanı negatif olamaz")
                val label = op.optString("label", "işaret")
                if (label.length > 80) throw OpException("BAD_REQUEST", "marker etiketi 80 karakteri aşamaz")
                val markers = p.optJSONArray("markers") ?: JSONArray().also { p.put("markers", it) }
                // Deterministik kimlik: replay aynı hash'i üretmelidir (UUID yasak).
                val used = HashSet<String>()
                for (i in 0 until markers.length()) used.add(markers.getJSONObject(i).optString("id"))
                var seq = markers.length()
                var id = "m_$seq"
                while (!used.add(id)) { seq += 1; id = "m_$seq" }
                val marker = JSONObject().put("id", id).put("time_ms", time).put("label", label)
                if (op.has("color")) marker.put("color", op.getString("color"))
                markers.put(marker)
            }
            "remove_marker" -> {
                val id = op.getString("marker_id")
                val markers = p.optJSONArray("markers") ?: JSONArray()
                for (i in markers.length() - 1 downTo 0) {
                    if (markers.getJSONObject(i).optString("id") == id) markers.remove(i)
                }
            }
            "remove_asset" -> {
                val id = op.getString("asset_id")
                val tracks = p.optJSONArray("tracks") ?: JSONArray()
                for (i in 0 until tracks.length()) {
                    val clips = tracks.optJSONObject(i)?.optJSONArray("clips") ?: continue
                    for (j in 0 until clips.length()) {
                        val c = clips.optJSONObject(j) ?: continue
                        if (c.optString("asset_id") == id) throw OpException("ASSET_IN_USE", "asset kullanımda: $id")
                    }
                }
                val assets = p.optJSONArray("assets") ?: JSONArray()
                var removed = false
                for (i in assets.length() - 1 downTo 0) {
                    if (assets.getJSONObject(i).optString("id") == id) { assets.remove(i); removed = true; break }
                }
                if (!removed) throw OpException("NOT_FOUND", "asset yok: $id")
            }
            "apply_project_patch" -> {
                val replacement = op.getJSONObject("project")
                val merged = JSONObject(Canonical.stringOf(replacement))
                merged.put("version", p.getInt("version"))
                if (p.has("id")) merged.put("id", p.getString("id"))
                val oldKeys = ArrayList<String>()
                val it0 = p.keys()
                while (it0.hasNext()) oldKeys.add(it0.next())
                oldKeys.forEach { p.remove(it) }
                val it1 = merged.keys()
                while (it1.hasNext()) { val k = it1.next(); p.put(k, merged.get(k)) }
            }
            else -> throw OpException("UNKNOWN_OP", "bilinmeyen işlem: ${op.optString("type")}")
        }
    }
}
