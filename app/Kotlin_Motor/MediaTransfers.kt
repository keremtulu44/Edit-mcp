package com.clipforge.engine

import org.json.JSONObject
import java.io.File
import java.io.InputStream
import java.io.RandomAccessFile
import java.security.MessageDigest
import java.util.Base64
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap

/** Geçici medya aktarımı yalnızca telefonun uygulama içi klasöründe tutulur. */
class MediaTransfers(private val root: File, private val now: () -> Long = System::currentTimeMillis) {
    data class Upload(val file: File, val name: String, val mime: String, val size: Long, val sha256: String, val addToTimeline: Boolean)
    private data class Transfer(
        val id: String, val direction: String, val file: File, val name: String, val mime: String,
        val size: Long, val expectedHash: String?, val addToTimeline: Boolean, val assetId: String?,
        var position: Long = 0, var lastAccess: Long = 0, var hash: String? = null,
    )

    private val incoming = File(root, "incoming").apply { mkdirs() }
    private val files = File(root, "files").apply { mkdirs() }
    private val active = ConcurrentHashMap<String, Transfer>()

    init {
        incoming.listFiles()?.forEach { if (now() - it.lastModified() > TTL_MS) it.delete() }
    }

    fun startUpload(name: String, mimeType: String?, size: Long, sha256: String?, addToTimeline: Boolean): JSONObject {
        cleanup()
        if (active.size >= MAX_ACTIVE) throw OpException("TRANSFER_LIMIT", "aynı anda en fazla $MAX_ACTIVE aktarım")
        if (size < 1 || size > MAX_BYTES) throw OpException("MEDIA_TOO_LARGE", "dosya 1–$MAX_BYTES bayt olmalı")
        val clean = cleanName(name)
        val mime = mimeType(clean, mimeType)
        val expected = sha256?.lowercase()?.takeIf { it.matches(Regex("^[a-f0-9]{64}$")) }
        if (sha256 != null && expected == null) throw OpException("INVALID_HASH", "SHA-256 64 hexadecimal karakter olmalı")
        val id = newId()
        val file = File(incoming, id)
        file.createNewFile()
        val transfer = Transfer(id, "upload", file, clean, mime, size, expected, addToTimeline, null, lastAccess = now())
        active[id] = transfer
        return metadata(transfer)
    }

    fun writeChunk(id: String, offset: Long, data: String): JSONObject {
        val t = get(id, "upload")
        val bytes = decode(data)
        if (bytes.isEmpty() || bytes.size > CHUNK_BYTES) throw OpException("INVALID_CHUNK", "parça 1–$CHUNK_BYTES bayt olmalı")
        if (offset < 0 || offset > t.size || offset + bytes.size > t.size) throw OpException("TRANSFER_OFFSET", "parça dosya sınırının dışında")
        if (offset > t.position) throw OpException("TRANSFER_OFFSET", "beklenen offset: ${t.position}")
        RandomAccessFile(t.file, "rw").use { file ->
            file.seek(offset)
            if (offset < t.position) {
                val available = minOf(bytes.size.toLong(), t.position - offset).toInt()
                val previous = ByteArray(available)
                file.readFully(previous)
                if (!previous.contentEquals(bytes.copyOf(available))) throw OpException("TRANSFER_OFFSET", "aynı offset için farklı veri")
                if (available == bytes.size) return@use
                if (offset + available != t.position) throw OpException("TRANSFER_OFFSET", "çakışan parça")
                file.seek(t.position); file.write(bytes, available, bytes.size - available); t.position += bytes.size - available
            } else {
                file.write(bytes); t.position += bytes.size
            }
        }
        t.lastAccess = now()
        return JSONObject().put("transfer_id", id).put("offset", offset).put("bytes", bytes.size)
            .put("next_offset", t.position).put("done", t.position == t.size)
    }

