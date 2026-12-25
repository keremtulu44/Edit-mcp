#!/usr/bin/env python3
"""gl-transitions adapter -> tek EffectManifest formatı (Bölüm 5).
Kaynak: repo'nun kendi build-catalog.mjs çıktısı + LICENSE başlıkları + resmî SkSL çıktıları.
FFmpeg kullanmaz; lisansı dosyadan doğrular; dedupe + kalite filtresi uygular.
"""
import json, re, hashlib, os, sys, unicodedata
from pathlib import Path
from collections import defaultdict

ROOT = Path("/home/user")
GLT = ROOT / "phase0/glt_probe"
CATALOG = ROOT / "phase0/phase1/glt_catalog.json"
SKSL = ROOT / "phase1/sksl"
SKSL_REPORT = ROOT / "phase1/sksl_report.json"
SCHEMA = ROOT / "phase0/manifest.schema.json"
OUT = ROOT / "phase1/catalog"
COMMIT = "938f483"  # git log -1 doğrulandı

# Tag -> (Türkçe anahtar kelime, ruh hali, amaç)
TAG_TR = {
    "fade": ("solma", "sakin", "giriş"), "slide": ("kaydırma", "enerjik", "geçiş"),
    "wipe": ("silme", "enerjik", "geçiş"), "zoom": ("yakınlaşma", "enerjik", "odak"),
    "blur": ("bulanıklık", "sakin", "atmosfer"), "glitch": ("bozulma", "futuristik", "atmosfer"),
    "pixel": ("piksel", "retro", "atmosfer"), "3d": ("3 boyut", "sinematik", "geçiş"),
    "fold": ("katlama", "doğal", "geçiş"), "cube": ("küp", "sinematik", "geçiş"),
    "door": ("kapı", "sinematik", "geçiş"), "curtain": ("perde", "dramatik", "geçiş"),
    "burn": ("yanma", "dramatik", "geçiş"), "dissolve": ("erime", "sakin", "geçiş"),
    "flash": ("parlama", "enerjik", "giriş"), "light": ("ışık", "parlak", "atmosfer"),
    "dark": ("karanlık", "karanlık", "atmosfer"), "water": ("su", "doğal", "atmosfer"),
    "wave": ("dalga", "sakin", "atmosfer"), "ripple": ("dalgalanma", "sakin", "atmosfer"),
    "radial": ("dairesel", "enerjik", "geçiş"), "linear": ("doğrusal", "sakin", "geçiş"),
    "circle": ("daire", "sakin", "geçiş"), "swirl": ("girdap", "enerjik", "geçiş"),
    "spin": ("dönme", "enerjik", "geçiş"), "rotate": ("döndürme", "enerjik", "geçiş"),
    "split": ("bölünme", "futuristik", "geçiş"), "stripes": ("şerit", "enerjik", "geçiş"),
    "checker": ("satranç", "retro", "geçiş"), "tiles": ("karo", "retro", "geçiş"),
    "mosaic": ("mozaik", "retro", "atmosfer"), "chromatic": ("renk ayrımı", "retro", "atmosfer"),
    "neon": ("neon", "futuristik", "renk"), "cinematic": ("sinematik", "sinematik", "atmosfer"),
    "paper": ("kağıt", "nostaljik", "geçiş"), "glass": ("cam", "sinematik", "geçiş"),
    "mask": ("maske", "sinematik", "odak"), "shutter": ("deklanşör", "sinematik", "geçiş"),
    "warp": ("bükülme", "futuristik", "atmosfer"), "distort": ("bozulma", "futuristik", "atmosfer"),
    "noise": ("gürültü", "retro", "atmosfer"), "grain": ("film greni", "nostaljik", "atmosfer"),
    "lens": ("lens", "sinematik", "odak"), "blind": ("panjur", "sakin", "geçiş"),
    "push": ("itme", "enerjik", "geçiş"), "squeeze": ("sıkıştırma", "enerjik", "geçiş"),
    "page": ("sayfa", "nostaljik", "geçiş"), "wind": ("rüzgâr", "doğal", "atmosfer"),
    "cloud": ("bulut", "doğal", "atmosfer"), "heart": ("kalp", "enerjik", "geçiş"),
    "star": ("yıldız", "parlak", "geçiş"), "random": ("rastgele", "enerjik", "geçiş"),
}
WORD_TR = {
    "fade": "Solma", "slide": "Kaydırma", "wipe": "Silme", "zoom": "Yakınlaşma",
    "blur": "Bulanıklık", "glitch": "Bozulma", "pixel": "Piksel", "fold": "Katlama",
    "cube": "Küp", "door": "Kapı", "curtain": "Perde", "burn": "Yanma",
    "dissolve": "Erime", "flash": "Parlama", "wave": "Dalga", "ripple": "Dalgalanma",
    "swirl": "Girdap", "spin": "Dönme", "split": "Bölünme", "tiles": "Karolar",
    "mosaic": "Mozaik", "shockwave": "Şok Dalgası", "accordion": "Akordiyon",
    "inverted": "Ters", "page": "Sayfa", "curl": "Kıvrılma", "stereo": "Stereo",
    "viewer": "Görüntüleyici", "water": "Su", "light": "Işık", "heart": "Kalp",
    "circle": "Daire", "cross": "Çapraz", "random": "Rastgele", "squeeze": "Sıkıştırma",
    "wind": "Rüzgâr", "shutter": "Deklanşör", "lens": "Lens", "bounce": "Sıçrama",
    "clock": "Saat", "warp": "Bükülme", "paper": "Kağıt", "clean": "Temiz",
    "matrix": "Matris", "dream": "Rüya", "exposure": "Pozlama", "color": "Renk",
}
LIC_MAP = {
    "MIT": ("MIT", "master:LICENSE + dosya başlığı // License: MIT"),
    "BSD 2 Clause": ("BSD-2-Clause", "dosya başlığı // License: BSD 2 Clause"),
    "BSD 3 Clause": ("BSD-3-Clause", "dosya başlığı // License: BSD 3 Clause"),
}

