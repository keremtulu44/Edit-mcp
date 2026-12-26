package com.clipforge.engine

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import org.json.JSONObject
import java.security.KeyStore
import java.security.SecureRandom
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/** Kullanıcının seçtiği ortak token Android Keystore ile AES-GCM şifrelenir. */
class BridgeSecrets(context: Context) {
    private val prefs = context.getSharedPreferences("clipmcp_bridge", Context.MODE_PRIVATE)

    fun config(): JSONObject {
        val url = prefs.getString("bridge_url", "") ?: ""
        val encoded = prefs.getString("shared_token", null)
        val token = if (encoded.isNullOrEmpty()) "" else {
            val bytes = Base64.decode(encoded, Base64.NO_WRAP)
            if (bytes.size <= 12) "" else String(decrypt(key(), bytes.copyOfRange(12, bytes.size), bytes.copyOfRange(0, 12)), Charsets.UTF_8)
        }
        return JSONObject().put("url", url).put("token", token)
    }

    fun save(url: String, token: String): JSONObject {
        if (token.isEmpty() || token.length > 256 || token.any { it.isWhitespace() || it.code < 32 || it.code == 127 })
            throw OpException("INVALID_TOKEN", "token boşluk veya kontrol karakteri içeremez")
        val iv = ByteArray(12).also { SecureRandom().nextBytes(it) }
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, key(), GCMParameterSpec(128, iv))
        val encrypted = iv + cipher.doFinal(token.toByteArray(Charsets.UTF_8))
        val editor = prefs.edit().putString("bridge_url", url).putString("shared_token", Base64.encodeToString(encrypted, Base64.NO_WRAP))
        prefs.all.keys.filter { it.startsWith("secret:") }.forEach { editor.remove(it) }
        editor.apply()
        return JSONObject().put("saved", true)
    }

    fun clear(): JSONObject {
        prefs.edit().clear().apply()
        return JSONObject().put("cleared", true)
    }

    private fun decrypt(key: SecretKey, data: ByteArray, iv: ByteArray): ByteArray {
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.DECRYPT_MODE, key, GCMParameterSpec(128, iv))
        return cipher.doFinal(data)
    }

    private fun key(): SecretKey {
        val store = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        (store.getKey(ALIAS, null) as? SecretKey)?.let { return it }
        val generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
        generator.init(KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
            .setRandomizedEncryptionRequired(true).build())
        return generator.generateKey()
    }

    companion object { private const val ALIAS = "clipmcp_bridge_v1" }
}
