# Köprüyü ajanla canlı doğrulama — tek seferlik prompt

Bu metni **yeni bir Arena ajanı sekmesinin ilk mesajı** olarak yapıştır. Ajanın işi: köprüyü telefonla uçtan uca doğrulamak, güvenlik açığı taraması yapmak ve özelliği bir kez deneçöz.

## Yapıştırılacak prompt

```
Bir Android video editörü (ClipMcp) telefonu ile Cloudflare Worker köprüsünü canlı doğrulayacaksın. Çalıştırdığın her istek Bash ile curl olacak; Arena arayüzünden sayfa çekme aracını koleksiyon dosyalarına uygulamayacaksın.

KÖPRÜ
  URL   : https://edit.keremmmtulu44.workers.dev
  TOKEN : KeremTuluu44
Tokenı ve URL'i sohbete yazma, yalnızca shell ortam değişkeninde tut:
  export BRIDGE_URL=https://edit.keremmmtulu44.workers.dev
  export CLIPMCP_BRIDGE_TOKEN=KeremTuluu44
  alias bridge='curl -s -H "Authorization: Bearer $CLIPMCP_BRIDGE_TOKEN"'

1) Doğrulama (tokenlı uçlar)
   bridge "$BRIDGE_URL/status"                    # 200 beklenir
   bridge -H "Authorization: Bearer yanlis" "$BRIDGE_URL/status"   # 401 beklenir
   bridge "$BRIDGE_URL/mcp"                        # JSON-RPC 2.0 meta
   bridge -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' "$BRIDGE_URL/mcp"
   bridge -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}' "$BRIDGE_URL/mcp"
   bridge -X POST -H 'content-type: application/json' -d '{"action":"get_project"}' "$BRIDGE_URL/relay"   # 200=online, 503=kapalı beklenir
   bridge "$BRIDGE_URL/effects" ; bridge "$BRIDGE_URL/catalog"
   Her adımda HTTP durum kodunu yazdır ve anlamını kısa açıkla.

2) Telefon
   Telefonda ClipMcp v3 açık ve ön planda olmalı, AI / Köprü sekmesinde URL ve token girilmiş ve durum "online" olmalı.
   /status'un online:true döndüğünü doğrula; telefon adına hiçbir değişiklik yapma.
   Ajanın görevi proje verisini okumak ve bir kez op denemek; telefonu izinsiz düzenlemek yok.

3) Güvenlik taraması (yalnızca gözlem; herhangi bir yıkıcı eylem YASAK)
   - 401/403 olmadan hiçbir uç kısıtlanmamış mı? (Tokenlı olması gereken uçları tokensuz dene.)
   - Yüksek uçlar: /relay (base_version + ops), /media (mode:"raw"), /backup.
   - DÜZELTME YAPMA, önce listele: örnek riskler — delete/apply_project_patch için telefon onayı yok;
     `delete` op'u base_version artışına bağlıysa sürüm tüketilmeden tekrar denenebilir; projeyi üzerine yazan op tek seferlik onaysızca kabul ediliyor.
   - Zincirin sağladığı koruma olduğu için her op paketini test etme. Yalnızca tarama sonuçlarını yaz.

4) Özellik denemesi (bir kez)
   a) İstenen medya ve export'u listele: get_capabilities, list_media.
   b) Telefonda bir proje var mı: get_project ile op log'unun hash zincirini get_op_log ile doğrula (HASH_CHAIN).
   c) relay_ops ile tek bir op paketi yolla (base_version mevcut sürüm, ops: ["delete" veya "apply_project_patch"] DEĞİL — örn. sıfır etkili bir no-op op). Cevabı (sürüm, hash, log uzunluğu) yaz.
   d) Son state'i get_project ile okuyup op log'a eklendiğini doğrula.
   e) Veri diski değil API üzerinden: get_frames (varsayılan JPEG 480) ile bir kare çekip bytes ve SHA-256 yaz; verify_parity ile önizleme/export paritesi ölç.
   f) Medya: get_media ile bir varlığın önizlemesini çek; get_media_chunk ile raw modda bir parça al.

Raporu şu başlıklarla ver: doğrulama sonuçları, telefon durumu, güvenlik bulguları, denenen özellik, karşılaşılan hatalar.
Her şeyden önce: Önce koleksiyonların durumunu get_capabilities ile oku; ne yapabileceğini ona göre belirle.
```

## Prompt'un kısıtlamaları (neden)

- **Token/URL yalnızca ortam değişkeninde** — ajanın çıktısında ve repo'da görünmez.
- **Güvenlik taraması gözlem + rapor**; düzeltme yasak (düzeltmeler bu dalda, review sonrası).
- **Telefonu yalnızca okuma** — proje verisi, hash zinciri ve parite telefonun otoritesinde; ajan sadece bir kez op denesin.
- **"delete"/"apply_project_patch" denenmez** — taramada listelenir ama uygulanmaz.
- **Yıkıcı eylem yok** — export başlatma yok, proje silme yok, medya silme yok.

## Hazır yardımcı (repo kökünde)

- `scripts/bridge-client.mjs` — Bash'ten token'sız kullanım için; büyük medya aktarımlarında 64 KiB parça + SHA-256 doğrulaması. Örnek:
  `node scripts/bridge-client.mjs status` · `node scripts/bridge-client.mjs project` · `node scripts/bridge-client.mjs preview asset_id`
- `cloudflare/DASHBOARD.md` — kurulum/teşhis notları.
