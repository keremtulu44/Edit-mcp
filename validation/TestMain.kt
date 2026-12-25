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
    splitDir.deleteRecursively()
    dir.deleteRecursively()
}