    fun finishUpload(id: String): Upload {
        val t = get(id, "upload")
        if (t.position != t.size || t.file.length() != t.size) throw OpException("TRANSFER_INCOMPLETE", "beklenen ${t.size}, alınan ${t.position} bayt")
        val digest = digest(t.file)
        if (t.expectedHash != null && !digest.equals(t.expectedHash, true)) {
            cancel(id); throw OpException("HASH_MISMATCH", "medya SHA-256 doğrulanamadı")
        }
        val destination = File(files, "$id.${extension(t.mime)}")
        if (!t.file.renameTo(destination)) { cancel(id); throw OpException("IO", "medya proje alanına taşınamadı") }
        active.remove(id)
        return Upload(destination, t.name, t.mime, t.size, digest, t.addToTimeline)
    }

    fun startDownload(assetId: String, name: String, mime: String?, source: () -> InputStream): JSONObject {
        cleanup()
        if (active.size >= MAX_ACTIVE) throw OpException("TRANSFER_LIMIT", "aynı anda en fazla $MAX_ACTIVE aktarım")
        val id = newId()
        val file = File(incoming, id)
        val digest = MessageDigest.getInstance("SHA-256")
        var size = 0L
        try {
            source().use { input ->
                file.outputStream().use { output ->
                    val buffer = ByteArray(256 * 1024)
                    while (true) {
                        val count = input.read(buffer); if (count < 0) break
                        if (count == 0) continue
                        size += count
                        if (size > MAX_BYTES) throw OpException("MEDIA_TOO_LARGE", "ham medya sınırı $MAX_BYTES bayt")
                        digest.update(buffer, 0, count); output.write(buffer, 0, count)
                    }
                }
            }
            if (size == 0L) throw OpException("MEDIA_EMPTY", "dosya boş")
        } catch (e: Exception) { file.delete(); throw e }
        val hash = digest.digest().joinToString("") { "%02x".format(it) }
        val transfer = Transfer(id, "download", file, cleanName(name), mime ?: "application/octet-stream", size, null, false, assetId, size, now(), hash)
        active[id] = transfer
        return metadata(transfer)
    }

    fun readChunk(id: String, offset: Long, length: Int): JSONObject {
        val t = get(id, "download")
        if (length < 1 || length > CHUNK_BYTES) throw OpException("INVALID_CHUNK", "parça 1–$CHUNK_BYTES bayt olmalı")
        if (offset < 0 || offset > t.size) throw OpException("TRANSFER_OFFSET", "offset dosya sınırının dışında")
        val count = minOf(length.toLong(), t.size - offset).toInt()
        val data = ByteArray(count)
        if (count > 0) RandomAccessFile(t.file, "r").use { file -> file.seek(offset); file.readFully(data) }
        t.lastAccess = now()
        return JSONObject().put("transfer_id", id).put("offset", offset).put("bytes", count)
            .put("data_base64", Base64.getEncoder().encodeToString(data)).put("next_offset", offset + count)
            .put("done", offset + count >= t.size).put("sha256", t.hash ?: "")
    }

    fun cancel(id: String): JSONObject {
        val t = active.remove(id) ?: return JSONObject().put("cancelled", false)
        t.file.delete(); return JSONObject().put("cancelled", true)
    }

    fun cleanup() {
        val expired = active.values.filter { now() - it.lastAccess > TTL_MS }
        expired.forEach { active.remove(it.id); it.file.delete() }
    }

    private fun get(id: String, direction: String): Transfer {
        cleanup()
        val t = active[id] ?: throw OpException("TRANSFER_NOT_FOUND", "transfer bulunamadı veya süresi doldu")
        if (t.direction != direction) throw OpException("TRANSFER_DIRECTION", "transfer yönü uyuşmuyor")
        t.lastAccess = now(); return t
    }

