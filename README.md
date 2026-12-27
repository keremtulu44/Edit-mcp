# ClipMcp

Android için React Native/Kotlin video editörü; Cloudflare Workers + Durable Objects üzerinde REST/MCP köprüsü. Görünen uygulama adı **ClipMcp**, Android paket kimliği **`com.clipforge`**. Bu proje Capacitor değil; Borsam yalnızca APK üretim süreci için teknik referanstı, uygulama kimliği olarak kullanılmadı.

## Hızlı başlangıç

- Node.js 20+ (test edilen: 22), npm 10+, Git. Android için JDK 17/21 ve Android SDK gerekir; kaynak projesi Gradle 8.10.2 / AGP 8.6.0, Kotlin 1.9.25, React Native 0.76.9 ve Hermes kullanır. APK sandbox derlemesinde JDK 17, Android build-tools 34 ve platform 34 kullanıldı. Gradle 9.8.2, bu AGP/RN sürümleriyle uyumluluğu doğrulanmadan zorlanmadı.
- `npm ci && npm run setup` — kök, mobil ve Cloudflare kilit dosyalarını kurar.
- `npm --prefix app run typecheck && npm test` — TypeScript, mobil Jest ve Cloudflare Worker testleri.
- `npm run test:kotlin` — JVM üzerinde model, op, undo/redo, hash zinciri ve split testleri. JDK, Gradle 8.10.2 ve `org.json:json:20240303` JAR gerekir; `JAVA_HOME`, `GRADLE_HOME`, `JSON_JAR` ortam değişkenleriyle yol verilebilir.
- `npm run build` — Metro/Hermes çıktısı ve Cloudflare Wrangler dry-run. `app/build/` ve `cloudflare/build/` Git dışıdır. Yalnızca Cloudflare Worker hattı için `npm run build:worker`; Git bağlantılı deploy için `npm run deploy:worker`.
- `npm run dev` — Worker önizlemesi: `http://localhost:8787`; sunucu `0.0.0.0` üzerinde dinler. Arena canlı önizlemesi bu portu proxy eder. Android cihazda kendi cihazının localhost’una bağlanmayın; gerçek HTTPS Worker adresini girin.
- `npm run archive` — son commit’ten temiz kaynak ZIP üretir: `artifacts/ClipMcp-kaynak.zip`. İmza, şifre, APK, bağımlılıklar, web derleme çıktıları ve örnek doğrulama çıktıları hariçtir. Uygulama ikonu ve Android/iOS kaynak ikonları dahil edilir; `cloudflare/public/catalog/` ise derlemede yeniden üretilir.

## Android APK

Android 8.0+ (`minSdk 26`), `arm64-v8a`; paket `com.clipforge`. Güncel sürüm **6 / 6.0**. APK Git’e konmaz; Google Drive’a yüklenir. **v3’ten itibaren imza sertifikası yenilendi** (eski `clipforge-release.keystore` sandbox’la birlikte kayboldu; yedek Drive’da özeldir). v4 aynı sertifikayla imzalıdır, v3 ve v4 arası güncelleme doğrudan kurulur. v2 veya v1 kurulu cihazlarda güncelleme önce kaldırma ister: sertifika farklı olduğu için Android eskisinin üzerine yüklemeyi reddeder.

### Standart Gradle kaynağı