def slug(name):
    s = re.sub(r"([a-z0-9])([A-Z])", r"\1_\2", name).lower()
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return "glt_" + re.sub(r"[^a-z0-9]+", "_", s).strip("_")

def tr_name(name):
    parts = re.split(r"(?<=[a-z])(?=[A-Z])|[\s_-]+", name)
    out = [WORD_TR.get(p.lower(), p) for p in parts if p]
    s = " ".join(out)
    return (s + " Geçişi") if len(s) < 60 else (s[:57] + "...")

def normalize_body(glsl):
    body = "\n".join(l for l in glsl.splitlines() if not l.strip().startswith("//"))
    body = re.sub(r"/\*.*?\*/", "", body, flags=re.S)
    body = re.sub(r"\s+", " ", body).strip()
    return body

def shingles(body, n=5):
    toks = re.findall(r"[A-Za-z_]\w*|\d+\.?\d*|[{}()\[\];,=+\-*/]", body)
    return set(tuple(toks[i:i+n]) for i in range(max(0, len(toks)-n+1)))

def rel_tags(tags, desc):
    blob = (",".join(tags) + " " + desc).lower()
    kws, moods, purposes = set(), set(), set()
    for k, (kw, mood, purp) in TAG_TR.items():
        if re.search(r"\b" + re.escape(k) + r"\b", blob):
            kws.add(kw); moods.add(mood); purposes.add(purp)
    if not moods: moods.add("sinematik")
    if not purposes: purposes.add("geçiş")
    kws.add("geçiş")
    return sorted(kws)[:8], sorted(moods)[:3], sorted(purposes)[:3]

def param_type(t):
    if t in ("float", "int", "bool"): return t
    if t in ("vec2", "vec3", "vec4"): return t
    return "float"