    private fun metadata(t: Transfer): JSONObject = JSONObject().put("transfer_id", t.id)
        .put("direction", t.direction).put("name", t.name).put("mime_type", t.mime)
        .put("size_bytes", t.size).put("chunk_size", CHUNK_BYTES).put("max_bytes", MAX_BYTES)
        .put("expires_at", t.lastAccess + TTL_MS).put("next_offset", if (t.direction == "upload") t.position else 0)
        .put("asset_id", t.assetId ?: JSONObject.NULL).put("sha256", t.hash ?: JSONObject.NULL)

    private fun digest(file: File): String {
        val digest = MessageDigest.getInstance("SHA-256")
        file.inputStream().use { input -> val buffer = ByteArray(256 * 1024); while (true) { val n = input.read(buffer); if (n < 0) break; digest.update(buffer, 0, n) } }
        return digest.digest().joinToString("") { "%02x".format(it) }
    }

    private fun decode(value: String): ByteArray {
        if (value.length % 4 != 0 || !value.matches(Regex("^[A-Za-z0-9+/]*={0,2}$"))) throw OpException("INVALID_CHUNK", "geçersiz base64")
        val bytes = try { Base64.getDecoder().decode(value) } catch (_: Exception) { throw OpException("INVALID_CHUNK", "geçersiz base64") }
        if (Base64.getEncoder().encodeToString(bytes) != value) throw OpException("INVALID_CHUNK", "geçersiz base64")
        return bytes
    }

    private fun cleanName(value: String): String {
        val base = value.replace('\\', '/').substringAfterLast('/').replace(Regex("[\\x00-\\x1F\\x7F]"), "").trim().trimStart('.')
        if (base.isEmpty()) throw OpException("INVALID_MEDIA", "dosya adı boş")
        return base.take(255)
    }

    private fun mimeType(name: String, provided: String?): String {
        val ext = name.substringAfterLast('.', "").lowercase()
        val inferred = MIME_BY_EXT[ext]
        val supplied = provided?.lowercase()?.substringBefore(';')?.trim()?.takeIf { it.isNotEmpty() }
        if (supplied == "image/jpg") return "image/jpeg"
        if (supplied == "application/octet-stream" || supplied == null) return inferred ?: throw OpException("UNSUPPORTED_MEDIA", "yalnızca görsel, video veya ses")
        if (supplied !in EXT_BY_MIME) throw OpException("UNSUPPORTED_MEDIA", "yalnızca görsel, video veya ses")
        return supplied
    }

    private fun extension(mime: String): String = EXT_BY_MIME[mime] ?: "bin"
    private fun newId(): String = "xfer_" + UUID.randomUUID().toString().replace("-", "")

    companion object {
        const val CHUNK_BYTES = 65536
        const val MAX_BYTES = 104857600L
        private const val TTL_MS = 15 * 60 * 1000L
        private const val MAX_ACTIVE = 4
        private val EXT_BY_MIME = mapOf("image/jpeg" to "jpg", "image/png" to "png", "image/webp" to "webp", "image/gif" to "gif", "image/bmp" to "bmp", "video/mp4" to "mp4", "video/quicktime" to "mov", "video/webm" to "webm", "video/x-matroska" to "mkv", "video/3gpp" to "3gp", "video/x-m4v" to "m4v", "audio/mpeg" to "mp3", "audio/mp4" to "m4a", "audio/aac" to "aac", "audio/wav" to "wav", "audio/x-wav" to "wav", "audio/ogg" to "ogg", "audio/flac" to "flac")
        private val MIME_BY_EXT = mapOf("jpg" to "image/jpeg", "jpeg" to "image/jpeg", "png" to "image/png", "webp" to "image/webp", "gif" to "image/gif", "bmp" to "image/bmp", "mp4" to "video/mp4", "mov" to "video/quicktime", "webm" to "video/webm", "mkv" to "video/x-matroska", "3gp" to "video/3gpp", "m4v" to "video/x-m4v", "mp3" to "audio/mpeg", "m4a" to "audio/mp4", "aac" to "audio/aac", "wav" to "audio/wav", "ogg" to "audio/ogg", "flac" to "audio/flac")
    }
}
