"""List Wikimedia Commons files for a search or category, with licence + author, and download thumbnails.
usage: python3 commons.py OUTDIR "search:Big Buddha Phuket" [max]   or   "cat:Big Buddha (Phuket)"
"""
import json, sys, urllib.parse, urllib.request, pathlib, re
UA = {"User-Agent": "BigBuddhaDownhill-reference/0.1 (offline game reference gathering)"}
API = "https://commons.wikimedia.org/w/api.php"

def get(params):
    url = API + "?" + urllib.parse.urlencode({**params, "format": "json"})
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return json.load(r)

out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
q = sys.argv[2]; mx = int(sys.argv[3]) if len(sys.argv) > 3 else 20
if q.startswith("cat:"):
    gen = {"generator": "categorymembers", "gcmtitle": "Category:" + q[4:], "gcmtype": "file", "gcmlimit": mx}
else:
    gen = {"generator": "search", "gsrsearch": q[7:], "gsrnamespace": 6, "gsrlimit": mx}
d = get({"action": "query", **gen, "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 900})
rows = []
for p in (d.get("query", {}).get("pages", {}) or {}).values():
    ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
    lic = m.get("LicenseShortName", {}).get("value", "?")
    artist = re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", "?")).strip()
    name = p["title"].replace("File:", "")
    if not re.search(r"\.(jpe?g|png)$", name, re.I):
        continue
    fn = re.sub(r"[^A-Za-z0-9._-]", "_", name)[:90]
    target = out / fn
    if not target.exists():
        import time; time.sleep(2)  # be polite to Wikimedia
        with urllib.request.urlopen(urllib.request.Request(ii["thumburl"], headers=UA), timeout=60) as r:
            target.write_bytes(r.read())
    rows.append({"file": fn, "title": p["title"], "page": ii["descriptionurl"], "licence": lic, "author": artist})
meta = out / "index.json"
old = json.loads(meta.read_text()) if meta.exists() else []
known = {r["file"] for r in old}
meta.write_text(json.dumps(old + [r for r in rows if r["file"] not in known], indent=1))
for r in rows: print(r["licence"], "|", r["file"], "|", r["author"][:40])
