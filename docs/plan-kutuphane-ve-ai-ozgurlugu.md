# Kütüphane ve Dış AI Aktarma Özgürlüğü — Tam Plan

Tarih: 2026-12-27 · Dal: `arena/cd76dbfd-edit-mcp` · Faz A + ajan senaryoları (bkz. `docs/ajan-senaryolari.md`) sonrası.

**Vizyon (tek cümle):** Herhangi bir MCP istemcisi (Arena, Claude, kendi agent'ın — fark etmez) yalnızca bir URL + ortak tokenla bağlanır; **medya, shader, efekt preset'i, proje şablonu, plan ve marker** özgürce projeye aktarır, **dry-run ile görerek** doğrular, **onaylı** yıkıcı işleri yürütür ve **bitmiş MP4'ü geri alır** — kütüphane de aynı özgürlüğü cihazda yaşar (200 efekt + kullanıcı shader'ları + şablonlar + marker'lar).

**Özgürlük ilkeleri (kısıtların değil imkânların listesi):**
1. **Açık protokol:** Bağlantı için hiçbir özel istemci gerekmez; standart MCP `POST /mcp` + `Authorization: Bearer`. Eşleşme/pairing yok.
2. **Keşfedilebilirlik:** Ajan `get_capabilities` + `bridge_tools` sürümüyle cihazın neyi desteklediğini sorarak öğrenir; sürüm uyuşmazlığında graceful düşüş.
3. **Medyanın sahibi kullanıcıdır:** Medya telefondan çıkmaz (raw yalnızca açıkça istenirse, 100 MB, TTL, hash'li). AI kendi sandbox'ında işler, sonucu `upload_media` ile getirir.
4. **Dry-run her zaman mevcut:** Her yazma işleminden önce `preview_ops` ile görsel kanıt; commit etmeden gör.
5. **Onay eşikleri:** Yıkıcı işler (delete yığını, `apply_project_patch`, restore, kalıcı shader kurulumu) telefon onayı ister; eşik konfigüre edilebilir.
6. **Her şey versiyonlu:** Tüm değişimler hash zincirli op log'a gider; şablonlar/backup'lar versiyonlu; cihaz ve köprü sürümleri capability'lerde.
7. **Kotalar şeffaf:** Boyut/sayı/TTL limitleri her aracın cevabında (`max_bytes`, `chunk_size`, kalan kota) görünür.
8. **Giriş kadar çıkış da özgür:** AI export dosyasını, kapak karesini, op log'u ve yedeği geri alabilir.

---

## 0. Mevcut durum (M0 — hazır zemin)

| Katman | Hazır olan | Eksik |
|---|---|---|
| Köprü | 24 MCP aracı, WS + REST, hash'li op log, medya upload (image/video/**audio**), manuel yedek | dry-run, onay, restore, export indirme, template, install_shader |
| Motor op seti | trim/split/move/delete/duplicate/add_*/set_* 22 op + apply_project_patch; keyframe (6 özellik, bezier), hız rampası, maske (rect/ellipse/polygon+feather) | `set_speed`, cross-track `move`, `add/remove_marker`, `remove_asset`, `set_transition none` temizliği |
| Render | Canvas kompozit + 6 gömülü geçiş yaklaştırması + 6 AGSL asset (kullanılmıyor) | `clip.effects` okunmuyor; RuntimeShader hattı yok |
| Kütüphane | 200 manifest + 501 SkSL (repo), arama/facet (worker), UI efekt tarayıcısı | cihaza gömme (~200 AGSL), preview PNG'ler, kullanıcı shader'ı, şablon/proje kütüphanesi, LUT |
| Çıktı | MP4 export (sessiz), parite ölçümü, verify_parity | ses mix, `render_still` (yüksek çöz.), export dosyasının AI'a aktarımı |

## 1. Hedef mimari: dört aktarma hattı + iki kütüphane

```
                       ┌─────────────── Dış AI (herhangi bir MCP istemcisi) ───────────────┐
   GİRİŞ HATTILARI     │  A. Medya: image/video/audio → upload_media(+chunk) → add_asset   │
                       │  B. Shader: AGSL kod + params → install_shader (onaylı)           │
                       │  C. Şablon: proje JSON + asset eşlemesi → import_template         │
                       │  D. Plan: marker/preset op dizileri → add_marker + relay_ops      │
                       └───────────────────────────┬───────────────────────────────────────┘
                                                   ▼
        Ortak kapı: preview_ops (dry-run kare JPEG) → request_approval (yıkıcıda) → relay_ops/applyOps
                                                   ▼
   KÜTÜPHANELER      Efekt kütüphanesi (200 AGSL gömülü + EffectRunner) · Kullanıcı shader'ları
                     Şablon kütüphanesi (adlandırılmış backup namespace) · Marker/preset şeridi
                                                   ▼
   ÇIKIŞ HATTILARI   render_still (kapak kare) · export MP4 (sesli) → get_export_file (chunked)
                     get_op_log / get_backup (denetim ve yedek)
```

---

## 2. Kilometre taşları

### M1 — Op setini tamamlama (efor: S-M · bağımlılık yok)
**Amaç:** AI'ın ve UI'ın tüm veri modelini op'larla yönetebilmesi.

| İş | Dosya | Not |
|---|---|---|
| `set_speed {track_id, clip_id, base?, ramp_keyframes?}` | her iki `OpExecutor.kt` | ramp `Invariants`'ta doğrulanır (zamanlar klip içinde) |
| `move` + `target_track_id?` | her iki `OpExecutor.kt` | hedef track'te çakışma kontrolü; kaynak track'ten çıkar |
| `add_marker {time_ms, label, color?}` / `remove_marker {marker_id}` | her iki `OpExecutor.kt` | `markers` dizisi şemada zaten var |
| `remove_asset {asset_id}` | her iki `OpExecutor.kt` | guard: o asset'i kullanan klip varsa `ASSET_IN_USE` |
| `set_transition` `effect_id:"none"` temizliği | her iki `OpExecutor.kt` | alanı siler; kayıt bırakmaz |
| Testler | `validation/TestMain.kt` | her yeni op için mutlu + ihlal yolu |

**Kabul kriteri:** JVM testleri yeşil; AI `relay_ops` ile hız rampası + track'ler arası taşıma + marker bırakma akışını tek batch'te yapabilir.

### M2 — Ajanın güvenli görerek çalışma kapısı (efor: M)
**Amaç:** Özgürlüğün ön koşulu: gör → doğrula → gerekirse onay al → uygula.

1. **`preview_ops`** — Worker MCP aracı `{ops[], times[≤4], max_size}`; native `bridgeRequest("preview_ops")`: `OpExecutor`'ı **temp dizinde** mevcut state ile örnekler, ops uygular (invariants dahil), `renderFrame` JPEG döndürür, temp'i siler. Commit **yok**. Hata: invariants ihlali ajan'a kodla döner — ajan kendi hatasını gören REPL kazanır.
2. **`request_approval {summary_tr, op_types, affected}`** — DO'dan telefona kart; yanıt `correlation_id` ile akışa döner; 60 sn zaman aşımı = red. Native `applyOps`'a `approval_token` opsiyonu: yıkıcı paketler token'sız uygulanamaz (eşik: `delete>5` veya `apply_project_patch` veya `restore`).
3. **`render_still {time_ms, width≤2160}`** — tek yüksek çözünürlüklü kare (kapak/thumbnail üretimi için; S6).
4. **`get_media` çoklu kare** — `times[]` opsiyonu (S1 round-trip azaltma).
5. **`restore_backup {version}`** — onay zorunlu; worker `POST /restore` + native. Şablon yüklemenin de temeli (M4).
6. **`get_op_log {since_seq}`** — delta okuma (S7 QA).

**Kabul kriteri:** Ajan: op paketi yaz → `preview_ops` ile 4 kare gör → invariants hatasını düzelt → onaylı silme → `get_op_log` ile zincir doğrula. Bu döngü Arena'da uçtan uca demo edilebilir.

### M3 — Efekt kütüphanesini cihaza açmak (efor: L)
**Amaç:** Kütüphanenin %97'si (194/200) görsel olarak ölsün diye bekliyor; ayrıca çekirdek filtre paketi yok.

1. **Pişirme hattı:** `catalog/importer` → her manifest için AGSL üret (gl-transitions resmî çevirisi) → `app/android/app/src/main/assets/shaders/<id>.agsl` (~200 dosya, ~1 MB) + `assets/catalog/shader_index.json` (id → dosya, min_sdk, param listesi). Preview PNG'leri `render_previews.mjs` hattından 200×~10 KB (UI tarayıcıya görsellik).
2. **`EffectRunner`** (RenderEngine içi): `clip.effects` dizisini okur → id → RuntimeShader yükle (cache) → manifest param'larına göre uniform kur (**her param `KeyframeEvaluator.property` ile keyframe'li değerlenir**) → `Paint.shader`. Geçiş için ikinci bitmap `BitmapShader` uniform'u.
3. **Çekirdek filtre paketi** (kategoride ilk filter girişi): BrightnessContrast, Saturation, Temperature, Vignette, Grain, Sharpen — 6 AGSL + manifest; `set_effect {category: filter}` clip-level.
4. **Android <13:** katalog efektleri `min_sdk 33` → cihazda uygulanamazsa "desteklenmez" durumu; 6 gömülü Canvas yaklaşması aynen kalır.
5. **UI:** efekt tarayıcısına preview PNG + "cihazda ✓" etiketi; param paneli (manifest `params` → slider/renk seçici, keyframeable işaretli).

**Kabul kriteri:** AI `search_effects(mood:sinematik)` → `get_effect` → `relay_ops(set_effect + set_effect_param + keyframe)` → cihazda gerçek shader görüntüsü; `verify_parity` eşliği korunur.

### M4 — Şablon kütüphanesi ve proje aktarma özgürlüğü (efor: M)
**Amaç:** AI'ın (veya insanın) bir projeyi **paket olarak** dışarı/içeri taşıması.

1. **Template Bundle formatı** (dokümante edilir): `{template: project.json, assets: [{slot_id, name, mime, sha256, size}]}` — medya URI'siz, sadece slot'lar. AI: (a) `upload_media {add_to_timeline:false}` ile slot medyalarını yükler → dönen `asset_id`'leri eşler, (b) `import_template {project_json, asset_map}` ile uygular (onaylı; `apply_project_patch` + asset id'lerinin yeniden yazılması). Böylece **herhangi bir kaynaktan gelen proje tanımı** (editly-vari spec, AI üretimi storyboard) ClipMcp projesine dönüşür.
2. **Şablon kütüphanesi = adlandırılmış backup namespace:** `save_template {name, note?}` (backup kaydına isim + tip alanı), `list_templates`, `load_template {name}` (restore yolu, onaylı). Altyapı: mevcut DO backup saklama + `kind: "template"`.
3. **UI:** AI/Köprü panelinde şablon listesi + "yükle" kartları; onay akışı M2'den.
4. **Çıktı özgürlüğü:** `get_export_file {job_id}` → `startDownload` ile exports dosyasından chunked okuma (64 KB, hash'li); `get_media {mode:"raw"}` ile aynı mekanizma. AI artık bitmiş MP4'ü kendi sandbox'ına alıp YouTube/paketleme hattına sokabilir.

**Kabul kriteri:** AI bir "reklam şablonu" üretir (JSON + 2 medya) → import → parametre varyantları → export → MP4'ü geri alır → şablonu `save_template` ile saklar; insan listeden tek dokunuşla yükler.

### M5 — Kullanıcı shader laboratuvarı (efor: M · M3 EffectRunner'a bağımlı)
**Amaç:** S3'ün resmî hali — AI kendi AGSL'ini yazar, cihazda test eder, kalıcı kütüphaneye onayla girer.

1. **`install_shader {id, name_tr, category, agsl, params[], min_sdk=33}`** — guardrail'ler: kaynak ≤16 KB, uniform adları manifest `params` ile birebir, `main()` imzası kontrolü, kullanıcı başına kota 50, kalıcılık **onay kartıyla** → `assets/usershaders/<id>.agsl` + `usershader_index.json`.
2. **`list_user_shaders` / `remove_user_shader`** (remove onaylı).
3. **Döngü:** AI yaz → install → `preview_ops` 4 kare → hata/düzelt → kabul → insan onayı → `set_effect` normal akışta. Derleyici hatası RuntimeShader yükleme istisnasından ajan'a kod olarak döner.
4. `capabilities.agsl: bool` — cihaz desteklemiyorsa araçlar `UNSUPPORTED_DEVICE` döner.

**Kabul kriteri:** Arena'da canlı demo: "eski film efekti yaz" → 2-3 iterasyon → cihazda grain+vinyet+çizgiler görüntüsü → onay → kütüphanede kalıcı.

### M6 — Sesli export ve cihaz doğrulaması (efor: M-L)
**Amaç:** Ürünsel kritik: çıktıda ses; ve her şeyin gerçek cihazda kanıtı.

1. **Export ses mix:** `MediaExtractor` decode → PCM mix (klip aralığına göre; `volume` + `set_volume_keyframe` çarpanı) → AAC → muxer 2. track. Hız rampalı kliplerin gömülü sesi bu fazda sessize alınır (dokümante sınır).
2. **Önizleme ses iyileştirme:** volume keyframe'i JS oynatma döngüsünde değerlendirilir (`previewAudio` volume param'ı canlı güncellenir — küçük native ekleme).
3. **APK v4:** `npm run apk` → imza → `apksigner verify` → Drive teslimi; **cihaz testi listesi:** gesture timeline (sürükle/trim/pinch), 200 efekt görselleri, kullanıcı shader döngüsü, sesli export, onay kartı akışı, şablon import.

