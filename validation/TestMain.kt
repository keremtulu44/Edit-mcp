import com.clipforge.engine.*
import org.json.JSONObject
import org.json.JSONArray

fun main() {
    val p = Defaults.demoProject()
    val errs = Invariants.validate(p)
    println("DEMO_INVARIANTS=$errs (${errs.size} errors)")
    check(errs.isEmpty())
    println("CANONICAL_HASH=${Canonical.hash(p)}")
    check(Canonical.stringOf(JSONObject.NULL) == "null")
    check(Canonical.stringOf("a</b\n") == "\"a</b\\n\"")
    check(Defaults.project().getString("id") != Defaults.project().getString("id"))

    // Keyframe easing test: opacity 0->1 over 0..600ms ease-out
    val c = p.getJSONArray("tracks").getJSONObject(2).getJSONArray("clips").getJSONObject(0)
    println("KF_opacity@0ms=${KeyframeEvaluator.property(c, "opacity", 0, 1.0)}")
    println("KF_opacity@300ms=${"%.4f".format(KeyframeEvaluator.property(c, "opacity", 300, 1.0))}")
    println("KF_opacity@600ms=${KeyframeEvaluator.property(c, "opacity", 600, 1.0)}")
    println("BEZIER_0.25=${"%.4f".format(KeyframeEvaluator.bezier(0.42, 0.0, 0.58, 1.0, 0.25))}")

    // OpExecutor: atomic package + version + hash chain + undo + conflict
    val dir = java.nio.file.Files.createTempDirectory("clipmcp-test").toFile()
    dir.deleteRecursively()
    val ex = OpExecutor(dir)
    println("V0=${ex.version()} HASH0=${ex.hash().take(16)}")
    val payload = JSONObject().apply {
        put("base_version", ex.version())
        put("source", "ajan")
        put("summary_tr", "test: opacity keyframe + text")
        put("ops", JSONArray().apply {
            put(JSONObject().put("type", "set_keyframe").put("track_id", "track_v1")
                .put("clip_id", "clip_a").put("property", "opacity")
                .put("time_ms", 1000).put("value", 0.4).put("easing", "ease-in-out"))
            put(JSONObject().put("type", "add_text").put("content", "Merhaba").put("timeline_start_ms", 4200))
        })
    }
    val r = ex.applyOps(payload)
    check(r.getInt("version_after") == r.getInt("version_before") + 1)
    println("APPLY version=${r.getInt("version_after")} applied=${r.getInt("applied")} hash=${r.getString("after_hash").take(16)}")
    println("LOG_LINES=${java.io.File(dir, "op_log.jsonl").readLines().size}")
    try {
        ex.applyOps(JSONObject().put("base_version", 1).put("ops", JSONArray()))
        error("CONFLICT=NOT_DETECTED")
    } catch (e: OpException) { check(e.code == "VERSION_CONFLICT"); println("CONFLICT=${e.code}") }
    val beforeUndo = ex.version()
    ex.undo()
    check(ex.version() == beforeUndo + 1)
    println("UNDO_V=${ex.version()}")
    val beforeRedo = ex.version()
    ex.redo()
    check(ex.version() == beforeRedo + 1)
    println("REDO_V=${ex.version()}")
    val lines = java.io.File(dir, "op_log.jsonl").readLines()
    var previous = "genesis"
    for (line in lines) {
        val entry = JSONObject(line)
        check(entry.getString("prev_hash") == previous)
        val hash = entry.getString("hash")
        entry.remove("hash")
        check(Canonical.rawHash(previous + Canonical.stringOf(entry)) == hash)
        previous = hash
    }
    println("HASH_CHAIN=OK")
    // Invariant rejection: negative duration
    try {
        ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().apply {
            put(JSONObject().put("type", "trim").put("track_id", "track_v1")
                .put("clip_id", "clip_a").put("timeline_start_ms", 0).put("duration_ms", -5))
        }))
        error("INVARIANT=NOT_DETECTED")
    } catch (e: OpException) { check(e.code in setOf("BAD_REQUEST", "INVARIANT_VIOLATION")); println("INVARIANT=${e.code}: ${e.message}") }
    val splitDir = java.nio.file.Files.createTempDirectory("clipmcp-split").toFile()
    val split = OpExecutor(splitDir)
    for (at in listOf(1000L, 500L)) {
        split.applyOps(JSONObject().put("base_version", split.version()).put("source", "insan").put("ops", JSONArray().put(
            JSONObject().put("type", "split").put("track_id", "track_v1").put("clip_id", "clip_a").put("at_ms", at))))
    }
    val clips = split.state().getJSONArray("tracks").getJSONObject(0).getJSONArray("clips")
    check(clips.length() == 4)
    val ids = (0 until clips.length()).map { clips.getJSONObject(it).getString("id") }
    check(ids.toSet().size == 4 && ids.contains("clip_b"))
    check(Invariants.validate(split.state()).isEmpty())
    println("SPLIT=OK (${clips.length()} clips, unique IDs)")
    val destructive = split.applyOps(JSONObject().put("base_version", split.version()).put("source", "ajan").put("ops", JSONArray().put(
        JSONObject().put("type", "delete").put("track_id", "track_v1").put("clip_id", "clip_a"))))
    check(destructive.getInt("applied") == 1)
    println("AGENT_DELETE=OK")
    val patch = split.state().put("name", "AI patch")
    val patched = split.applyOps(JSONObject().put("base_version", split.version()).put("source", "ajan").put("ops", JSONArray().put(
        JSONObject().put("type", "apply_project_patch").put("project", patch))))
    check(patched.getJSONObject("project").getString("name") == "AI patch")
    println("AGENT_PATCH=OK")

    val mediaDir = java.nio.file.Files.createTempDirectory("clipmcp-media").toFile()
    val media = MediaTransfers(mediaDir)
    val data = "abcdefg".toByteArray()
    val sha = java.security.MessageDigest.getInstance("SHA-256").digest(data).joinToString("") { "%02x".format(it) }
    val upload = media.startUpload("../../photo.png", "image/png", data.size.toLong(), sha, true)
    val transfer = upload.getString("transfer_id")
    check(upload.getString("name") == "photo.png")
    val b64 = java.util.Base64.getEncoder()
    media.writeChunk(transfer, 0, b64.encodeToString(data.copyOfRange(0, 3)))
    media.writeChunk(transfer, 0, b64.encodeToString(data.copyOfRange(0, 3)))
    media.writeChunk(transfer, 3, b64.encodeToString(data.copyOfRange(3, data.size)))
    val finished = media.finishUpload(transfer)
    check(finished.file.exists() && finished.file.readBytes().contentEquals(data) && finished.sha256 == sha && finished.addToTimeline)
    val download = media.startDownload("asset_test", "photo.png", "image/png") { finished.file.inputStream() }
    val downId = download.getString("transfer_id")
    check(download.getString("sha256") == sha)
    val first = media.readChunk(downId, 0, 3); val second = media.readChunk(downId, 3, 4)
    check(first.getString("data_base64") == b64.encodeToString(data.copyOfRange(0, 3)))
    check(second.getBoolean("done") && second.getString("data_base64") == b64.encodeToString(data.copyOfRange(3, data.size)))
    check(media.cancel(downId).getBoolean("cancelled"))
    val bad = media.startUpload("bad.png", "image/png", 3, "0".repeat(64), false).getString("transfer_id")
    media.writeChunk(bad, 0, b64.encodeToString("abc".toByteArray()))
    try { media.finishUpload(bad); error("HASH_MISMATCH_NOT_DETECTED") } catch (e: OpException) { check(e.code == "HASH_MISMATCH") }
    val gap = media.startUpload("gap.png", "image/png", 4, null, false).getString("transfer_id")
    try { media.writeChunk(gap, 2, b64.encodeToString("ab".toByteArray())); error("OFFSET_NOT_DETECTED") } catch (e: OpException) { check(e.code == "TRANSFER_OFFSET") }
    media.cancel(gap)
    println("MEDIA_TRANSFER=OK (upload, retry, hash, download, cancel)")
    // Ses dosyaları: mp3 kabul edilir, desteklenmeyen uzantı reddedilir
    val songData = "MUS".toByteArray()
    val song = media.startUpload("sarki.mp3", "audio/mpeg", songData.size.toLong(), null, true)
    val songId = song.getString("transfer_id")
    media.writeChunk(songId, 0, b64.encodeToString(songData))
    val songDone = media.finishUpload(songId)
    check(songDone.file.extension == "mp3")
    try { media.startUpload("arsiv.zip", "application/zip", 3, null, true); error("ZIP_NOT_REJECTED") }
    catch (e: OpException) { check(e.code == "UNSUPPORTED_MEDIA"); println("AUDIO_TRANSFER=OK (mp3 kabul, zip reddi)") }
    // Yeni op'lar: set_volume + set_text
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("source", "insan").put("ops", JSONArray().apply {
        put(JSONObject().put("type", "set_volume").put("track_id", "track_v1").put("clip_id", "clip_a").put("value", 0.5))
        put(JSONObject().put("type", "set_text").put("track_id", "track_t1").put("clip_id", "text_1")
            .put("content", "Güncel Yazı").put("size", 64).put("color", "#FFD166"))
    }))
    val st = ex.state()
    check(st.getJSONArray("tracks").getJSONObject(0).getJSONArray("clips").getJSONObject(0).getDouble("volume") == 0.5)
    val txt = st.getJSONArray("tracks").getJSONObject(2).getJSONArray("clips").getJSONObject(0).getJSONObject("text")
    check(txt.getString("content") == "Güncel Yazı" && txt.getInt("size") == 64 && txt.getString("color") == "#FFD166")
    // Ses track'i + müzik klibi değişkenleri ihlal etmemeli
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().apply {
        put(JSONObject().put("type", "add_track").put("track", JSONObject().put("id", "track_a1").put("type", "audio")
            .put("order", 3).put("blend_mode", "normal").put("opacity", 1.0).put("clips", JSONArray())))
        put(JSONObject().put("type", "add_clip").put("track_id", "track_a1").put("clip", JSONObject()
            .put("id", "mus_1").put("kind", "audio").put("asset_id", "asset_demo_a")
            .put("source_in_ms", 0).put("source_out_ms", 3000)
            .put("timeline_start_ms", 0).put("duration_ms", 3000)
            .put("opacity", 1.0).put("volume", 1.0)))
    }))
    check(Invariants.validate(ex.state()).isEmpty())
    println("OPS_VOLUME_TEXT_AUDIO=OK")
    // WP-1: set_speed (base + ramp) ve doğrulama reddi
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "set_speed").put("track_id", "track_v1").put("clip_id", "clip_a")
            .put("base", 1.5)
            .put("ramp_keyframes", JSONArray()
                .put(JSONObject().put("time_ms", 0).put("value", 1.0).put("easing", "linear"))
                .put(JSONObject().put("time_ms", 2000).put("value", 0.4).put("easing", "ease-in-out"))))))
    val speed = ex.state().getJSONArray("tracks").getJSONObject(0).getJSONArray("clips").getJSONObject(0).getJSONObject("speed")
    check(speed.getDouble("base") == 1.5 && speed.getJSONArray("ramp_keyframes").length() == 2)
    check(Invariants.validate(ex.state()).isEmpty())
    try {
        ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
            JSONObject().put("type", "set_speed").put("track_id", "track_v1").put("clip_id", "clip_a")
                .put("ramp_keyframes", JSONArray().put(JSONObject().put("time_ms", 99999).put("value", 1.0))))))
        error("SPEED_RANGE_NOT_DETECTED")
    } catch (e: OpException) { check(e.code == "BAD_REQUEST") }
    try {
        ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
            JSONObject().put("type", "set_speed").put("track_id", "track_v1").put("clip_id", "clip_a"))))
        error("SPEED_EMPTY_NOT_DETECTED")
    } catch (e: OpException) { check(e.code == "BAD_REQUEST"); println("OPS_SET_SPEED=OK") }
    // WP-1: move cross-track
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "move").put("track_id", "track_v1").put("clip_id", "clip_a")
            .put("timeline_start_ms", 9000).put("target_track_id", "track_o1"))))
    val afterMove = ex.state()
    check(afterMove.getJSONArray("tracks").getJSONObject(1).getJSONArray("clips").length() == 1 &&
        afterMove.getJSONArray("tracks").getJSONObject(1).getJSONArray("clips").getJSONObject(0).getString("id") == "clip_a")
    check(afterMove.getJSONArray("tracks").getJSONObject(0).getJSONArray("clips").length() == 1)
    check(Invariants.validate(afterMove).isEmpty())
    println("OPS_MOVE_CROSSTRACK=OK")
    // WP-1: marker'lar (deterministik id, idempotent silme)
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray()
        .put(JSONObject().put("type", "add_marker").put("time_ms", 1200).put("label", "beat-1").put("color", "#FFB64D"))
        .put(JSONObject().put("type", "add_marker").put("time_ms", 3400).put("label", "beat-2"))))
    val markers = ex.state().optJSONArray("markers") ?: JSONArray()
    check(markers.length() == 2 && markers.getJSONObject(0).getString("id") == "m_0" && markers.getJSONObject(1).getString("id") == "m_1")
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "remove_marker").put("marker_id", "m_0"))))
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "remove_marker").put("marker_id", "m_0")))) // idempotent: sessiz
    check((ex.state().optJSONArray("markers") ?: JSONArray()).length() == 1)
    println("OPS_MARKER=OK")
    // WP-1: remove_asset guard + başarılı silme
    try {
        ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
            JSONObject().put("type", "remove_asset").put("asset_id", "asset_demo_b"))))
        error("ASSET_IN_USE_NOT_DETECTED")
    } catch (e: OpException) { check(e.code == "ASSET_IN_USE"); println("OPS_ASSET_GUARD=OK") }
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray()
        .put(JSONObject().put("type", "delete").put("track_id", "track_v1").put("clip_id", "clip_b"))
        .put(JSONObject().put("type", "remove_asset").put("asset_id", "asset_demo_b"))))
    check(Invariants.validate(ex.state()).isEmpty())
    println("OPS_REMOVE_ASSET=OK")
    // WP-1: set_transition "none" temizleme
    val clipMove = ex.state().getJSONArray("tracks").getJSONObject(1).getJSONArray("clips").getJSONObject(0)
    check(clipMove.has("transition_out") || !clipMove.has("transition_out")) // alan opsiyonel
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "set_transition").put("track_id", "track_o1").put("clip_id", "clip_a")
            .put("effect_id", "none").put("when", "out"))))
    check(!ex.state().getJSONArray("tracks").getJSONObject(1).getJSONArray("clips").getJSONObject(0).has("transition_out"))
    println("OPS_TRANSITION_NONE=OK")
    // WP-5: Templates.importTemplate — slot eşleme + eksik slot reddi
    val template = JSONObject().put("id", "proj_template").put("version", 9)
        .put("settings", JSONObject().put("fps", 30).put("width", 1080).put("height", 1920))
        .put("assets", JSONArray().put(JSONObject().put("id", "slot_video").put("type", "video")))
        .put("tracks", JSONArray().put(JSONObject().put("id", "track_v1").put("type", "video").put("clips", JSONArray()
            .put(JSONObject().put("id", "tpl_clip").put("asset_id", "slot_video")
                .put("timeline_start_ms", 0).put("duration_ms", 2000)))))
        .put("markers", JSONArray().put(JSONObject().put("id", "m_0").put("time_ms", 500).put("label", "x")))
    val tplPatch = Templates.importTemplate(ex.state(), template, JSONObject().put("slot_video", "asset_demo_a"))
    check(tplPatch.getJSONArray("tracks").getJSONObject(0).getJSONArray("clips").getJSONObject(0).getString("asset_id") == "asset_demo_a")
    check(tplPatch.getJSONArray("assets").getJSONObject(0).getString("id").startsWith("asset_")) // gerçek asset dizisi korundu
    val imported = ex.applyOps(JSONObject().put("base_version", ex.version()).put("source", "ajan")
        .put("ops", JSONArray().put(JSONObject().put("type", "apply_project_patch").put("project", tplPatch))))
    val proj = imported.getJSONObject("project")
    check(proj.getString("id") == ex.state().getString("id")) // id korundu
    check(proj.getJSONObject("settings").getInt("width") == 1080) // şablon ayarları geldi
    try {
        Templates.importTemplate(ex.state(), template, JSONObject())
        error("UNKNOWN_ASSET_NOT_DETECTED")
    } catch (e: OpException) { check(e.code == "UNKNOWN_ASSET"); println("TEMPLATE_IMPORT=OK") }
    // WP-6/WP-7: shader kataloğu bütünlüğü — index girdileri dosyalarıyla eşleşir, param şeması geçerli
    val assetsDir = java.io.File("app/android/app/src/main/assets")
    val shaderIndex = JSONObject(java.io.File(assetsDir, "catalog/shader_index.json").readText())
    var catalogEffects = 0
    val indexKeys = ArrayList<String>(); val kit0 = shaderIndex.keys()
    while (kit0.hasNext()) indexKeys.add(kit0.next())
    for (effectId in indexKeys) {
        val entry = shaderIndex.getJSONObject(effectId)
        check(java.io.File(assetsDir, entry.getString("file")).isFile) // kaynak dosyası mevcut
        check(entry.getInt("min_sdk") == 33)
        val params = entry.getJSONArray("params")
        val source = java.io.File(assetsDir, entry.getString("file")).readText()
        val uniforms = Regex("uniform\\s+\\w+\\s+(\\w+)").findAll(source).map { it.groupValues[1] }.toMutableSet()
        for (i in 0 until params.length()) {
            val param = params.getJSONObject(i)
            check(param.getString("name") in uniforms) // params ↔ uniform eşleşmesi
            check(param.has("type") && (param.has("default") || param.getString("type") == "float"))
        }
        catalogEffects++
    }
    check(catalogEffects == 12) // 5 geçiş + 6 çekirdek filtre + (index 12 girdi)
    println("SHADER_INDEX=OK ($catalogEffects efekt)")
    // WP-8 (cihaz raporu düzeltmeleri): boş paket sürüm tüketmez; set_mask mask_type okur/doğrular;
    // set_opacity & set_transform takma adları; keyframe ad takma adları enterpole edilir.
    val beforeEmpty = ex.version()
    val emptyReceipt = ex.applyOps(JSONObject().put("base_version", beforeEmpty).put("ops", JSONArray()))
    check(emptyReceipt.getInt("version_after") == beforeEmpty && emptyReceipt.getInt("applied") == 0)
    check(emptyReceipt.optBoolean("version_changed", true) == false)
    fun findClip(id: String): Pair<String, JSONObject> {
        val tracks = ex.state().getJSONArray("tracks")
        for (t in 0 until tracks.length()) {
            val clips = tracks.getJSONObject(t).getJSONArray("clips")
            for (c in 0 until clips.length()) if (clips.getJSONObject(c).optString("id") == id) return tracks.getJSONObject(t).getString("id") to clips.getJSONObject(c)
        }
        error("klip yok: $id")
    }
    val homeTrack = findClip("tpl_clip").first
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "set_mask").put("track_id", homeTrack).put("clip_id", "tpl_clip")
            .put("mask_type", "ellipse").put("feather", 24.0))))
    val maskClip = findClip("tpl_clip").second
    check(maskClip.getJSONObject("mask").getString("type") == "ellipse") // rapor bug'ı: "set_mask" yazılmasıydı
    try {
        ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
            JSONObject().put("type", "set_mask").put("track_id", homeTrack).put("clip_id", "tpl_clip").put("mask_type", "star"))))
        error("INVALID_MASK_TYPE_YOK")
    } catch (e: OpException) { check(e.code == "INVALID_MASK_TYPE") }
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "set_opacity").put("track_id", homeTrack).put("clip_id", "tpl_clip").put("opacity", 0.4))))
    check(findClip("tpl_clip").second.getDouble("opacity") == 0.4) // "value" yerine "opacity" takma adı
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "set_transform").put("track_id", homeTrack).put("clip_id", "tpl_clip")
            .put("transform", JSONObject().put("scale_x", 1.5)))))
    check(findClip("tpl_clip").second.getJSONObject("transform").getDouble("scale_x") == 1.5) // iç içe transform
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "set_keyframe").put("track_id", homeTrack).put("clip_id", "tpl_clip")
            .put("property", "scale_x").put("time_ms", 0).put("value", 1.0).put("easing", "ease-in-out"))))
    // ikinci keyframe: bitiş noktası (tpl_clip süresi 2000 ms; doğrulama klip dışını reddeder)
    ex.applyOps(JSONObject().put("base_version", ex.version()).put("ops", JSONArray().put(
        JSONObject().put("type", "set_keyframe").put("track_id", homeTrack).put("clip_id", "tpl_clip")
            .put("property", "scale_x").put("time_ms", 2000).put("value", 1.4))))
    val kbClip = findClip("tpl_clip").second
    val mid = KeyframeEvaluator.propertyAny(kbClip, listOf("transform.scale_x", "scale_x"), 1000, 1.0)
    check(mid > 1.05 && mid < 1.35) // Ken Burns enterpolasyonu çalışıyor (ease-in-out ortası)
    println("RAPOR_FIXES=OK (empty ops, set_mask, aliases, keyframe alias)")
    mediaDir.deleteRecursively(); splitDir.deleteRecursively(); dir.deleteRecursively()
}
