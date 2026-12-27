# Ajan Senaryoları ve Yetenek Boşlukları — Beyin Fırtınası

Tarih: 2026-12-27 · Dal: `arena/cd76dbfd-edit-mcp` · Faz A (CapCut düzeni UI + müzik) sonrası durumu.

**Bağlam:** Telefon tarafı (React Native + Kotlin motor) Cloudflare Worker üzerinden harici bir MCP ajanına açılıyor. Ajan; bash çalıştırabilen, paket kurabilen, kod ve AGSL shader yazabilen, ses/görüntü analiz edebilen tam kapsamlı bir geliştirme ajanıdır (Arena ajanı gibi). Bu doküman (1) mevcut boşlukları mühendislik seviyesinde netleştirir, (2) "dışarıdan bağlanan ajan" gözüyle 15 somut senaryo ve bu senaryoların sistemden isteyeceklerini üretir.

---

## 1. Yürütme özeti

- Motorun **veri modeli ve op kural seti** (hash zinciri, invariants, deterministik split, keyframe evaluator, hız rampası) ajan işbirliğine zaten çok uygun. Ajanın tavanını şimdi **render hattı** (efekt/AGSL) ve **birkaç eksik op** belirliyor.
- En yüksek kaldıraçlı üç yatırım: **(1)** `set_effect` → gerçek AGSL render hattı, **(2)** ajan için **dry-run kare önizleme** (`preview_ops`), **(3)** ajanın kendi yazdığı shader'ı cihazda kurup test edebileceği **shader laboratuvarı**.
- Ajan senaryolarının çoğu **bugünkü araçlarla kısmen çalışır**; eksikler üç sepette toplanıyor: yeni MCP araçları (§6), yeni op'lar (§2-G4), motor yetenekleri (§2-G1/G2).

## 2. Yetenek boşlukları (netleştirilmiş)

### G1 — Efekt render hattı yok (en büyük boşluk)
- **Durum:** `set_effect`/`set_effect_param` op'ları projeye kaydediyor; `RenderEngine` `clip.effects` dizisini hiç okumuyor. 6 gömülü geçiş bile `RuntimeShader` kullanmıyor — `drawTransition()` Canvas yaklaştırması (alfa/kaydırma/renk nabzı) çiziyor.
- **Varlıklar hazır:** 501 SkSL kaynak + 6 AGSL + gl-transitions resmî AGSL çeviri aracı (audit: repo içinde). Manifest başına tanımlı parametre listesi (tip/min/max/keyframeable).
- **Çözüm skici:** (a) Katalogdan toplu AGSL pişirme (importer → `assets/shaders/<id>.agsl` ~200 dosya ≈ 1 MB). (b) Motor: `EffectRunner` — `effect_id` → asset yükle → manifest param'larına göre uniform kur (her param `KeyframeEvaluator.property` ile değerlenir) → `Paint.shader = RuntimeShader` → `drawBitmap`. (c) Geçiş için iki girdi: ikinci bitmap `BitmapShader` olarak uniform'a beslenir (gl-transitions deseni). (d) Android <13: gömülü 6 Canvas yaklaşması kalır; katalog efektleri "min_sdk 33" olarak işaretlenir.
- **Efor:** motor ~250-350 satır Kotlin + pişirme hattı; JVM'de uniform çıkarımı test edilebilir, görsel doğrulama cihazda.
- **Bağımlılık:** cihaz testi (G9).

### G2 — Export sessiz
- **Durum:** `ExportJob` yalnızca video (Bitmap→YUV→AVC→MediaMuxer). `volume`, `set_volume_keyframe`, müzik klipleri export'a hiç girmiyor.
- **Çözüm skici:** `MediaExtractor` ile ses klibi decode → PCM mix (klip timeline aralığına göre; per-klip `volume` + `set_volume_keyframe` çarpanı) → 44.1k stereo sabitleme → AAC encode → muxer 2. track. Video hız rampalı kliplerin gömülü sesi Faz B kapsamı dışı (yatay kayma yerine sessize alma).
- **Efor:** büyük ama iyi bilinen hat. UI değişikliği gerekmez; `set_volume_keyframe` op'u zaten var.

