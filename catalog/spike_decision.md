# Faz 0 — Taban Editör Spike Kararı (Dahab vs Montra)

Karar: **Taban = `@react-native-montra/core` (MIT)**, **preview=export desenini `@dahab-tech/react-native-media-editor` (MIT)'ten ödünç alırız.** İkisi de Media3 tabanlı ve FFmpeg kullanmıyor; bu Bölüm 2 ile tam uyumlu.

## Kanıtlar (kod üzerinden doğrulandı)

### Montra — neden taban
- `packages/core/android/.../HybridEngine.kt`: headless native motor, `probe`, `thumbnails`, `frameAt`, export session, `capabilities`, cache yönetimi. JS hot path yok.
- `TransformerExporter.kt`: `Media3 Transformer` + `Composition`, progress/cancel/hata eşlemesi, geçici dosya temizliği, `Looper` thread disiplini.
- `AGENTS.md`: *"engine is headless and driven by a plain serializable `EditProject`"*, *"preview must frame exactly what the export produces"*, *"No FFmpeg, no GPL/LGPL code"*, *"any app can add their own tools as plugins"*.
- `docs/internals/09_ui.md`: `EditorShell` + her `EditorTool` bir plugin → bizim çok katmanlı timeline/keyframe inspector'ımız kendi tool'umuz olarak takılabilir.
- Bakım: son commit **2026-12-20** (4 gün önce), CI/test/yarn workspaces mevcut.

### Dahab — neden referans
- `android/.../GradedPreviewView.kt`: yorum satırı birebir: *"ExoPlayer looping the trim range with the **SAME Media3 effects** the export uses"*. Ayrıca `setVideoEffects` yalnızca ilk `prepare()` öncesi çalıştığı için rebuild debounce'u var → Faz 3'te karşılaşacağımız gerçek tuzak.
- `BlendWashEffect.kt`: `GlEffect` + `BaseGlShaderProgram` ile W3C/Skia uyumlu blend modları; `VideoTrimmer.kt` içinde `RgbMatrix`, `SingleColorLut`, `OverlayEffect`, `Crop` kuruluyor.
- Eksik yanı: tek kliplik "editör modalı" yapısı; bizim çok track'li, keyframe'li, versiyonlu JSON graph ve ajan op'ları için çekirdek uygun değil. Son commit 2026-09-13.

## Faz 3 risk azaltma (erken doğrulama)
1. Önce **tek klip + tek transition shader + tek keyframe transform** için ortak `Effect list` üret: aynı liste hem ExoPlayer önizlemesine (`setVideoEffects`) hem `Transformer` export'a gider → "preview = export" paritesi mimari olarak garantilenir.
2. Media3'ün `GlEffect` zinciri yetersiz çıkarsa (Bölüm 9 riski), kompozisyon katmanını doğrudan Skia `RuntimeShader` (AGSL 13+) / SkSL surface üzerinde kurup sonucu `Transformer`'a besleriz. Bu karar **gerçek cihazda** Faz 3 spike'ında verilir; şimdiden varsayılmaz.
3. Android <13 için SkSL fallback, ≥13 için AGSL; gl-transitions'ın resmî çeviri araçları kullanılır.

## Çelişki bildirimi (Bölüm 10)
Plan "482 geçiş" diyor, güncel gl-transitions reponda **501** `.glsl` var (499 MIT + 2 BSD). Dedupe ve kalite filtresi aynen uygulanır; hedef aralık ~150–200 kaliteli efekt olarak korunur.
