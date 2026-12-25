import json, urllib.request, urllib.error, time, os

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

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent":"phase0-audit/1.0","Accept":"application/vnd.github+json"})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read().decode("utf-8", "replace"), r.status

out = {}
for repo in REPOS:
    try:
        raw, st = get("https://api.github.com/repos/" + repo)
        d = json.loads(raw)
        rec = {
          "full_name": d.get("full_name"),
          "default_branch": d.get("default_branch"),
          "pushed_at": d.get("pushed_at"),
          "stars": d.get("stargazers_count"),
          "archived": d.get("archived"),
          "api_license": (d.get("license") or {}).get("spdx_id"),
          "description": d.get("description"),
          "html_url": d.get("html_url"),
        }
        # fetch actual LICENSE file candidates from raw
        branch = rec["default_branch"] or "master"
        lic_text, lic_name = None, None
        for name in ["LICENSE","LICENSE.md","LICENSE.txt","LICENSE-2.0.txt","COPYING","license.md","LICENCE"]:
            try:
                t, _ = get(f"https://raw.githubusercontent.com/{repo}/{branch}/{name}")
                if len(t) > 50:
                    lic_text, lic_name = t, name
                    break
            except Exception:
                pass
        rec["license_file"] = lic_name
        rec["license_head"] = (lic_text[:700] if lic_text else None)
        rec["license_len"] = len(lic_text) if lic_text else 0
        if lic_text:
            open(f"/home/user/phase0/audit/{repo.replace('/','__')}_LICENSE.txt","w").write(lic_text)
        rec["status"] = "ok"
    except urllib.error.HTTPError as e:
        rec = {"full_name": repo, "status": f"HTTP {e.code}", "error": e.read().decode("utf-8","replace")[:300]}
    except Exception as e:
        rec = {"full_name": repo, "status": "ERR", "error": str(e)}
    out[repo] = rec
    print(repo, rec.get("status"), rec.get("api_license"), rec.get("license_file"), rec.get("pushed_at"), flush=True)
    time.sleep(0.2)

json.dump(out, open("/home/user/phase0/audit/raw.json","w"), ensure_ascii=False, indent=2)