### G3 — Keyframe editörü UI'sı yok
- **Durum:** Motor güçlü (opacity/scale/rotation/x/y/text.size/mask.feather + cubic-bezier easing + hız rampası); UI'da tek "keyframe ekle (0.3)" butonu var. Liste, easing seçici, değer slider'ı, silme, hız rampası kurucu yok.
- **Çözüm:** saf JS paneli; mevcut `set_keyframe`/`remove_keyframe` op'larını kullanır. Motor değişikliği gereksiz. Faz A'nın doğal devamı.

### G4 — Op setindeki somut eksikler (küçük, JVM testli)
1. **`set_speed` yok:** `speed.base` ve `speed.ramp_keyframes` yalnızca `apply_project_patch` veya klip kuruluşunda yazılabiliyor. Ekle: `set_speed {track_id, clip_id, base?, ramp_keyframes?}` — her iki OpExecutor kopyasına.
2. **Track'ler arası taşıma yok:** `move` yalnızca `timeline_start_ms` değiştirir; klip başka track'e alınamaz. Ekle: `move` op'una opsiyonel `target_track_id` (invariants çakışma kontrolü hedef track'te de çalışmalı).
3. **`add_marker`/`remove_marker` yok:** şemada `markers` dizisi var (Model.kt) ama onu yöneten op yok — ajan plan bırakamıyor (senaryo S13).
4. `set_transition` kaldırma: `duration_ms: 0` etkisiz ama kaydı bırakıyor; `effect_id: "none"` açık temizleme davranışı tanımlanmalı.

### G5 — Geçiş/efekt gömme hattı (pişirme)
- Katalog → APK: ~200 AGSL batch + index; APK büyüklüğü ~1-2 MB (kabul edilebilir). Preview thumbnail'ları için `catalog/catalog/render_previews.mjs` hattı mevcut; opsiyonel küçük PNG'ler (200 × ~10 KB) efekt tarayıcısına görsellik katar.