def perf_of(body, nparams):
    loops = len(re.findall(r"\b(for|while)\s*\(", body))
    if loops >= 4 or len(body) > 6000: return "heavy"
    if loops >= 2 or len(body) > 2500 or nparams > 6: return "medium"
    return "light"

def main():
    catalog = json.loads(CATALOG.read_text())
    sksl_report = json.loads(SKSL_REPORT.read_text()) if SKSL_REPORT.exists() else {}
    report_map = {r["name"]: r for r in sksl_report} if isinstance(sksl_report, list) else {}
    hash_noise = set(k for k, v in report_map.items() if v.get("hashNoise"))

    by_hash = defaultdict(list)
    entries = []
    rejected_license = []
    for t in catalog:
        name = t["name"]
        glsl = t["glsl"]
        lic_m = re.search(r"//\s*License\s*:\s*(.+)", glsl)
        lic_raw = lic_m.group(1).strip() if lic_m else None
        if lic_raw not in LIC_MAP:
            rejected_license.append({"name": name, "license": lic_raw})
            continue
        spdx, notice = LIC_MAP[lic_raw]
        body = normalize_body(glsl)
        h = hashlib.sha256(body.encode()).hexdigest()[:16]
        sh = shingles(body)
        quality = (2 if t.get("description") else 0) + (2 if t.get("tags") else 0) \
                  + min(len(t.get("defaultParams", {})), 4) - (3 if name in hash_noise else 0)
        rec = {"t": t, "name": name, "spdx": spdx, "notice": notice,
               "hash": h, "shingles": sh, "quality": quality,
               "noise": name in hash_noise, "body_len": len(body),
               "sksl_ok": (SKSL / (name + ".sksl")).exists()}
        by_hash[h].append(rec)
        entries.append(rec)

    # 1) tam kopyaları ayıkla
    exact_unique = []
    exact_dupes = 0
    seen = {}
    for r in sorted(entries, key=lambda x: -x["quality"]):
        if r["hash"] in seen:
            exact_dupes += 1
            continue
        seen[r["hash"]] = r["name"]
        exact_unique.append(r)

    # 2) yakın kopyaları ayıkla (Jaccard >= 0.80)
    kept = []
    near_dupes = []
    for r in sorted(exact_unique, key=lambda x: (-x["quality"], x["name"])):
        dup_of = None
        for k in kept:
            a, b = r["shingles"], k["shingles"]
            if not a or not b: continue
            j = len(a & b) / len(a | b)
            if j >= 0.80:
                dup_of = {"name": k["name"], "jaccard": round(j, 3)}
                break
        if dup_of:
            near_dupes.append({"name": r["name"], "duplicate_of": dup_of})
        else:
            kept.append(r)

    # 3) kalite sıralaması: ilk 200 efekt ilk katalog paketi (plan hedefi 150-200)
    kept.sort(key=lambda x: (-x["quality"], x["name"]))
    seed_names = {"Fade", "FadeColor", "SlideAwayRight", "BlockSlide", "DuotoneFade", "FadeGrayscale"}
    eligible = [r for r in kept if r["sksl_ok"] and not r["noise"]]
    forced = [r for r in eligible if r["name"] in seed_names]
    rest = [r for r in eligible if r["name"] not in seed_names][:200 - len(forced)]
    seed = forced + rest

    def to_manifest(r):
        t = r["t"]; name = r["name"]; glsl = t["glsl"]
        author = (re.search(r"//\s*Author\s*:\s*(.+)", glsl) or [None, "unknown"])[1].strip()
        tags = t.get("tags") or []
        desc_en = t.get("description") or ""
        kws_tr, moods, purposes = rel_tags(tags, desc_en)
        params = []
        for pname, ptype in t.get("paramsTypes", {}).items():
            if pname in ("progress", "ratio", "_resolution") or ptype == "sampler2D": continue
            default = t.get("defaultParams", {}).get(pname)
            pm = re.search(r"//\s*@range\(([^)]+)\)", glsl)
            rng = re.search(r"//\s*@range\([^)]*\)\s*[^\n]*", glsl)
            param = {"name": pname, "label_tr": pname.replace("_", " "),
                     "type": param_type(ptype), "default": default, "keyframeable": True}
            # @range yorumu yalnızca ilgili parametre satırının üstündeyse uygula
            for line in glsl.splitlines():
                if re.search(r"\buniform\s+" + re.escape(ptype) + r"\s+[^;]*\b" + re.escape(pname) + r"\b", line):
                    idx = glsl.splitlines().index(line)
                    for back in range(1, 4):
                        if idx - back >= 0:
                            m = re.search(r"@range\(\s*([-\d.]+)\s*,\s*([-\d.]+)", glsl.splitlines()[idx-back])
                            if m:
                                param["min"] = float(m.group(1)); param["max"] = float(m.group(2))
                                break
                    break
            params.append(param)
        perf = perf_of(r["body"] if "body" in r else normalize_body(glsl), len(params))
        tr_desc = (f"{tr_name(name)}: " +
                   (", ".join(kws_tr[:4]) if kws_tr else "iki görüntü arası") +
                   f" temalı geçiş; {len(params)} ayarlanabilir parametre, Skia/SkSL ile cihazda çalışır.")
        return {
            "id": slug(name),
            "name_tr": tr_name(name),
            "description_tr": tr_desc,
            "category": "transition",
            "type": "transition_between",
            "tags": tags[:10] or ["transition"],
            "keywords_tr": kws_tr,
            "keywords_en": sorted(set([t.lower() for t in tags] + ["transition", "gl-transition"]))[:12],
            "moods": moods,
            "purposes": purposes,
            "engine": "sksl",
            "engines_available": {"sksl": f"shaders/sksl/{name}.sksl"},
            "min_sdk": 26,
            "params": params,
            "requires_textures": [t.get("name") for t in []] or re.findall(r"uniform\s+sampler2D\s+(\w+)", glsl),
            "performance": perf,
            "license": {"spdx": r["spdx"], "verified_from_file": r["notice"], "notice": r["notice"]},
            "source": {"repo": "gl-transitions/gl-transitions",
                       "file": f"transitions/{name}.glsl", "commit": COMMIT, "author": author},
            "attribution_required": False,
            "preview_url": f"previews/{name}.png",
            "file_url": f"shaders/sksl/{name}.sksl",
            "cache_policy": "bundled_seed" if name.lower().replace(" ", "") in ("fade", "fadeblack", "fadewhite", "slideleft") else "on_demand",
            "dedupe_hash": r["hash"],
            "version": "1.0.0",
        }

    manifests = [to_manifest(r) for r in seed]
    for m in manifests[:6]:
        m["cache_policy"] = "bundled_seed"
    all_manifests = [to_manifest(r) for r in kept]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "manifests.json").write_text(json.dumps(manifests, ensure_ascii=False, indent=2))
    (OUT / "all_manifests.json").write_text(json.dumps(all_manifests, ensure_ascii=False, indent=2))
    (OUT / "dedupe_report.json").write_text(json.dumps({
        "parsed": len(catalog),
        "rejected_license": rejected_license,
        "exact_duplicates_removed": exact_dupes,
        "near_duplicates_removed": len(near_dupes),
        "near_duplicate_examples": near_dupes[:15],
        "hash_noise_excluded": sorted(hash_noise),
        "unique_kept": len(kept),
        "seed_selected": len(manifests),
    }, ensure_ascii=False, indent=2))
    print(json.dumps({
        "parsed": len(catalog), "license_rejected": len(rejected_license),
        "exact_dupes": exact_dupes, "near_dupes": len(near_dupes),
        "unique_kept": len(kept), "seed_selected": len(manifests),
        "bundled_seed": sum(1 for m in manifests if m["cache_policy"] == "bundled_seed"),
        "params_total": sum(len(m["params"]) for m in manifests),
    }, indent=2))

if __name__ == "__main__":
    main()
