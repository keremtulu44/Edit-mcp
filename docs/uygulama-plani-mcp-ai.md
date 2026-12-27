# MCP AI Uygulama Planı — Özgür ama Sistematik Köprü

Tarih: 2026-12-27 · Dal: `arena/cd76dbfd-edit-mcp` · Üst dokümanlar: `docs/ajan-senaryolari.md`, `docs/plan-kutuphane-ve-ai-ozgurlugu.md`.

**Uygulama durumu:**

| WP | Durum | Kanıt |
|---|---|---|
| WP-1 op tamamlama | ✅ tamam | JVM: OPS_SET_SPEED/MOVE_CROSSTRACK/MARKER/ASSET_GUARD/REMOVE_ASSET/TRANSITION_NONE + HASH_CHAIN |
| WP-2 preview_ops | ✅ tamam (native + worker) | worker 16/16; cihaz render doğrulaması M6 listesinde |
| WP-3 onay köprüsü | ✅ tamam | Jest: APPROVAL_REQUIRED koruması + kart approve/reject correlation; DO 120 sn penceresi testli |
| WP-4 çıkış özgürlüğü | ✅ tamam (native + worker) | render_still/get_export_file/parse since_seq; cihaz doğrulaması M6 |
| WP-5 şablon kütüphanesi | ✅ tamam | JVM TEMPLATE_IMPORT + worker şablon CRUD testleri + Jest onay akışı; commit a3bcbac |
| WP-6 efekt pişirme | ✅ çekirdek (M3 cihaz adımı hariç) | EffectRunner (clip.effects okuma, Android 13+ AGSL) + 6 çekirdek filtre + shader_index; JVM SHADER_INDEX=OK + TYPECHECK; 501 SkSL toplu pişirme plan 6.1'de bekliyor |
| WP-7 shader lab | ✅ tamam (canlı demo M6) | install/list/remove_user_shader (kota 50, uniform↔params, SHADER_QUOTA) + worker 3 araç + Jest onay akışı; Arena canlı demo cihaz fazında |
| WP-8 sertleştirme | ◐ kısmi | hata kodu eşlemesi + capabilities (bridge_tools=4, agsl, device_model, user_shader_quota) tamam; rate limit WP-8.2 bekliyor |
| WP-9 | ✅ sesli export (L2 token opsiyonel bekliyor) | AudioMixer (MediaExtractor→mono 44.1k PCM mixdown, volume keyframe) + ExportJob AAC kanalı (prime→addTrack→start sırası güvenli); TYPECHECK kanıtı; cihaz ses doğrulaması M6 |

**Bu doküman ne:** Stratejik plandaki M1–M6'nın **uygulama seviyesine indirilmiş** hali. Her iş paketi (WP) için: dokunulacak dosyalar, fonksiyon imzaları, JSON şemaları, doğrulama kuralları, hata kodları, test listesi ve "bitti" kriteri. Amaç: herhangi bir oturumda (bu ajan ya da başka bir ajan) planı açıp sırayla uygulayabilmek.

**Hedef sistematik — özgürlüğü taşıyan 9 mekanizma:**

| # | Mekanizma | Sağladığı özgürlük | Sağladığı düzen |
|---|---|---|---|
| 1 | Tek op kapısı (`OpExecutor.applyOps`) + hash zinciri | AI istediği değişimi yapsın | Deterministik replay, denetim |
| 2 | `base_version` iyimser kilidi | Paralel AI + insan | Çakışma çatışması yerine `VERSION_CONFLICT` |
| 3 | `preview_ops` dry-run | AI görerek iterasyon | Commit yok, temp instance, sınırlı kare |
| 4 | Onay eşikleri | AI yıkıcı iş de yapabilsin | Telefon kartı, correlation, zaman aşımı=red |
| 5 | `bridge_tools` sürüm müzakeresi | Yeni araçlar kırılmadan | Yetenek düşüşü graceful |
| 6 | Kotalar + TTL + SHA-256 | 100 MB'a kadar serbest medya | Şeffaf limitler, hash doğrulama |
| 7 | Şablon/backup namespace | Proje paketi gir-çıkar | Versiyonlu, geri yüklenebilir |
| 8 | Shader guardrail'leri | AI kendi AGSL'ini yazar | Boyut/uniform/SDK kontrolü, onaylı kalıcılık |
| 9 | Tek hata kodu kaydı | AI hataları programatik okur | `bridgeErrorStatus` tek eşleme |