1. Android SDK platform-tools, platform 35, build-tools 35.0.0 ve NDK 26.1.10909125 kurun; `ANDROID_HOME` tanımlayın. JDK 17 veya uyumlu JDK 21 kullanın. Gradle wrapper 8.10.2’yi kullanır; `app/android/gradlew` çalıştırılabilir.
2. Proje özel imza anahtarını güvenli biçimde `imza/clipforge-release.keystore` olarak yerel tutun. İzin `0600` olmalıdır. Parola/alias için ortam değişkenleri `CLIPMCP_KEYSTORE_PASSWORD`, `CLIPMCP_KEY_ALIAS` (varsayılan `clipforge`) ve isteğe bağlı `CLIPMCP_KEYSTORE` kullanın. Alternatif olarak Git dışı `imza/imza.properties` içinde `parola` ve `alias` anahtarları kullanılabilir. Parolayı komut satırına, Git’e, loga, ZIP’e veya sohbete koymayın.
3. `npm --prefix app run build` (Hermes); ardından `cd app/android && ./gradlew assembleRelease`. Çıktı `app/android/app/build/outputs/apk/release/` altındadır. `reactNativeArchitectures=arm64-v8a` yalnızca arm64 APK üretmek için kullanılabilir; varsayılan kaynak yapılandırması tüm ABI’ları içerir.
4. `apksigner verify --verbose <apk>` ve `aapt2 dump badging <apk>` çalıştırın. v2 `true` olmalı; uygulama etiketi `ClipMcp`, paket `com.clipforge` olmalı. `sha256sum <apk>` ile hash alın.

### Bu sandbox’ta doğrulanan alternatif

Sandbox’ta standart Gradle derlemesi Maven/Google plugin bağlantısı nedeniyle tamamlanamadı. `npm run apk` bu nedenle Google Drive’dan sağlanan **tarihsel** `google_drive/ClipForge.apk` dosyasını yalnızca değişmeyen React Native/Android runtime için kullanır. Kotlin motoru, React Native bridge ve Hermes kodu mevcut kaynaklardan yeniden derlenir; ikonlar ve katalog eklenir; paket yeniden oluşturulur, `zipalign` ile hizalanır, imza anahtarıyla v2 imzalanır. `scripts/build-sandbox.py` `apksigner`, `aapt2` ve SHA-256 doğrulamasını otomatik yapar. Bu yöntem APK’nın Android cihazda açıldığını kanıtlamaz; fiziksel cihaz testi ayrıca gerekir.

Sandbox araç zinciri yalnızca erişilebilir kaynaklardan kurulur (GitHub AOSP mirror, npm, PyPI) ve `.tools/` altına yerleşir:

- **Java 21 runtime:** PyPI `jdk4py` (JRE; `javac` JDK 8 `tools.jar`’ı npm `dataslope-tools-jar`’dan çalışır; bootclasspath/exdirs shim’leri `bin/javac` sarmalayıcısındadır).
- **Kotlin 2.5.0 derleyicisi:** npm `kotlin-compiler` (JetBrains resmî paketi), `.tools/gradle-8.10.2/lib` altına açılır.
- **dex:** d8 yoksa AOSP `dx` kaynağı (GitHub `zoutaov/dx-mavenized`, AOSP platform_dalvik dx’i) `javac` ile derlenir. Motor `-Xlambdas=class -jvm-target 1.8` ile derlenir; dex hattı AGP desugaring kullanmadığı için invokedynamic lambda’lar dexlenemez.
- **android.jar:** API 34, GitHub `Sable/android-platforms` (api.github.com raw).
- **zipalign:** `scripts/zipalign.py` (build-tools binary’si yoksa); data descriptor (bit3) girdileri korunur, merkezi dizin/EOCD yalnızca offset yamasıyla yeniden yazılır; `-c` doğrulama modu vardır ve gerçek build-tools zipalign çıktısıyla karşılaştırılarak test edilmiştir.
- **apksigner + aapt2:** npm `@postar/apktool-node` (`apksigner.jar` fat jar; aapt2 ikilisi apktool.jar içinden çıkarılır).
- **jar aracı:** `scripts/mkjar.py`; **org.json (test için):** JSON-java 20240303 kaynağı codeload’tan çekilip derlenir (`JSON_JAR`).

Kaynak ZIP bu yerel girdileri içermez: `google_drive/ClipForge.apk` ve imza anahtarı yalnızca yereldir.

