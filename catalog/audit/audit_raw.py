import urllib.request, urllib.error, json, os, concurrent.futures

REPOS = [
 "gl-transitions/gl-transitions",
 "wasabeef/android-gpuimage",
 "krazykira/VidEffects",
 "Dahab-Tech/react-native-media-editor",
 "matteohcf/react-native-montra",
 "mltframework/shotcut",
 "mifi/editly",
 "slaycamera/luts",
 "YahiaAngelo/Film-Luts",
 "google-ai-edge/mediapipe",
 "PeterL1n/RobustVideoMatting",
 "airbnb/lottie-android",
 "openai/whisper",
 "ggerganov/whisper.cpp",
 "FFmpeg/FFmpeg",
]
CANDIDATES = ["LICENSE","LICENSE.md","LICENSE.txt","LICENCE","LICENSE-2.0.txt","COPYING","license.md","LICENSE.MIT","LICENSE-APACHE"]
BRANCHES = ["master","main"]

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent":"Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read().decode("utf-8","replace")

def audit(repo):
    res = {"repo":repo,"license_file":None,"license_text":None,"readme_license_lines":[]}
    for b in BRANCHES:
        for name in CANDIDATES:
            try:
                t = fetch(f"https://raw.githubusercontent.com/{repo}/{b}/{name}")
                if len(t.strip()) > 40 and ("permission is hereby granted" in t.lower()
                    or "apache license" in t.lower() or "gnu general public" in t.lower()
                    or "gnu lesser" in t.lower() or "bsd" in t.lower()
                    or "creative commons" in t.lower() or "mit license" in t.lower()):
                    res["license_file"] = f"{b}:{name}"
                    res["license_text"] = t
                    res["branch"] = b
                    break
            except Exception:
                pass
        if res["license_text"]: break
    if not res["license_text"]:
        for b in BRANCHES:
            for name in CANDIDATES:
                try:
                    t = fetch(f"https://raw.githubusercontent.com/{repo}/{b}/{name}")
                    if len(t.strip()) > 40:
                        res["license_file"] = f"{b}:{name}"
                        res["license_text"] = t
                        res["branch"] = b
                        break
                except Exception:
                    pass
            if res["license_text"]: break
    for b in ["master","main"]:
        try:
            r = fetch(f"https://raw.githubusercontent.com/{repo}/{b}/README.md")
            lines = [l.strip() for l in r.splitlines() if "licen" in l.lower() or "copyright" in l.lower()]
            if lines:
                res["readme_license_lines"] = lines[:8]
                res["readme_branch"] = b
                break
        except Exception:
            pass
    if res["license_text"]:
        fn = "/home/user/phase0/audit/" + repo.replace("/","__") + "_LICENSE.txt"
        open(fn,"w").write(res["license_text"])
        res["license_head"] = res["license_text"][:450].replace("\n"," | ")
        del res["license_text"]
    return res

with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
    results = list(ex.map(audit, REPOS))
json.dump(results, open("/home/user/phase0/audit/raw.json","w"), ensure_ascii=False, indent=2)
for r in results:
    print(f"{r['repo']:45s} -> {str(r['license_file']):28s} | {str(r.get('license_head',''))[:150]}")
print("\nREADME license hints:")
for r in results:
    if r["readme_license_lines"]:
        print(" ", r["repo"], "=>", " // ".join(r["readme_license_lines"][:3])[:220])