### G6 — Önizleme hattı hızı
- **Durum:** oynatma ~5 fps (110 ms tick, 2 tick'te bir PNG 480px).
- **Hızlı kazanç:** oynatma sırasında JPEG + 320px (native `frames(format: "jpeg")` zaten var; JS tarafı PNG istiyor), duraklamada tam kare PNG. Faz B: Media3/Montra gerçek video yüzeyi.

### G7 — Ajan iterasyon döngüsü: dry-run yok
- Ajan bir op paketinin **görsel sonucunu görmeden** yazmak zorunda. `preview_ops` (§6): op paketini geçici kopya üzerinde uygula → kare JPEG döndür → commit etme. Ajan için "görerek öğrenme" kapısı; S2/S3/S8/S11'in omurgası.

### G8 — Cihaz/dağıtım doğrulaması
- Yeni UI gerçek cihazda görülmedi; APK v4 üretimi (`npm run apk`) + Drive teslimi ayrı adım. GPU shader/MP4 export yalnızca cihazda doğrulanabilir.

### Öncelik matrisi

| # | Yatırım | Efor | Kazanç | Sıra |
|---|---|---|---|---|
| G3 | Keyframe paneli | S (saf JS) | büyük UX | 1 |
| G4 | set_speed + cross-track move + marker op'ları | S-M (JVM testli) | ajan + UI kapasitesi | 2 |
| G7 | `preview_ops` dry-run | M (worker + module) | ajan döngüsü | 3 |
| G6 | JPEG/320 önizleme | S | akıcılık | 4 |
| G2 | Export ses mix | M-L | ürünsel kritik | 5 |
| G1/G5 | AGSL render + gömme | L | 200 efekt açılır | 6 |
| G8 | APK v4 + cihaz testi | M | doğrulama | sürekli |

---

## 3. 15 Ajan senaryosu

Format: **Hikâye** → **Bugün mümkün** (mevcut araç/op'lar) → **İstekler** (eksikler) → **Fikir**.

### S1 — Kaba kurgu autopilotu
- **Hikâye:** Ajan `list_media` + proje görür; her video klipten kare örnekleme ister, sahne sınırlarını (kare farkı) kendi sandbox'ında analiz eder; gereksiz kısımları `trim`, sıralamayı `move`, sahneleri `split` ile kurar; her adımda `get_frames` ile doğrular.
- **Bugün:** `list_media`, `get_media` (tek `time_ms`), `get_frames` (≤4 kare, ≤640), `relay_ops` batch (≤100 op).
- **İstekler:** `get_media` çoklu kare (times dizisi) — round-trip sayısını düşürür; kare üst sınırı 640 → 1080 (tek kare) kalite kontrol için.
- **Fikir:** ajan kaba kurguyu tek `apply_project_patch` + sonrası ince ayar op'larıyla iki fazda uygular; her fazda `preview_ops` ile görsel teyit (G7).

### S2 — Mood küratörlüğü (geçiş seçimi)
- **Hikâye:** "Sinematik ama hafif geçişler istiyorum" → ajan `search_effects{mood:sinematik, performance:light}` → 20 aday → her adayı çakışma noktasında dry-run ile kare render eder → görselleri kıyaslar → en iyi 3'ü önerir → seçileni `set_transition` + parametrelerle kurar.
- **Bugün:** arama/facet var; dry-run yok.
- **İstekler:** `preview_ops` (G7); G1 (efekt görselle) birlikte tamamlanır; manifest `params` default'larıyla kurulum otomatik.
- **Fikir:** "aday → önizleme JPEG dizisi → kullanıcıya 3'lü seçim kartı" akışı Arena/sohbet tarafında da çalışabilir (görseller base64).

### S3 — Shader laboratuvarı (ajan kendi shader'ını yazar)
- **Hikâye:** "Eski film: çizgiler + vinyet + grain" efekti katalogda yok. Ajan kendi sandbox'ında **AGSL yazar**, cihaza `install_shader` ile kurar, `preview_ops` ile 4 kare görür, hataları düzeltir (iterasyon döngüsü), kabul edilince kullanıcı onayıyla kalıcı kataloglara ekler.
- **Bugün:** hiçbiri. RuntimeShader Android 13+; AGSL kendisi sandbox'lı (I/O yok, deterministik).
- **İstekler:** `install_shader {id, name_tr, agsl, params[], min_sdk:33}` — guardrail'ler: kaynak ≤16 KB, uniform adları manifest şemasıyla birebir, kota (örn. 50 user shader), kalıcılık kullanıcı onayına bağlı; `<13` cihazda "desteklenmez" durumu.
- **Fikir:** user shader'lar `assets/usershaders/` + ayrı manifest; `set_effect` aynı op'la çalışır (id alanında `user_` öneki). Ajan "derleyici-hata → düzelt → tekrar" döngüsünü gerçek cihaz render'ıyla kapatır — bu projenin en farklılaştırıcı özelliği.

### S4 — Beat-sync kurgu
- **Hikâye:** Müziğin ritmine kurgu: ajan müzik dosyasını `get_media{mode:"raw"}` chunk'larıyla (64 KB) kendi sandbox'ına çeker, ffmpeg/librosa ile beat zamanlarını çıkarır, klipleri beat'lere `split`/`trim` ile hizalar, geçişleri beat aralarına koyar.
- **Bugün:** raw indirme (chunked) var; ses seçim/yükleme Faz A'da eklendi; op batch var.
- **İstekler:** pratikte yeterli. İyileştirme: transfer TTL 15 dk → büyük dosya için uzatma veya `keepalive`; chunk boyutu 64 KB sabit (ajan tarafı hız için 256 KB opsiyonu isteyebilir).
- **Fikir:** beat haritasını ajan `add_marker` ile projeye bırakır (G4-3) — insan zaman çizelgesinde ritmi görür.

### S5 — Altyazı stüdyosu
- **Hikâye:** Transkripti (ajan kendi STT'siyle) cümlelere böler; her cümle `add_text` klip (zamanlanmış), stil şablonu (renk/boyut), giriş-çıkış animasyonu `set_keyframe` (opacity/text.size) ile; kontrast kontrolü `get_frames` ile.
- **Bugün:** `add_text`, `set_text`, `set_keyframe` var; batch op var.
- **İstekler:** textBitmap yalnızca ortalı çiziyor — hizalama/konum için `transform.x/y` yeterli ama "alt bant sabit y" şablonu UI preset'i olur; uzun metinde satır sarmalama textBitmap'ta yok (ajan kendi satırlarına böler — kabul edilebilir; engine'e `max_width` sarmalama eklenebilir).
- **Fikir:** ajan stilini "preset JSON" olarak tutar; `apply_project_patch` ile toplu yazar.

### S6 — Kapak karesi / thumbnail üretimi
- **Hikâye:** Export öncesi en iyi kare: ajan 4'er kare ile tarama yapar, görsel skorlama yapar, seçtiği kareye yazı ekleyip **yüksek çözünürlüklü tek kare** ister.
- **Bugün:** `get_frames` ≤640px — kapak için düşük.
- **İstekler:** `render_still {time_ms, width}` (proje ayar çözünürlüğünde tek kare; Worker tarafı tek karede 1440-2160px'e izin verir) veya `get_frames` kare-başına yüksek limit.
- **Fikir:** kareyi telefon galerisine kaydetme (Android share/save intent — native küçük ekleme) → "kapak üret" uçtan uca telefon üstünde biter.

### S7 — AI QA mühendisi
- **Hikâye:** Ajan köprü üzerinden **regresyon testi** koşar: rastgele/geçerli op serileri üretir, `get_op_log` ile hash zincirini kendi doğrular (SHA-256'yı sandbox'ta yeniden hesaplar), undo/redo determinizmini ölçer, `verify_parity` ile önizleme=export eşliğini izler; sapmayı PR olarak açar.
- **Bugün:** `get_op_log` (hash'li), `verify_parity`, `get_project` — hepsi var! Zincir doğrulaması ajan tarafında bugün yapılabilir.
- **İstekler:** worker'da op_log sayfa/sayı limiti pratikte yeterli; ajan sürükleme için `get_op_log{since_seq}` eklenirse uzun günlükte delta çeker.
- **Fikir:** "haftalık drift denetimi" ajan görevi; bulgular `docs/`'a rapor olarak commit edilir (bu repo yapısı buna hazır).

### S8 — Renk/LUT ton eşleme
- **Hikâye:** Ajan her sahneden kare alır, histogram/renk analizi yapar, hedef görünüm (örn. "teal-orange") için parametreleri hesaplar ve **klip bazlı renk efekti** kurmak ister.
- **Bugün:** katalogda `filter` kategorisi yok (200/200 transition); motor clip.effects okumuyor.
- **İstekler:** G1 render hattı + **çekirdek filtre paketi** (BrightnessContrast, Saturation, Temperature, Vignette) — bunlar S3'le birleşir: ajan bu 4 shader'ı kendisi yazar ve kurar. Şema zaten `category:"filter"` destekliyor.
- **Fikir:** LUT (.cube) desteği ayrı iz (şemada `engine:"lut"` alanı var); öncelik ajan-yazımı AGSL filtre.

### S9 — Şablon fabrikası
- **Hikâye:** "Bu kurgunun 9:16, 1:1 ve 16:9 versiyonlarını hazırla": ajan settings.width/height + transform/metin yerleşimini her en-boy için yeniden hesaplar; şablonu `apply_project_patch` ile kurar; her varyantı yedekler.
- **Bugün:** `apply_project_patch`, `set_settings`, versioned backup var.
- **İstekler:** çoklu proje yönetimi yok (tek aktif proje). Şablon = adlandırılmış yedek: `save_template`/`list_templates` (worker tarafında backup kayıtlarına isim alanı).
- **Fikir:** restore aracı (S11) şablon yüklemenin de yoludur; "şablon kütüphanesi = backup namespace" — yeni altyapı gerektirmez.

### S10 — Ses ön-işleme hattı
- **Hikâye:** Ajan müziği kendi sandbox'ında işler: kısaltma, fade-in/out, normalizasyon, loop — ffmpeg ile; sonra `upload_media` ile geri yükler, `set_volume`/`set_volume_keyframe` ile mix eder.
- **Bugün:** ses upload Faz A'da eklendi; volume op'ları var; önizleme sabit volume duyuyor; **export sessiz (G2)**.
- **İstekler:** önizlemede volume keyframe duyulması (JS oynatma döngüsünde keyframe değerlendirmesi + `previewAudioVolume` mini native metodu) — küçük; export ses (G2) tam noktayı kapatır.
- **Fikir:** ajan "master zinciri" (EQ/limiter) Sandbox'ta uygulayıp işlenmiş WAV yükler — telefon CPU'su sıfır; köprü yalnızca taşıma.

### S11 — A/B varyant yönetimi
- **Hikâye:** Aynı kurgunun 3 varyantı (geçiş/müzik/metin farklı). Ajan varyantı kurar → `backup_project` → sonrakine geçer... sonra insan "B'yi göster" der → **restore**.
- **Bugün:** versioned backup var; **restore yok** (`get_backup` salt-okunur).
- **İstekler:** `restore_backup {version}` — telefon onayı ile (yıkıcı); worker + native ekleme.
- **Fikir:** varyant etiketi backup metadata'sına (name/not) eklenirse insan AI/Köprü panelinde varyantları listeleyip tek dokunuşla döner.

### S12 — Onay köprüsü (yıkıcı işlerde insan kararı)
- **Hikâye:** Ajan 100 klip toplu silecek / `apply_project_patch` ile büyük değişiklik yapacak — önce telefona sorar; kullanıcı Kabul/Red verir; ajan devam eder.
- **Bugün:** README: "yıkıcı op'lar için telefon onayı yoktur." takeover yalnızca insan köşesi.
- **İstekler:** `request_approval {summary_tr, diff_özet, ops_count}` → worker DO → telefonda bildirim/kart → cevap correlation ile ajan akışına döner; native applyOps'a opsiyonel "approval_required" bayrağı.
- **Fikir:** eşiği konfigüre edilebilir yap (varsayılan: delete>5 op veya apply_project_patch → onay). Bu, "ajan güveni" için en kritik UX parçası.

### S13 — Storyboard + markers işbirliği
- **Hikâye:** Ajan brief'ten storyboard üretir: hangi sahnede ne, hangi efekt, hangi metin — bunu **marker** olarak projeye bırakır; insan zaman çizelgesinde işaretleri görür, uygula/sil seçer.
- **Bugün:** `markers` şemada var; yöneten op yok (G4-3).
- **İstekler:** `add_marker {time_ms, label, color?}`, `remove_marker`; UI: zaman çizelgesinde marker şeridi (küçük).
- **Fikir:** marker'lar ajan-insan "ortak çalışma alanı": ajan planı yazar, insan onaylayınca op'lara çevrilir — "plan → uygulama" ayrımı ajan davranışını öngörülebilir kılar.

### S14 — Cihaz profilleme + akıllı performans filtresi
- **Hikâye:** Ajan düşük donanımda `performance:"heavy"` efekt önermekten kaçınmak ister; cihaz gücünü sorar.
- **Bugün:** `get_capabilities` → `ms_per_frame_160x90` (temsilî), android_sdk, shader_dialect.
- **İstekler:** capabilities'e gerçekçi ölçüm: `ms_per_frame_480` (0.5 sn ort.), cihaz modeli, AGSL desteği bayrağı, max decode çözünürlüğü; ajan bununla katalog filtresini seçer.
- **Fikir:** "profil kartı" ajan promptuna özet olarak gider: "Orta seviye cihaz: heavy kapat, 480px önizleme."

### S15 — Meta: ajan kendi köprüsünü geliştirir
- **Hikâye:** Ajan (bu ortamdaki gibi) repoyu çeker, bash'te testleri koşar, worker'a yeni MCP aracı ekler (örn. `preview_ops`), deploy eder, telefonu yeniden bağlar, köprü üzerinden doğrular. **Kendi altyapısını kendisi büyütür.**
- **Bugün:** proje tamamen kodda + deploy scriptleri var (`npm run build:worker`, dashboard paste, `deploy:worker`); CI yeşil.
- **İstekler:** worker hot-reload yok — deploy akışı netleşmeli (user'ın Cloudflare hesabı bağlıysa wrangler; değilse dashboard-worker yapıştırma). Telefon tarafı sürüm eşleşmesi: capabilities'e `bridge_tools` sürüm alanı.
- **Fikir:** "ajan geliştirme döngüsü" dokümante edilir (bu doküman §6 taslaklarıyla başlar); her yeni araç "araç kartı" + test + versiyon adımıyla eklenir.

---

## 4. Senaryo → boşluk izlenebilirliği

| Senaryo | Bugün çalışır | Kapatılması gereken |
|---|---|---|
| S1 kaba kurgu | %70 | G7, get_media çoklu kare |
| S2 mood küratörlüğü | %40 | G7, G1 |
| S3 shader lab | %0 | §6 install_shader, G1 (runner), cihaz |
| S4 beat-sync | %80 | G4-3 (marker), TTL |
| S5 altyazı | %85 | (opsiyon) text sarmalama |
| S6 kapak karesi | %50 | §6 render_still |
| S7 AI QA | %90 | get_op_log{since_seq} |
| S8 renk/LUT | %10 | G1, S3 paketi |
| S9 şablon fabrikası | %70 | template adlandırma |
| S10 ses hattı | %60 | volume-KF önizleme, G2 |
| S11 A/B varyant | %60 | §6 restore_backup |
| S12 onay köprüsü | %0 | §6 request_approval |
| S13 storyboard | %20 | G4-3, UI marker şeridi |
| S14 profilleme | %40 | capabilities genişletme |
| S15 meta geliştirme | %60 | deploy akışı, tools sürümü |

## 5. Yeni köprü arayüz taslakları (özet)

1. **`preview_ops`** — `{ops[], times[], format:"jpeg"}` → geçici kopyada uygula, kare JPEG dizisi döndür, commit etme. Native: `OpExecutor`'ı temp dizinde örnekleyip `apply_project_patch` ile mevcut durumu yükle → ops uygula → `renderFrame` → temp sil. Worker: yeni MCP aracı + action doğrulaması (times ≤4, jpeg zorunlu, boyut limiti).
2. **`install_shader` / `list_user_shaders` / `remove_user_shader`** — §S3 guardrail'leriyle; kalıcılık kullanıcı onaylı.
3. **`render_still`** — `{time_ms, width≤2160}` tek yüksek çözünürlüklü kare; telefon dışına çıkmaz (base64).
4. **`restore_backup`** — telefon onay kartı zorunlu; worker `POST /restore` + native `restoreFromBackup`.
5. **`request_approval`** — DO üzerinden telefon kartı; yanıt correlation_id ile; zaman aşımı 60 sn → otomatik red.
6. **`get_media` çoklu kare** — `times[]` parametresi; ve `get_op_log{since_seq}` delta.
7. **Yeni op'lar** — `set_speed`, `move{target_track_id?}`, `add_marker`, `remove_marker`, `set_transition` "none" temizliği.
8. **Capabilities genişletme** — `ms_per_frame_480`, `device_model`, `agsl: bool`, `bridge_tools: N`.

## 6. Güvenlik notları

- `install_shader`: kaynak boyut/ sayı kotaları, uniform manifest eşleşmesi, `min_sdk 33`; AGSL zaten sandbox (I/O yok). Kalıcılık yalnızca kullanıcı onayıyla.
- `restore_backup`/`apply_project_patch`/`delete` yığınları: `request_approval` eşikleri varsayılan açık.
- Ham medya indirme (S4/S10): mevcut 100 MB sınırı ve 15 dk TTL korunur; ajan tarafında hash doğrulama (`sha256`) aynen uygulanır.
- Onay kartlarında diff özeti (op tip sayımı) gösterilir; token/log kuralı aynen geçerli.

## 7. Önerilen sıra (büyük resim)

1. **G3 keyframe paneli** + G4 op'ları (ajansız insan değeri; hızlı).
2. **G7 `preview_ops`** + S12 onay köprüsü (ajan deneyiminin güvenli temeli).
3. **G2 export ses** (ürünsel kritik) + volume-KF önizleme.
4. **G1/G5 AGSL hattı** + S3 shader lab (projeyi "200 efekt + kendi shader'ını yazan ajan" seviyesine taşır).
5. Sürekli: G8 APK/cihaz doğrulaması ve S7 QA döngüsü.
