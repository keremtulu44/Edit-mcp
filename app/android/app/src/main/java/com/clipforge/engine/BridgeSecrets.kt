package com.clipforge.engine

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import java.security.KeyStore
import java.security.SecureRandom
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/** Telefon sırrı Android Keystore anahtarıyla AES-GCM şifrelenir; asla loglanmaz. */
class BridgeSecrets(context: Context) {
    private val prefs = context.getSharedPreferences("clipmcp_bridge", Context.MODE_PRIVATE)

    fun secret(projectId: String): String {
        val key = key()
        prefs.getString("secret:$projectId", null)?.let { encoded ->
            val bytes = Base64.decode(encoded, Base64.NO_WRAP)
            if (bytes.size > 12) return String(decrypt(key, bytes.copyOfRange(12, bytes.size), bytes.copyOfRange(0, 12)), Charsets.UTF_8)
        }
        val random = ByteArray(32).also { SecureRandom().nextBytes(it) }
        val value = random.joinToString("") { "%02x".format(it) }
        val iv = ByteArray(12).also { SecureRandom().nextBytes(it) }
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, key, GCMParameterSpec(128, iv))
        val encrypted = iv + cipher.doFinal(value.toByteArray(Charsets.UTF_8))
        prefs.edit().putString("secret:$projectId", Base64.encodeToString(encrypted, Base64.NO_WRAP)).apply()
        return value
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
