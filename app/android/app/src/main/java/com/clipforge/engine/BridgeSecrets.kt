package com.clipforge.engine

import android.content.Context
import org.json.JSONObject

/**
 * Köprü yapılandırması: Worker URL + ortak token.
 * v6'ya kadar token AndroidKeyStore AES-GCM ile şifreleniyordu; KeyStore'un
 * "caller provided IV not permitted" kuralı kaydetmeyi her cihazda bozuyordu.
 * Token zaten AI isteklerinde Bearer başlığı olarak düz iletilir — yerel
 * SharedPreferences'ta da düz saklanır (kullanıcı kararı, 2026-12-27).
 */
class BridgeSecrets(context: Context) {
    private val prefs = context.getSharedPreferences("clipmcp_bridge", Context.MODE_PRIVATE)

    fun config(): JSONObject = JSONObject()
        .put("url", prefs.getString("bridge_url", "") ?: "")
        .put("token", prefs.getString("shared_token", "") ?: "")

    fun save(url: String, token: String): JSONObject {
        if (token.isEmpty() || token.length > 256 || token.any { it.isWhitespace() || it.code < 32 || it.code == 127 })
            throw OpException("INVALID_TOKEN", "token boşluk veya kontrol karakteri içeremez")
        prefs.edit().putString("bridge_url", url).putString("shared_token", token).apply()
        return JSONObject().put("saved", true)
    }

    fun clear(): JSONObject {
        prefs.edit().clear().apply()
        return JSONObject().put("cleared", true)
    }
}
