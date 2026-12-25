# Faz 0 — Repo Denetimi ve Puan Tablosu

Tarih: 2026-12-24. Tüm lisanslar GitHub'dan **indirilen gerçek LICENSE/COPYING dosyalarından** okundu; README rozetleri tek başına kabul edilmedi. Ham dosyalar `phase0/audit/*_LICENSE.txt` altında saklanıyor.

Puanlar 1–5 arası: **Lisans** (izin netliği + attribution yükü), **Format** (manifest'e çevrilebilirlik), **Mobil performans** (telefonda çalışma uygunluğu), **Bakım** (son commit + aktiflik). Toplam /20.

| Repo | Doğrulanan Lisans (dosya) | Son Commit | L | F | M | B | Toplam | Karar |
|---|---|---|---:|---:|---:|---:|---:|---|
| `gl-transitions/gl-transitions` | MIT (499 dosya) + BSD-2 (1) + BSD-3 (1), kök `LICENSE` MIT; 501 `.glsl`, hepsinde `// License:` başlığı | 2026-12-23 | 5 | 5 | 4 | 5 | **19** | **ÇAPA importer — ALALLER** |
| `matteohcf/react-native-montra` | MIT (`master:LICENSE`, copyright 2026 Montra contributors) | 2026-12-20 | 5 | 5 | 5 | 5 | **20** | **Taban editör çekirdeği — SEÇİLDİ** |
| `Dahab-Tech/react-native-media-editor` | MIT (`master:LICENSE`, copyright 2026 DahabTech LLC) | 2026-09-13 | 5 | 4 | 5 | 4 | **18** | **Referans (preview=export GL deseni)** |
| `google-ai-edge/mediapipe` | Apache-2.0 (`master:LICENSE`) | bkz. not | 5 | 3 | 4 | 5 | **17** | **Faz 5: selfie segmentation (~0.5 MB)** |
| `slaycamera/luts` | CC BY 4.0 (`master:LICENSE`) + README attribution zorunlu (`slay — slaycamera.com`), 5 adet 33³ `.cube` + 5 önizleme | 2026-10-07 | 4 | 4 | 4 | 4 | **16** | **ALLOW — attribution alanı zorunlu** |
| `krazykira/VidEffects` | Apache-2.0 (`master:LICENSE`) | 2021-12-30 | 5 | 3 | 3 | 1 | **12** | İkincil aday (eski, 62 MB) |
| `wasabeef/android-gpuimage` | Kök dizinde **LICENSE dosyası YOK**; README §License: Apache-2.0, Copyright 2018 CyberAgent, Inc. | 2021-02-12 | 3 | 3 | 3 | 1 | **10** | **BEKLETEDE** — README tek başına yeterli değil; Apache başlıklı kaynak dosya / ayrı LICENSE doğrulaması gerekmeden kataloga girmez |
| `mifi/editly` | MIT (`master:LICENSE`) | 2025-02-20 | 5 | 4 | 1 | 3 | **13** | **SADECE REFERANS** (JSON spec fikri; Node/FFmpeg tabanlı) |
| `mltframework/shotcut` | GPL-3.0 (`master:COPYING`) | — | 1 | 3 | 2 | 4 | **10** | **REFERANS ONLY** — taksonomi/metadata; APK'ya girmez |
| `PeterL1n/RobustVideoMatting` | GPL-3.0 (`master:LICENSE`) | — | 1 | 2 | 2 | 2 | **7** | **RED / APK'YA YOK** (opsiyonel cloud servis bile lisans incelemesi ister) |
| `FFmpeg/FFmpeg` | LGPL v2.1+ / GPL bileşenler (`master:LICENSE.md`) | — | 2 | — | — | 5 | — | **KULLANILMIYOR** (Bölüm 2 kesin kural) |
| `YahiaAngelo/Film-Luts` | `LICENSE` MIT dese de README §Disclaimer: *"maintainer does not claim ownership of the LUTs… might be subject to copyrights"* | 2024-03-07 | 1 | 3 | 3 | 2 | **9** | **RED** — planın derin audit koşulu sağlanmadı |
| `airbnb/lottie-android` | Apache-2.0 (`master:LICENSE`) | — | 5 | 3 | 4 | 4 | **16** | Opsiyonel (Faz 5+, audit sonrası) |
| `openai/whisper` | MIT (`master:LICENSE`) | — | 5 | 2 | 1 | 4 | **12** | Opsiyonel cloud transkript (edit motoru değil) |
| `ggerganov/whisper.cpp` | MIT (`master:LICENSE`) | — | 5 | 2 | 2 | 5 | **14** | Opsiyonel, yalnızca audit sonrası |

## Lisans kapısı (Bölüm 6 katı kural)
İzin verilen: `MIT`, `Apache-2.0`, `BSD-2/3`, `CC-BY 4.0` (attribution ile).
- **Girenler:** gl-transitions (MIT + 2 BSD), Montra (MIT), Dahab deseni (MIT), slaycamera LUT (CC BY 4.0 + attribution), MediaPipe (Apache-2.0).
- **Girmeyenler:** GPL-3.0 (Shotcut, RVM), FFmpeg (LGPL/GPL), Film-Luts (sahiplik belirsiz), wasabeef (dosya bazlı lisans doğrulaması tamamlanmadı).

## gl-transitions derin doğrulama (Faz 1 için kritik)
- `transitions/*.glsl`: **501 dosya**. Başlık dağılımı: **499 MIT**, **1 BSD 2 Clause** (`InvertedPageCurl.glsl`), **1 BSD 3 Clause** (`StereoViewer.glsl`). `Shockwave.glsl` başlığında baştaki boşluk nedeniyle ilk taramada kaçtı, elle doğrulandı: MIT.
- Repo **resmî AGSL ve SkSL çeviri araçlarını içeriyor**: `android/gl-transitions/src/main/kotlin/com/gltransitions/TransitionShader.kt` → `RuntimeShader(transition.agsl)` (Android 13+), `scripts/targets/build-sksl.mjs`, `packages/react-native-skia`. Yani GLSL→SkSL dönüşümünü sıfırdan yazmak gerekmiyor; Faz 1 importer'ı bu resmî çıktıları tüketecek.
- `README.md`: *"CI compiles every translation, renders SkSL/WGSL/Metal/AGSL and compares them with the GLSL original"* → önizleme kare üretimi için referens render altyapısı mevcut.
- Plan hedefi olan "482 geçişten ~150–200 kaliteli" sayısı, güncel repoda 501'e çıkmış durumda; dedupe + kalite filtresi aynen uygulanacak (Bölüm 11: çelişkiyi tek satırla bildir, planı değiştirme).

## Notlar
- Montra `AGENTS.md` içinde *"repo is private for now and will be released as MIT open source"* diyor; ancak kök `LICENSE` dosyası geçerli MIT metni ve npm paketleri MIT olarak yayımlanmış. RFC: depoya bağlı bağımsız ürünümüzde MIT attribution'ı korunacak.
- `wasabeef/android-gpuimage`: 87 Java filtre sınıfı var; README Apache-2.0 diyor fakat depoda LICENSE dosyası yok. Katı lisans kuralı gereği **onaylanmadan importer yazılmayacak**.