---

## 0. Protokol sözleşmesi (değişmez)

- **Taşıma:** `POST /mcp` (JSON-RPC 2.0, `tools/list`, `tools/call`) + `GET /ws` (telefon). AI ↔ Worker HTTP; Worker ↔ DO internal fetch; DO ↔ Telefon WS.
- **Correlation:** DO `/relay` `correlation_id` üretir; telefon `{type:'op_result'|'request_result', correlation_id, result}` ile döner; zaman aşımı `RELAY_TIMEOUT_MS` (vars. 25 sn, üst sınır 60). **Yeni:** onay kartı bu mekanizmayı aynen kullanır — telefon tarafında `request_result` ancak kullanıcı kararından sonra döner, bu yüzden onaylı aksiyonlar için relay timeout 120 sn'ye çekilir (DO, `action==='request_approval'` veya onay işaretli aksiyonlarda).
- **Idempotency:** Yazmalar `base_version` ile koşullu; aynı paket iki kez uygulanırsa ikincisi `VERSION_CONFLICT` verir → AI `get_project` + yeniden base ile tekrarlar (standart döngü).
- **Sürüm müzakeresi:** `get_capabilities`'e `bridge_tools: <int>` eklenir. AI < aradığı sürüm görürse o aracı çağırmaz; worker `UNKNOWN_TOOL` dönerse AI capabilities'i tazeleyip düşer.
- **Hata biçimi:** `{error: CODE}` + HTTP durumu `bridgeErrorStatus` ile. Yeni kodlar §8 kaydına eklenir.

---

## 1. WP-1 — Op setini tamamlama (M1)

**Dosyalar:** `app/android/.../engine/OpExecutor.kt` **ve** `app/Kotlin_Motor/OpExecutor.kt` (her değişiklik ikisine), `validation/TestMain.kt`.

**1.1 `set_speed`**
```json
{"type":"set_speed","track_id":"track_v1","clip_id":"clip_a",
 "base":1.25,"ramp_keyframes":[{"time_ms":0,"value":1.0,"easing":"linear"},
 {"time_ms":1500,"value":0.3,"easing":"ease-in-out"},{"time_ms":3000,"value":2.0}]}
```
- Davranış: `speed.base` ve/veya `speed.ramp_keyframes` yazılır; `ramp_keyframes` op'ta verildiyse mevcudun üstüne **eklenmez, değiştirilir**. `time_ms` aralığı [0, duration_ms] dışındaysa `BAD_REQUEST`; `value` ≤0 ise `BAD_REQUEST`. En az biri (`base`|`ramp_keyframes`) yoksa `BAD_REQUEST`.
- Test: rampa ile `KeyframeEvaluator.sourceTime` monoton ve `source_out` sınırını aşmıyor; negatif hız reddi; invariantlar bozulmuyor.