---

## 3. Yeni MCP araç yüzeyi (özet şemalar)

| Araç | Girdi (özet) | Çıktı | Onay? | Faz |
|---|---|---|---|---|
| `preview_ops` | ops[], times≤4, max_size | {frames: jpeg_base64[], version_dry} | hayır | M2 |
| `request_approval` | summary_tr, op_types, affected | {approved: bool, correlation_id} | — (kart kendisi) | M2 |
| `render_still` | time_ms, width≤2160 | jpeg_base64 | hayır | M2 |
| `get_media` genişletme | times[] (çoklu kare) | frames[] | hayır | M2 |
| `restore_backup` | version | {restored_version} | **evet** | M2 |
| `get_op_log` genişletme | since_seq | delta satırları | hayır | M2 |
| `install_shader` | id, name_tr, agsl, params[], min_sdk | {installed} | **evet** | M5 |
| `list_user_shaders` / `remove_user_shader` | — / id | liste / {removed} | remove: evet | M5 |
| `save_template` / `list_templates` / `load_template` | name, note / — / name | {saved} / liste / {project} | load: evet | M4 |
| `import_template` | project_json, asset_map | {version} | **evet** | M4 |
| `get_export_file` | job_id | transfer metadata (chunked) | hayır | M4 |

Yeni op'lar (M1): `set_speed`, `move{target_track_id?}`, `add_marker`, `remove_marker`, `remove_asset`, `set_transition none`.

