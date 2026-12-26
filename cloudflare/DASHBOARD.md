# ClipMcp — Cloudflare Dashboard kurulumu

Cloudflare yalnızca köprüdür. AI, normal Arena ajanıdır; Workers AI, R2, D1 veya GitHub gerekmez. Tek telefon ve tek aktif proje desteklenir. Telefon yalnızca uygulama ön plandayken bağlanır; kapalı veya arka plandaki telefon isteklere cevap veremez.

## 0. Git bağlantılı deploy (Workers Builds) — derleme komutu

Repo Cloudflare **Workers Builds**'e bağlandıysa (Git push ile otomatik deploy), Worker için **yalnızca `cloudflare/` alt dizini yeterlidir; mobil derleme (Metro/Hermes) bu hatta girmez ve girmez**. Kök `npm run build` önce `app/` mobil derlemesini çalıştırır ve build ortamında `react-native: not found` ile düşer — bu komut burada kullanılmaz.

Worker → **Settings** → **Build** (Build configuration) alanlarına şunlardan birini girin:

**Seçenek A (önerilen, kod değişikliği gerektirmez):**

- **Root directory:** `cloudflare`
- **Build command:** `npm run build` (cloudflare klasöründeki build: prepare + wrangler dry-run + dashboard bundle)
- **Deploy command:** `npx wrangler deploy` (varsayılan; root directory sayesinde doğru wrangler.toml'u bulur)

**Seçenek B (kök dizin kalır):**

- **Root directory:** (boş / repo kökü)
- **Build command:** `npm --prefix cloudflare ci && npm run build:worker`
- **Deploy command:** `npm run deploy:worker`

Cloudflare'ın bağımlılık kurulum adımı kök `package.json`'ı kurar; wrangler `cloudflare/` paketinde olduğu için kurulumu build komutu içinde açıkça yapmak gerekir. `build:worker` = `npm --prefix cloudflare run build` (prepare + wrangler dry-run + dashboard bundle), `deploy:worker` = `npm --prefix cloudflare run deploy` (prepare + wrangler deploy).

Deploy sonrası secret ve binding'ler Bölüm 2 ile aynıdır: `CLIPMCP_BRIDGE_TOKEN` secret'ını ve (ilkinde) `SESSION_HUB` Durable Object binding'ini Worker → Settings ekranından doğrulayın; wrangler.toml migration'ı (v1, SQLite) namespace'i otomatik oluşturur. Secret'ı Dashboard'a eklemek anında geçerli olur.

## 1. Worker oluştur

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) → [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) → **Create application** → **Create Worker**.
2. Worker adı: `clipmcp-bridge`. İlk varsayılan Worker’ı oluşturup **Deploy** edin.
3. Worker → **Edit code / Quick edit**. Repo içindeki tek dosyalık `cloudflare/dashboard-worker.js` içeriğini yapıştırın; dosya `SessionHub` sınıfını da dışa aktarır. `npm --prefix cloudflare run build` bu dosyayı yeniler. **Save and deploy**.
4. Panelin gösterdiği gerçek adresi kullanın: `https://clipmcp-bridge.<hesap-alt-alani>.workers.dev`. Hesap alt alanı bilinmeden gerçek URL üretilemez; Arena önizlemesi canlı Cloudflare adresi değildir.

## 2. Binding ve secret alanları

Worker → **Settings** → **Bindings** / **Variables and Secrets** (panel sürümüne göre başlıklar değişebilir):

| Alan | Değer | Not |
| --- | --- | --- |
| Durable Object binding name | `SESSION_HUB` | Büyük/küçük harf aynen |
| Durable Object class name | `SessionHub` | Worker bundle içinde dışa aktarılmıştır |
| Durable Object namespace | `clipmcp-bridge-session-hub` (öneri) | Panel isterse yeni namespace oluşturun; mevcutsa onu seçin |
| Storage | `SQLite` | Yeni Durable Object için önerilen backend |
| Secret adı | `CLIPMCP_BRIDGE_TOKEN` | **Secret** seçin; düz metin değişkeni değil |
| Secret değeri | Kendi seçtiğin ortak token | 1–256 karakter, boşluk yok; en az 32 rastgele karakter önerilir; bu sohbet veya Git’e yazma |
| `MAX_OP_PAYLOAD_BYTES` | `524288` | İsteğe bağlı düz metin değişken; varsayılan aynı |
| `RELAY_TIMEOUT_MS` | `25000` | İsteğe bağlı düz metin değişken; varsayılan aynı |
| `ASSETS` | Opsiyonel | Yalnızca statik landing, ikon ve 501 shader dosyası için; köprü çalışması için gerekmez |

