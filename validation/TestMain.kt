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
    mediaDir.deleteRecursively(); splitDir.deleteRecursively(); dir.deleteRecursively()
}