## 4. Güvenlik ve sınırlar (kotasız özgürlük yok)

- **Onay eşikleri (varsayılan):** `delete` > 5 op; `apply_project_patch`; `restore_backup`; `load/import_template`; `install_shader` (kalıcılık); `remove_user_shader`; `remove_asset` kullanımda.
- **Shader:** 16 KB kaynak, 50 kullanıcı shader'ı, uniform manifest eşleşmesi, AGSL sandbox garantisi (I/O yok), `min_sdk 33`.
- **Medya:** 100 MB/dosya, 64 KB parça, 15 dk TTL (uzatma: her chunk `lastAccess` günceller — mevcut davranış), SHA-256 doğrulama, medya telefondan ancak açık `mode:"raw"` ile çıkar.
- **Kare/çözünürlük:** dry-run ≤4 kare ve ≤640; `render_still` ≤2160 tek kare; parite ölçümü değişmez.
- **Token:** tek ortak token, kural aynen; rate limit worker'da (var olan) korunur.

## 5. Test matrisi

| Katman | Ne test edilir | Nerede |
|---|---|---|
| JVM Kotlin | M1 op'ları (mutlu + invariant ihlalleri), split+marker+speed etkileşimi, template asset_map yeniden yazımı | `validation/TestMain.kt` |
| Worker node:test | preview_ops doğrulama, approval correlation, template namespace, get_export_file chunking, since_seq | `cloudflare/test/worker.test.js` |
| Jest mobil | Şablon kartları, onay kartı, efekt tarayıcı PNG/etiket, export dosya butonu | `app/__tests__/App.test.tsx` |
| Cihaz (M6) | gesture hissiyatı, 200 shader görseli, kullanıcı shader döngüsü, sesli MP4, onay akışı | fiziksel telefon |
| Parite | preview = export eşliği her fazda `verify_parity` ile | hem mobil hem worker |

## 6. Sıra ve bağımlılık grafiği

```
M1 (op'lar) ──► M2 (preview/approval) ──► M4 (şablon + çıktı özgürlüğü)
                    │
                    └──► M3 (AGSL gömme + EffectRunner) ──► M5 (shader lab) ──► M6 (sesli export + cihaz)
```

- **Hızlı değer:** M1+M2 (~1-2 oturum): ajan bugün yapılamayan her şeyi yapar hale gelir.
- **Ürünü değiştiren:** M3+M5: 200 efekt + "kendi shader'ını yazan ajan".
- **Yayın kapatan:** M6: sesli MP4 + APK v4 cihaz kanıtı.

Her faz kendi commit serisiyle, yeşil CI ile ve README güncellemesiyle kapanır; APK gerektiren fazlar (M3+) sonunda M6 cihaz doğrulamasına bağlanır.