`SESSION_HUB` binding’i aynı Worker’daki `SessionHub` sınıfına işaret etmelidir. Panel yeni namespace oluşturmayı göstermiyorsa, repo içindeki `cloudflare/wrangler.toml` aynı binding’i ve `v1` SQLite migration’ını içerir; tek seferlik Cloudflare CLI deploy’u ile namespace kaydedilebilir: `npm --prefix cloudflare run deploy`. Bu da Cloudflare yöntemidir; GitHub kullanılmaz. `CLIPMCP_BRIDGE_TOKEN`’ı CLI komutuna veya `wrangler.toml` içine yazmayın.

## 3. Telefon ve Arena

1. Telefonda **AI / Köprü** → **Worker URL** alanına paneldeki gerçek HTTPS adresini girin.
2. **Ortak token** alanına Cloudflare secret’ıyla aynı değeri girin; alan maskelidir. Token Android Keystore ile şifrelenir. **Kaydet ve Bağlan**. Açılışta otomatik bağlanır; 6 haneli kod yoktur.
3. Arena ajanının Bash ortamında aynı tokenı güvenli ortam değişkeni olarak tanımlayın: `CLIPMCP_BRIDGE_TOKEN`. Worker adresi `BRIDGE_URL` olabilir. Tokenı bu sohbete yapıştırmayın. Bu ortamda gerçek token veya canlı Worker URL’si sağlanmadığı için canlı bağlantı doğrulanmadı.
4. Telefonu ön planda tutun. **Devral / Bağlantıyı Kes** bağlantıyı durdurur; Cloudflare secret’ını iptal etmez. Tokenı değiştirmek için hem panelde hem telefonda yeni değeri kaydedin.

## 4. Hızlı doğrulama

```bash
# BRIDGE_URL ve CLIPMCP_BRIDGE_TOKEN güvenli ortam değişkenleri olarak tanımlı olmalı
curl -s "$BRIDGE_URL/health"
curl -s -H "Authorization: Bearer $CLIPMCP_BRIDGE_TOKEN" "$BRIDGE_URL/status"
node scripts/bridge-client.mjs project
```

- `/health`: `token_configured` ve `durable_object_configured` alanları `true` olmalı; token değeri döndürülmez.
- `/status`: token doğruysa `online:false` veya `online:true`; telefon bağlı değilse `PHONE_DISCONNECTED` (503) beklenir.
- `/mcp`: JSON-RPC `initialize`, `tools/list`, `tools/call`. Özel araçlar aynı `Authorization: Bearer …` başlığını ister.

## 5. AI erişimi ve medya

- Proje, op log, kare, capabilities, medya listesi, export ve yıkıcı op’lar talep üzerine çalışır. `delete` ve `apply_project_patch` için telefon onayı yoktur; sürüm ve hash kontrolleri korunur.
- Medya yalnızca ClipMcp’ye eklenen proje varlıklarıdır. Android izin sınırı aşılmaz; rastgele telefon dosya yolu kabul edilmez.
- `get_media` varsayılanı önizlemedir. Ham dosya için `mode:"raw"` açıkça istenmelidir. Başlangıç sınırı **100 MB**, parça **64 KiB**, boşta kalan transfer **15 dakika**; aynı anda en fazla 4 transfer.
- Dışarıdan görsel/video göndermek: `upload_media` → `upload_media_chunk` → `finish_media_upload`. 64 KiB’a kadar `content_base64` ile tek adım da kullanılabilir. Dosya telefonda uygulamanın özel proje alanına kaydedilir; `add_to_timeline:false` ile yalnızca asset olarak eklenebilir. Varsayılan olarak timeline’a da eklenir.
- Worker medya baytlarını kalıcı saklamaz. R2 yoktur. `get_media_chunk` ve `upload_media_chunk` yalnızca geçici aktarım yapar.
- Otomatik yedek yoktur. Telefon **Şimdi Yedekle (manuel)** veya MCP `backup_project` açıkça çağrıldığında yalnızca proje JSON ve op log Durable Object’e kaydedilir; medya kaydedilmez.

## 6. Bash yardımcı aracı

```bash
node scripts/bridge-client.mjs status
node scripts/bridge-client.mjs media
node scripts/bridge-client.mjs preview asset_id
node scripts/bridge-client.mjs upload /path/image.png
node scripts/bridge-client.mjs upload /path/video.mp4 --no-timeline
node scripts/bridge-client.mjs download asset_id /path/output.mp4
node scripts/bridge-client.mjs mcp get_project '{}'
```

Token komut satırına yazılmaz; araç yalnızca `CLIPMCP_BRIDGE_TOKEN` ortam değişkenini okur. Büyük dosyalar 64 KiB parçalarla ve SHA-256 doğrulamasıyla aktarılır.