APK dosyası `artifacts/ClipMcp-v6.apk`; doğrulama raporu `artifacts/verification.txt`; hash `artifacts/ClipMcp-v6.apk.sha256`. v5, v3 ile aynı keystore (alias `clipmcp`) ile imzalıdır; anahtar ve parolası Git dışı `imza/` klasöründe tutulur ve kullanıcı Drive’ında özel (bağlantısız) yedeklenir.

Teslim bağlantıları: [APK (Google Drive)](https://drive.google.com/file/d/1fZGoHXMDyfy3Mt9IxL5Zs0khjbOcKa0E/view), [temiz kaynak ZIP](https://drive.google.com/file/d/1t2oOFoC56gLV6sr1IxBbv2ZSmIjgkOkC/view), [doğrulama raporu](https://drive.google.com/file/d/1WAYSS_UdCxHbuULkTtWgeObTH1B8Sx-r/view), [SHA256](https://drive.google.com/file/d/13CpJlTTMsVDQf9Xas9drzYYkpBbr9NZ1/view). Drive bağlantıları klasör erişim izinlerini izler; GitHub release asset yüklemesi bu sandbox ağında engellendiği için dosyalar Drive’a da yüklendi.

## Cloudflare

- [Cloudflare Dashboard](https://dash.cloudflare.com/?to=/:account/workers-and-pages) üzerinden Worker oluşturun. Ayrıntılı alan adları, değerler ve panel adımları: [DASHBOARD.md](cloudflare/DASHBOARD.md).
- `npm --prefix cloudflare run build` — canlı deploy olmadan tek dosyalık `cloudflare/dashboard-worker.js` üretir; Dashboard editörüne yapıştırılabilir. `SESSION_HUB` binding’i `SessionHub` sınıfına, `CLIPMCP_BRIDGE_TOKEN` secret’ı kullanıcının seçtiği ortak tokena işaret eder. Tokenı Git’e veya sohbete yazmayın.
- Telefon **AI / Köprü** sekmesinde Worker URL ve aynı ortak tokenı kaydeder; açılışta otomatik bağlanır. 6 haneli kod, cihaz sırrı ve saatlik değiştirilen token yoktur. Arena ajanı `Authorization: Bearer …` ile aynı tokenı kullanır. GitHub deploy yöntemi değildir.
- AI proje/kare/medya verisini talep üzerine alır; yıkıcı op’lar için telefon onayı yoktur. Medya telefonda kalır; önizleme varsayılan, ham dosya yalnızca açıkça istenirse geçici aktarılır. Dışarıdan gelen görsel/video proje alanına kaydedilir. Başlangıç sınırı 100 MB, parça 64 KiB. R2 yoktur.
- Yedekleme yalnızca manuel/isteğe bağlıdır: telefon **Şimdi Yedekle (manuel)** veya MCP `backup_project`. Yalnızca proje JSON ve op log saklanır; medya saklanmaz.

Uç noktalar: `GET /health`, `GET /status`, `GET /project`, `GET /op-log`, `GET /capabilities`, `POST /frames`, `GET /media`, `POST /media/upload`, `POST /media/upload/chunk`, `POST /media/upload/finish`, `POST /relay`, `POST /backup`, `GET /backup/:project_id/latest`, `GET /ws?project_id=...`, `POST /mcp`. MCP araçları proje, kare, medya, export, yedek, şablon ve shader işlemlerini kapsar; katalog 200 manifest ve 501 SkSL kaynak dosyası içerir. Android 13+ cihazlarda `RuntimeShader` yolu etkindir: 5 hazır geçiş + 6 çekirdek filtre (brightness/contrast, saturation, temperature, vignette, grain, sharpen) APK’ya gömülüdür; kullanıcı shader laboratuvarı (kota 50, onay kartı zorunlu) ve şablon kütüphanesi (`save/list/load/delete_template` + `import_template`) sürüm 4 ile birlikte gelir. MP4 export, ses kliplerini AAC olarak mux eder (WP-9).

## Değişiklikler ve sınırlar

- **Ajan köprüsü genişletildi (WP-1..WP-4):** yeni op'lar `set_speed` (hız rampası), `move` (track'ler arası, `target_track_id`), `add_marker`/`remove_marker` (deterministik id), `remove_asset` (kullanımda red) ve `set_transition` `"none"` temizliği — her iki OpExecutor kopyasında, JVM testli. Yeni MCP araçları: `preview_ops` (dry-run: op paketi geçici kopyada uygulanır, ≤4 kare JPEG döner, proje kaydedilmez), `request_approval` (telefon onay kartı, 120 sn pencere), `render_still` (2160 px'e kadar tek kare), `get_export_file` (bitmiş MP4'ün chunked aktarımı), `get_op_log` `since_seq` delta. Onay eşikleri telefon tarafında uygulanır: >5 `delete` veya `apply_project_patch` içeren paketler `approval_token` olmadan `APPROVAL_REQUIRED` döner. Yeni hata kodları `bridgeErrorStatus`'e eklendi; capabilities `agsl`, `device_model`, `ms_per_frame_480x270` alanlarını döndürür.
- **Faz A — editör arayüzü yenilendi (CapCut düzeni):** sabit merkez playhead'li, kaydırılabilir/zamanla senkron zaman çizelgesi (`src/Timeline.tsx`); klip taşıma (`move` op'u) sürükleyerek, kırpma (`trim` op'u) kenar tutamaçlarından; iki parmakla yaklaştırma ve +/- zoom; komşu klip kenarlarına ve oynatıcıya yakalanma (snap), geçiş çakışma değişkenlerini aşmayan muhafazakâr aralık hesabı (`moveRange`/`trimRange`, testli). Alt araç rayı: Düzenle/Medya/Ses/Yazı/Geçiş/Efekt/Export/AI panelleri (`src/ui.tsx` + `App.tsx`). Düzenle panelinde opaklık/ölçek/döndürme/X/Y slider'ları (PanResponder tabanlı, core RN — yeni native bağımlılık yok), maske ve keyframe; Medya kütüphanesi `getAssetThumbnail` ile thumbnail'lı; Efekt tarayıcısında katalog araması + kategori filtresi (cihaza gömülü 6 geçiş "cihazda" etiketli). Feather ikon fontu (MIT) `assets/fonts/Feather.ttf` altında gömülü; sandbox APK hattı `fonts/` klasörünü paketler, iOS Info.plist `UIAppFonts` kaydı vardır.
- **v6 token kaydetme düzeltmesi:** `BridgeSecrets`'teki gereksiz AndroidKeyStore AES-GCM şifrelemesi kaldırıldı — KeyStore'un rastgele-IV kuralı ("caller provided IV not permitted") token kaydetmeyi her cihazda bozuyordu. Ortak token artık SharedPreferences'ta düz saklanır; AI isteklerinde zaten Bearer başlığıyla düz iletildiği için güvenlik modeli değişmedi (kullanıcı kararı). Eski sürümde token kaydedildiyse bir kez yeniden kaydedin.
- **v5 çökme düzeltmesi:** `app/src/feather-glyphmap.json` kaldırıldı — Metro çözümlemesi json'u ts'den önce aldığı için Icon bileşeninin `FEATHER_GLYPHS` import'u cihazda undefined oluyor ve uygulama açılışta çöküyordu ("Cannot convert undefined value to object"); `__tests__/noSourceCollisions.test.js` ile bu sınıf çakışma artık CI'da yakalanır (Jest 15/15). v4'te ses/sıfırlama düzeltmeleriyle gelen WP-9 sesli export, WP-6/7 motoru ve şablon kütüphanesi aynen korunur.
- **Şablonlar + efekt + shader lab + sesli export (WP-5..WP-9):** şablon kütüphanesi (`save/list/load/delete_template` + `import_template` — slot→gerçek asset eşlemesi, telefon onayıyla uygulanır), `EffectRunner` (Android 13+ AGSL `RuntimeShader`; `clip.effects` artık render'da okunuyor) ve 6 çekirdek filtre (brightness/contrast, saturation, temperature, vignette, grain, sharpen — katalog `shader_index.json` ile JVM bütünlük testli), kullanıcı shader laboratuvarı (`install/list/remove_user_shader` — 16 KB kaynak sınırı, kota 50, uniform↔params doğrulaması, onay kartı zorunlu) ve **sesli export**: `AudioMixer` kaynak sesi MediaExtractor ile mono 44.1 kHz PCM'e indirger (volume keyframe desteği), ExportJob AAC kanalını mux eder — cihaz ses doğrulaması M6 listesinde. Capabilities `bridge_tools=4` + `user_shader_quota`.
- **Ses/müzik:** cihazdan mp3/m4a/aac/wav/ogg/flac seçimi (`pickMedia`), AI köprüsüyle ses yükleme (MediaTransfers artık audio mime kabul eder, JVM testli), ses track'i + müzik klibi (`add_track`/`add_clip`), `set_volume` ve `set_text` op'ları (her iki OpExecutor kopyasında, JVM testli), oynatma sırasında cihazda müzik önizlemesi (`previewAudio`/`stopAudioPreview`, MediaPlayer) ve MP4 export'ta ses karıştırma (yukarıdaki WP-9). **Sınır:** cihazda gerçek decode/mux doğrulaması M6; efekt kataloğunun kalanı (501 SkSL) toplu AGSL pişirme plan 6.1'de bekliyor.
- Uygulama/landing `ClipMcp`; Android ve iOS ikonları, modern koyu arayüz ve Cloudflare tanıtım sayfası eklendi.
- React Native bridge’in gecikmeli native lookup, Promise/JSON ve WebSocket headers/reconnect davranışı düzeltildi. Ortak token, açılışta otomatik bağlantı, talep üzerine veri/medya aktarımı, manuel yedekleme ve devralma akışları desteklenir.
- Kotlin motoru: UUID proje kimliği, op hash zinciri, render cache/transition/opacity ve export YUV tarama sırası, EOS/drain, kaynak temizliği, iptal ve süre sınırı düzeltildi. Media picker ve uygulama içi split akışı eklendi/düzeltildi.
- İmza dosyası/parolası Git ve kaynak ZIP dışında tutulur; hardcoded parola kaldırıldı. Android debug signing config boş bırakıldı. APK’nın v2 imzası ve sertifika eşliği doğrulandı.
- iOS native editör motoru yoktur; iOS şablonu ve ikonları sağlanır, iOS derlemesi/çalışması doğrulanmadı. Android cihazda gerçek kamera/medya, GPU shader ve MP4 export testi yapılmadı. Cloudflare gerçek hesabı bağlı olmadığı için canlı URL üretilemedi.

## Dosya haritası

- `app/` — React Native UI, Android kaynakları, iOS şablonu; `app/android/app/src/main/java/com/clipforge/engine/` aktif Kotlin motoru.
- `cloudflare/` — Worker, Durable Object, statik landing ve testler; `cloudflare/scripts/prepare.mjs` statik varlıkları üretir.
- `catalog/` — manifest, shader ve lisans/audit kaynakları; `catalog/audit/` kaynak lisanslarını içerir.
- `docs/` — tasarım dokümanları; `docs/ajan-senaryolari.md` ajan senaryoları, `docs/plan-kutuphane-ve-ai-ozgurlugu.md` stratejik plan, `docs/uygulama-plani-mcp-ai.md` iş paketi seviyesinde uygulama planı (WP-1..WP-9).
- `validation/` — Kotlin/JVM doğrulama ve örnek kaynaklar; `scripts/` — APK, ikon ve temiz kaynak arşivi araçları.
- `artifacts/`, `google_drive/`, `imza/`, `.tools/` — yalnızca yerel, Git dışı. İmza ve indirilen Drive arşivleri yayımlanmaz.