**1.2 `move` cross-track**
```json
{"type":"move","track_id":"track_v1","clip_id":"clip_a","timeline_start_ms":4200,"target_track_id":"track_o1"}
```
- Davranış: `target_track_id` varsa klip nesnesi kaynak diziden çıkarılıp hedefe eklenir (add_clip'in sıralama adımı kopyalanır); yoksa mevcut davranış. Hedef track yoksa `NOT_FOUND`; hedefte çakışma (invariants) ihlalinde paket zaten topluca reddedilir.
- Test: overlay'e taşıma + çakışma reddi; aynı track move'un geriye dönük uyumu.

**1.3 `add_marker` / `remove_marker`**
```json
{"type":"add_marker","time_ms":2500,"label":"beat-1","color":"#FFB64D"}
{"type":"remove_marker","marker_id":"<dönen id>"}
```
- `add_marker` deterministik id üretir: `m_<seq>` (seq = mevcut markers uzunluğu + çakışma döngüsü; **UUID yasak** — replay determinizmi). `time_ms` <0 → `BAD_REQUEST`; `label` ≤80 karakter. `remove_marker` bulunamazsa `NOT_FOUND` yerine sessiz `ok` (idempotent silme) — **karar:** sessiz, ajan tekrar çağırabilir.
- Test: marker ekle/sil/idempotent sil; `apply_project_patch` ile gelen markers korunur.

**1.4 `remove_asset`**
```json
{"type":"remove_asset","asset_id":"asset_demo_a"}
```
- Guard: herhangi bir klipte `asset_id` kullanılıyorsa `ASSET_IN_USE` (ajan önce klipleri siler). Demo asset'te çalışır.
- Test: kullanımda red + silme sonrası başarı.

**1.5 `set_transition` temizleme**
- `effect_id === "none"` → alanı tamamen sil (`transition_in`/`transition_out` remove). Mevcut `duration_ms:0` davranışı aynen kalır (geriye dönük).

**Bitti kriteri:** `npm run test:kotlin` yeşil (yeni 8+ test); her iki OpExecutor birebir senkron (diff ile kanıtlanır).

## 2. WP-2 — `preview_ops` dry-run (M2 çekirdeği)

**Dosyalar:** `EditorEngineModule.kt` (native action), `cloudflare/worker.js` (araç + validate), `cloudflare/test/worker.test.js`.

**Native (`bridgeRequest` yeni case):**
```kotlin
private fun previewOps(p: JSONObject): JSONObject {
    val tmp = File(rootDir, "preview_" + System.nanoTime())
    try {
        tmp.mkdirs()
        File(tmp, "project.json").writeText(Canonical.stringOf(executor.state()))
        File(tmp, "op_log.jsonl").writeText("") // OpExecutor init boş log toleranslı olmalı (kontrol et; gerekirse opsiyonel log parametresi)
        val preview = OpExecutor(tmp)
        preview.applyOps(JSONObject().put("base_version", preview.version())
            .put("source", "ajan").put("ops", p.getJSONArray("ops")))
        val times = p.getJSONArray("times")
        val frames = frames(times, p.optDouble("max_size", 480.0), "jpeg") // mevcut fonksiyon, executor yerine preview'la
        return JSONObject().put("version_dry", preview.version())
            .put("state_hash_dry", Canonical.hash(preview.state()))
            .put("applied", p.getJSONArray("ops").length()).put("frames", frames.get("frames"))
    } finally { tmp.deleteRecursively() }
}
```
- Not: `frames()` şu an `executor.state()`'i doğrudan kullanıyor — refactor: `frames(previewExecutor, times, maxSize, format)` parametresi ekle (eski çağrılar `executor` ile devam eder).
- **Zaman aşımı koruması:** toplu op sayısı ≤100 (worker zaten op için sınırlı; preview aynı sınıf).
- Invariants ihlali → `OpException(INVARIANT_VIOLATION, detay)` ajan'a kod olarak döner → **ajan kendi hatasını okuyup düzeltir**.

**Worker:** yeni araç tanımı + validate:
```
preview_ops: {ops: array ≤100, times: array 1..4 (0..86400000), max_size: 64..640 default 480}
```
- `actionNames` setine ekle; `validate('preview_ops', b)` op paketi kuralları `relay_ops` ile aynı paylaşılmış fonksiyona çekilir.
- **Örnek MCP çağrısı:**
```json
{"method":"tools/call","params":{"name":"preview_ops","arguments":{
  "ops":[{"type":"set_transition","track_id":"track_v1","clip_id":"clip_b","effect_id":"FadeColor","duration_ms":800,"when":"in"}],
  "times":[1500,3400,4200,5000],"max_size":480}}}
```
- Yanıt: `{version_dry, state_hash_dry, applied, frames:[{time_ms, jpeg_base64,...}]}`.

**Test:** worker validate (4 kare sınırı, ops sınırı); native tarafı cihazda doğrulanır (M6 listesi).

**Bitti kriteri:** AI Arena'da: op paketi → 4 kare JPEG → invariant ihlalinde hatayı görüp düzeltme döngüsü — tek oturumda demo.

## 3. WP-3 — Onay köprüsü (M2)

**Dosyalar:** `app/App.tsx` (WS handler + onay kartı), `cloudflare/worker.js` (araç + timeout), `cloudflare/durable_object.js` (onaylı relay timeout), testler.

**Akış (sıfır yeni protokol — mevcut correlation):**
1. AI: `request_approval {summary_tr, op_types, affected_count, action?"relay_ops", pending_ops?}` — worker bu çağrıyı telefona request olarak yollar.
2. Telefon `executeBridgeMessage` öncesi: `action === 'request_approval'` → `Alert.alert('Onay Gerekli', summary, [Reddet, Onayla])` → karar sonrası `{approved: boolean}` ile `request_result` döner.
3. AI onaysa `relay_ops` gönderir; telefon **uygulama öncesi** ikinci katman: `mutatesProject(msg)` ve paket eşik aşıyorsa (`delete` op sayısı >5 veya `apply_project_patch` içeriyor) ve AI `approval_token` vermemişse → op reddedilir (`APPROVAL_REQUIRED`), ajan kart akışından token alıp pakete `approval_token` alanını ekler. Native `applyOps` token'ı doğrulamaz (v1); **L2 sertleştirme (opsiyonel WP-9):** token native'de doğrulanır.
- **Eşik sabitleri** `app/bridge.ts`'te: `APPROVAL_DELETE_THRESHOLD = 5`, `APPROVAL_REQUIRES = ['apply_project_patch']`.
- DO: onay işaretli aksiyonlarda timeout 120 sn (`request_approval` + `approval: true` payload bayrağıyla).
- Zaman aşımı/red: `{approved: false, reason: 'timeout'|'user_rejected'}`.

**UI:** köprü panelinde "Bekleyen onay yok / Onay bekleniyor…" satırı + son karar geçmişi (2 satır).

**Test:** Jest — fake socket ile onay akışı (kart resolve → op gönderilir; red → gönderilmez); worker validate.

**Bitti kriteri:** Arena'da canlı: "100 klipi sil" → telefonda kart → kullanıcı reddi → AI red kodunu görür.

## 4. WP-4 — Çıkış özgürlüğü: `render_still` + `get_export_file` + delta log (M2)

**Native:**
- `render_still {time_ms, width ≤2160}`: proje ayar çözünürlüğüne orana göre yükseklik hesapla → `engine.renderFrame(state, t, w, h)` → JPEG q90 base64. Kare başına bellek koruması: width 2160'ta ARGB bitmap ≈ 2160×1215×4 ≈ 10 MB — kabul; `finally bmp.recycle()`.
- `get_export_file {job_id}`: `jobs[job_id]` yok → `NOT_FOUND`; `state !== 'done'` → `EXPORT_NOT_DONE`; yol `exportsDir` dışındaysa `MEDIA_UNAVAILABLE`; `transfers.startDownload(job_id, "export_$job_id.mp4", "video/mp4") { FileInputStream(outputPath) }` → mevcut `get_media_chunk` ile chunked okuma (transfer TTL 15 dk yeterli; ajan `done` görünce çeker).
- `get_op_log {since_seq}`: `logFile.readLines().dropWhile { JSONObject(it).optInt("seq",0) <= since_seq }`.

**Worker araçları:** `render_still {time_ms, width≤2160 default 1280}`, `get_export_file {job_id}` (dönen transfer_id ile ajan mevcut `get_media_chunk`'ı kullanır), `get_op_log` şemasına `since_seq` opsiyonu.

**Test:** worker validate; Jest yok (native); cihaz listesi M6.

**Bitti kriteri:** AI: export başlat → durum yokla → dosyayı 64 KB parçalarla sandbox'a indir → sha256 doğrula. Kapak karesi: 2160px JPEG.

## 5. WP-5 — Şablon kütüphanesi + `import_template` (M4)

**DO (`durable_object.js`):**
- Kayıt: `template:{project}:{name}` → `{kind:'template', project_id, name, note, project_json, version, asset_slots:[{asset_id,name,mime,size}], saved_at}`; indeks `templates:{project}` (ad dizisi).
- `POST /template/save` (body: snapshot + name + note; backup validasyonu aynen — hash zincir kontrolü), `GET /template/{name}?project_id=`, `GET /templates?project_id=` (liste), `POST /template/delete` (onaylı; adı siler).
- Çakışma: aynı isim → üzerine yaz (versiyonlu değil; not alanına tarih) — **karar:** şablonlar tek sürüm, proje backup'ları çok sürüm.

**Worker araçları:** `save_template {name ≤48, note?}` (relay: snapshot akışı `backup_project` gibi), `list_templates`, `load_template {name}`, `import_template {project_json, asset_map}`.

**Native `import_template`:**
1. Onay kartı (WP-3, `APPROVAL_REQUIRES`'e ekle).
2. `asset_map` (slot asset_id → gerçek asset_id) doğrula: hedef asset'ler projede var (`UNKNOWN_ASSET`).
3. Proje JSON'unda asset_id'leri belirleyici yeniden yaz (derin yürüyüş; `assets` dizisi template'te slot listesine indirgenir → cihaz projenin `assets`'ine birleştirilir).
4. `apply_project_patch` yoluyla uygula (invariants otomatik).

**Bitti kriteri:** AI: 2 medya yükle (add_to_timeline:false) → şablon JSON + asset_map ile import → invariants geçer → `save_template` → `list_templates`'te görünür → insan AI panelinden `load_template`.

## 6. WP-6 — Efekt pişirme + EffectRunner (M3)

**6.1 Pişirme (`catalog/importer/glt_importer.py` uzatma + `scripts/bake-agsl.mjs` yeni):**
- Girdi: `catalog/catalog/manifests.json` + `catalog/sksl/*.sksl` (501) → hedef: her manifest için AGSL (gl-transitions resmî çevirisi/çeviri aracı kuralları) → `app/android/app/src/main/assets/shaders/catalog/<id>.agsl` + `app/android/app/src/main/assets/catalog/shader_index.json`:
```json
{"glt_block_slide":{"file":"shaders/catalog/glt_block_slide.agsl","min_sdk":33,
 "params":[{"name":"grid","type":"float","default":10.0,"min":1,"max":50}],...}}
```
- CI adımı: pişirme determinizmi (aynı girdi → aynı dosya; hash karşılaştırma testi). APK boyutu bütçesi: ≤2 MB (rapor CI çıktısında).

**6.2 `EffectRunner` (`RenderEngine.kt` içi yeni dosya `EffectRunner.kt`):**
- `load(id): RuntimeShader?` — LRU cache (8 shader), asset okuma; Android <13 → null.
- `apply(canvas, clip, effects[], progress, secondBitmap)`: her effect instance için:
  - uniform kurulum: `shader.setInput(name, ...)` — param değeri **`KeyframeEvaluator.property(clip, "effect.<instance_id>.<param>", local, default)`** (keyframe'li!);
  - geçiş: `u` progress uniform'u + ikinci bitmap `BitmapShader` uniform'u;
  - tek klip efekti: clip bitmap'i shader'la yeniden çiz.
- RenderEngine: `clip.effects` dizisini okumaya başlar (M3'ten önce okumuyordu); 6 gömülü Canvas geçişi <13'te aynen.
- Parite: `verify_parity` eşiği AGSL yolda da geçmeli (preview=export aynı `renderFrame`).

**6.3 Çekirdek filtre paketi:** `filter_brightnesscontrast`, `filter_saturation`, `filter_temperature`, `filter_vignette`, `filter_grain`, `filter_sharpen` — 6 AGSL elle yazılır + manifest'e `category:"filter"` kayıtları (importer dışı, elle denetlenmiş).

**Bitti kriteri:** cihazda: `relay_ops(set_effect glt_whirl + params)` → görsel; preview=export; APK boyut raporu CI'da.

## 7. WP-7 — Kullanıcı shader laboratuvarı (M5, WP-6 bağımlı)

**Native:**
- `install_shader {id, name_tr, category, agsl, params[], min_sdk}`:
  - Guardrail: `id` regex `^[a-z0-9][a-z0-9_.-]{2,48}$` ve `user_` öneki zorunlu (ajan vermezse otomatik eklenir); kaynak UTF-8 ≤16384 bayt (`SHADER_TOO_LARGE`); AGSL derleme kontrolü `RuntimeShader(source)` dene → istisna `SHADER_COMPILE_ERROR:<mesaj>`; uniform adları regex `uniform\s+\w+\s+(\w+)` ile çıkarılır, manifest params ⊆ uniformlar (`UNIFORM_MISMATCH`); kota 50 (`SHADER_QUOTA`).
  - Kalıcı yazma: `filesDir/usershaders/<id>.agsl` + `usershader_index.json` — **onay kartı zorunlu** (WP-3).
- `list_user_shaders`, `remove_user_shader {id}` (onaylı; dosya + index güncelle).
- EffectRunner: id `user_...` → usershader_index'ten yükle.

**Worker araçları:** dördü de `actionNames` + validate (boyut = base64 uzunluğu ≤16384*4/3+pad).

**Bitti kriteri:** Arena canlı demo: "grain+vinyet shader yaz" → install → compile hatası varsa düzelt → `preview_ops` 4 kare → insan onayı → `set_effect user_grain_vignette` → kütüphanede kalıcı.

## 8. WP-8 — Sistematiğin sertleştirmesi (her faz boyunca)

1. **Hata kodu kaydı** (yeni kodlar): `APPROVAL_REQUIRED` (401), `APPROVAL_TIMEOUT` (504), `ASSET_IN_USE` (409), `UNKNOWN_ASSET` (404), `SHADER_TOO_LARGE` (413), `SHADER_COMPILE_ERROR` (400), `UNIFORM_MISMATCH` (400), `SHADER_QUOTA` (429), `EXPORT_NOT_DONE` (409), `UNSUPPORTED_DEVICE` (501), `TEMPLATE_NOT_FOUND` (404), `RATE_LIMITED` (429) → `bridgeErrorStatus` güncellenir.
2. **Rate limit (worker):** DO `rate:{ip_hash}:{minute}` sayaç — dakikada 120 tools/call; aşım `RATE_LIMITED`. IP hash (SHA-256 ilk 12 hex) — loga ham IP yazılmaz.
3. **Capabilities genişletme:** `bridge_tools:2 → 3 → 4` (WP-2/3: 2; WP-4/5: 3; WP-6/7: 4), `agsl: bool`, `ms_per_frame_480`, `device_model`, `user_shader_quota`.
4. **Telefon uyumluluğu:** eski APK + yeni worker: worker sadece araç listesinde yeni adları gösterir; telefon bilinmeyen action → `UNKNOWN_ACTION` → worker `501` map'lenir; AI bu durumda feature'ı devre dışı bırakır (kural: araç çağrısı öncesi `bridge_tools` kontrolü).
5. **Gözlemlenebilirlik:** `/health`'e `tools: N`, `preview_calls_last_hour` (DO sayaç), `approvals_pending` alanları.

## 9. WP-9 — Opsiyonel sertleştirme (L2, sonraki iterasyon)

- `approval_token` doğrulaması native `applyOps`'te (DO üretir, telefon doğrular — tek kullanımlık, 5 dk TTL).
- `install_shader` için kullanıcı shader'ı imzalı katalog (repoya PR yolu).
- Export ses (M6) ayrı WP: `MediaExtractor` PCM mix + AAC + 2. track mux — motor dosyası `ExportJob.kt` uzatması, UI dokunulmaz.

## 10. Uygulama sırası (commit/oturum kesitleri)

| Oturum | WP | Çıktı | Test kapısı |
|---|---|---|---|
| 1 | WP-1 | op seti tam | JVM yeşil |
| 1–2 | WP-2 + WP-8(1,3) | preview_ops + kodlar + capabilities | worker node:test + Arena demo |
| 2 | WP-3 | onay kartı | Jest + Arena demo (red akışı) |
| 3 | WP-4 | render_still + get_export_file + delta | worker + Arena (dosya indirme) |
| 3–4 | WP-5 | şablon kütüphanesi + import | node:test + Jest + Arena |
| 4–5 | WP-6 | 200 AGSL + EffectRunner + filtre paketi | CI bake determinizmi + cihaz |
| 5 | WP-7 | shader lab | Arena canlı (yaz→kur→gör→onayla) |
| 6 | WP-9 | sesli export + L2 | cihaz |

## 11. Riskler ve geri alma

| Risk | Etki | Önlem |
|---|---|---|
| 200 shader'ın cihaz GPU davranışı farklılığı | görsel bozukluk | CI bake görsel diff (referans GLSL render vs cihaz karesi) + performance etiketiyle filtre |
| Preview belleği (640×4 kare) | OOM | kare sınırı 4, bitmap recycle, temp instance anlık |
| Onay akışı telefonda kapalı (app background) | AI bekler | DO timeout 120 sn → `APPROVAL_TIMEOUT` → AI alternatif önerir |
| Şablon asset_map uyuşmazlığı | import kırılır | `UNKNOWN_ASSET` net hatası; ajan önce upload sonra import |
| Eski APK/ yeni worker | araç 404 | `bridge_tools` müzakeresi + `UNKNOWN_TOOL` dokümante |
| Rate limit meşhur ajanı kısıtlar | UX | 120/dk geniş; 429 gövdesinde `retry_after_ms` |

## 12. Canlı demo betiği (her fazın kabul kanıtı)

```
initialize → tools/list (yeni araçları gör)
get_capabilities (bridge_tools, agsl)
preview_ops: set_transition paketi → 4 kare
relay_ops (onay eşiği altı) → get_project teyit
request_approval (delete>5) → kart → onay → relay_ops+approval_token
render_still 2160 → kapak karesi
start_export → get_export_status → get_export_file → chunk indirme → sha256
save_template / list_templates / load_template
install_shader (grain+vinyet) → preview_ops → set_effect user_*
get_op_log since_seq → hash zinciri sandbox doğrulaması
```
