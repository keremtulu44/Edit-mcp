# ClipMcp

Android için React Native + Kotlin video editörü. Telefon, yapay zekâ ajanlarıyla bir Cloudflare Worker üzerinden bağlanır (REST/MCP köprüsü).

- Görünen uygulama adı: **ClipMcp**
- Android paket kimliği: **`com.clipforge`** (bilerek değiştirilmedi: paket adı değişince mevcut kurulumlar güncellenemez; veri klasörü de aynı nedenle `clipforge`)

## Mimari

| Katman | Konum | Görev |
|---|---|---|
| Kabuk (UI) | `app/App.tsx` | Durum, oynatma, zaman çizelgesi, panel yönetimi |
| Paneller | `app/src/sheets/*.tsx` | Düzenle, Medya, Ses, Yazı, Geçiş, Efekt, Export, AI/Köprü |
| Köprü | `app/src/useBridge.ts` | WebSocket, yeniden bağlanma, onay kartları, manuel yedek |
| Yerel çağrılar | `app/src/engine.ts` | `NativeModules.EditorEngine` sarmalayıcısı, ortak op yardımcıları |
| Bileşenler | `app/src/ui.tsx`, `Timeline.tsx`, `Icon.tsx`, `theme.ts`, `styles.ts` | Ortak UI |
| Motor (tek kaynak) | `app/android/app/src/main/java/com/clipforge/engine/` | Kotlin: model, op'lar, render, export, ses karışımı |
| Worker | `cloudflare/` | Durable Object, REST/MCP uç noktaları, yedek |

Motor kodu yalnızca bir yerde tutulur. Eski, elle senkronize edilen kopya (`app/Kotlin_Motor/`) kaldırıldı.

## Durum

Bu tablo kodun ne kadar doğrulandığını gösterir; "yazılı" olması "çalıştığı" anlamına gelmez.

| Alan | Durum |
|---|---|
| TypeScript derlemesi, ESLint (hata yok) | Doğrulandı |
| Mobil Jest testleri (16) | Doğrulandı |
| Cloudflare Worker testleri (22) | Doğrulandı |
| Metro JS paketi (Android, production) | Doğrulandı |
| Kotlin motor testleri (`validation/TestMain.kt`) | Yazılı; JDK + Gradle + org.json gerektirir, bu ortamda çalıştırılmadı |
| Cihazda çalışma (kamera, GPU shader, MP4 export, ses) | **Doğrulanmadı** — fiziksel cihaz testi gerekir |
| iOS | Şablon ve ikonlar var; motor yok |

### Özellikler

- **Zaman çizelgesi:** klip taşıma, kırpma, bölme, çoğaltma, silme; komşu klip ve oynatıcıya yapışma.
- **Düzenle paneli:** opaklık, ölçek, döndürme, konum, maske, opaklık keyframe'i.
- **Yazı:** ekleme ve düzenleme.
- **Geçişler:** 6 cihaza gömülü AGSL geçişi (Fade, BlockSlide, SlideAwayRight, DuotoneFade, FadeColor, FadeGrayscale).
- **Efektler:** 6 hazır filtre cihazda çalışır (parlaklık/kontrast, doygunluk, sıcaklık, vinyet, tane, keskinleştirme). Katalogdaki 501 SkSL efekt yalnızca aranabilir; henüz AGSL'ye dönüştürülmedi, "Yakında" olarak işaretli.
- **Ses:** cihazdan müzik seçme, ses düzeyi, önizleme sesi. Export'a ses karışımı kodda var (AAC); cihazda doğrulanmadı.
- **AI köprüsü:** ortak token ile Worker'a bağlanma, op/istek işleme, yıkıcı işlemler için telefon onayı, manuel yedek (otomatik yedek yok).

## Geliştirme

Gereksinimler: Node.js 20+ (test edilen: 22), npm 10+, Git. Android derlemesi için JDK 17/21 ve Android SDK.

```bash
npm run setup                      # kök, mobil ve Cloudflare bağımlılıkları
npm --prefix app run typecheck     # TypeScript
npm --prefix app run lint          # ESLint
npm test                           # mobil Jest + Worker testleri
npm run test:kotlin                # JVM motor testleri (JAVA_HOME, GRADLE_HOME, JSON_JAR)
npm run build                      # Metro/Hermes + Worker dry-run
npm run dev                        # Worker önizlemesi: http://localhost:8787 (0.0.0.0)
npm run archive                    # son commit'ten temiz kaynak ZIP (artifacts/)
```

Yerel önizlemede Android cihaz kendi localhost'una bağlanamaz; gerçek HTTPS Worker adresini girin.

## APK üretimi

APK Git'e konmaz. Üretim iki girdi ister; ikisi de Git dışında, yerelde tutulur:

1. **Taban APK** (`google_drive/ClipForge.apk`): React Native/Android çalışma zamanını sağlar. `scripts/build-sandbox.py` bu dosyayı kullanır; Kotlin motoru, Hermes paketi, ikonlar ve katalog bu taban üzerine yeniden derlenir ve imzalanır.
2. **İmza anahtarı** (`imza/clipforge-release.keystore` + `imza/imza.properties` veya ortam değişkenleri): parolayı komut satırına, loga, Git'e veya sohbete yazmayın.

```bash
npm run apk                        # artifacts/ClipMcp-v<SURUM>.apk üretir (SURUM ortam değişkeni, varsayılan 2)
```

Betik `apksigner verify`, `aapt2 dump badging` ve SHA-256 kontrollerini kendisi yapar. Anahtar değişirse mevcut kurulumlar güncellenmez; kaldırıp yeniden kurmak gerekir.

**Sandbox notu:** Bu geliştirme ortamında taban APK ve imza anahtarı bulunmadığı için APK üretilemedi. Drive'daki dosya yalnızca bağlayıcı üzerinden sohbete base64 olarak döner; bu da yerel bir dosyaya yazılamaz.

## Cloudflare

- Worker kurulumu ve değişkenler: [cloudflare/DASHBOARD.md](cloudflare/DASHBOARD.md).
- Tek dosya Dashboard sürümü: `npm --prefix cloudflare run build` → `cloudflare/dashboard-worker.js`.
- Ortak token `CLIPMCP_BRIDGE_TOKEN` secret'ı olarak tanımlanır; Git'e veya sohbete yazılmaz.
- Uç noktalar: `GET /health`, `GET /status`, `GET /project`, `GET /op-log`, `GET /capabilities`, `POST /frames`, `GET /media`, `POST /media/upload*`, `POST /relay`, `POST /backup`, `GET /backup/:project_id/latest`, `GET /ws`, `POST /mcp`. `POST /mcp` Bearer ister.
- Medya telefonda kalır; R2 yoktur. Yedek yalnızca proje JSON'u ve op günlüğüdür.

## Dizinler

- `app/` — React Native uygulaması, Android/iOS kaynakları, testler
- `cloudflare/` — Worker, Durable Object, statik sayfa, testler
- `catalog/` — efekt manifestleri, SkSL kaynakları, lisans denetimi
- `docs/` — tasarım ve plan dokümanları (ajan senaryoları, uygulama planı)
- `validation/` — JVM motor testleri ve örnek proje verisi
- `scripts/` — APK, ikon, arşiv ve Kotlin test araçları
- `artifacts/`, `google_drive/`, `imza/`, `.tools/` — yalnızca yerel, Git dışı

## Lisans ve kaynaklar

Katalog efektlerinin lisansları `catalog/audit/` altındadır. İmza anahtarları ve indirilen Drive arşivleri hiçbir zaman yayımlanmaz.
