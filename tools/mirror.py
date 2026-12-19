#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Mirror mishkah.surge.sh into this repository.

The site is static, but most of it is fetched at runtime by the app (surah data,
hadith books, PDFs), so a plain wget only gets the shell. This fetches the shell,
then walks the manifests the app itself reads and fetches everything they point at.
"""
import json, os, re, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

BASE = "https://mishkah.surge.sh/"
UA = {"User-Agent": "mishkah-mirror/1.0"}
OUT = os.environ.get("MIRROR_OUT", ".")
POOL = 8

# surge answers 504/502 now and then while it re-publishes, so a single
# attempt is not enough to call a file missing
RETRY_STATUS = {429, 500, 502, 503, 504}

def get(path, timeout=120, attempts=4):
    url = BASE + path.lstrip("/")
    last = None
    for i in range(attempts):
        req = urllib.request.Request(url, headers=UA)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            last = e
            if e.code not in RETRY_STATUS:
                raise
        except Exception as e:
            last = e
        if i + 1 < attempts:
            time.sleep(2 ** i)
    raise last

def save(path, data):
    dest = os.path.join(OUT, path)
    d = os.path.dirname(dest)
    if d:
        os.makedirs(d, exist_ok=True)
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)

def clean(p):
    p = p.strip().strip('\'"')
    p = p.split("?")[0].split("#")[0]
    if not p or p.startswith(("http", "//", "data:", "mailto:", "javascript:")):
        return None
    if p.startswith("./"):
        p = p[2:]
    return p.lstrip("/") or None

paths = set()
missing = []
done = {}

def fetch_one(path):
    try:
        data = get(path)
    except urllib.error.HTTPError as e:
        return (path, None, e.code)
    except Exception as e:
        return (path, None, str(e)[:40])
    return (path, data, 200)

def run(batch):
    batch = [p for p in sorted(set(batch)) if p not in done]
    if not batch:
        return
    with ThreadPoolExecutor(POOL) as ex:
        for path, data, code in ex.map(fetch_one, batch):
            done[path] = code
            if data is None:
                missing.append((path, code))
            else:
                save(path, data)

# 1) the shell, and whatever it links to
shell = ["index.html", "manifest.json", "sw.js"]
run(shell)

# files that must live at the site root (google verification and the like):
# fetched every run, and a miss fails the whole mirror
REQUIRED = ["googlebfb32e11a233009e.html", "83478e9bb62b409781f793ed5fe8db42.txt"]
run(REQUIRED)
for p in REQUIRED:
    if done.get(p) == 200:
        continue
    local = os.path.join(OUT, p)
    if os.path.exists(local) and os.path.getsize(local) > 0:
        # still served from the repo: a flaky upstream should not fail the mirror
        print("warning: %s not served upstream (%s); keeping the copy already in the repo"
              % (p, done.get(p)))
        missing = [(q, c) for q, c in missing if q != p]
    else:
        sys.exit("required file missing upstream: %s (%s)" % (p, done.get(p)))
html = open(os.path.join(OUT, "index.html"), encoding="utf-8").read()
refs = [clean(m) for m in re.findall(r'(?:href|src)="([^"]+)"', html)]
paths.update([r for r in refs if r])
run(paths)

def css_ref(raw):
    c = clean(raw)
    if not c:
        return None
    # urls inside assets/style.css are relative to that file
    if not c.startswith(("assets/", "data/")):
        c = "assets/" + c
    return c

css_path = os.path.join(OUT, "assets/style.css")
if os.path.exists(css_path):
    css = open(css_path, encoding="utf-8").read()
    paths.update([c for c in (css_ref(m) for m in re.findall(r"url\(([^)]+)\)", css)) if c])
    run(paths)

sw_path = os.path.join(OUT, "sw.js")
if os.path.exists(sw_path):
    sw = open(sw_path, encoding="utf-8").read()
    paths.update([c for c in (clean(m) for m in re.findall(r"'(\./[^']+)'", sw)) if c])
    run(paths)

# banners for the six subject cards
paths.update(["assets/banners/subj-%s.svg" % k for k in
              ("quran", "hadith", "duas", "adhkar", "seerah", "anbiya", "prayer")])
run(paths)

# 2) the data the app fetches at runtime
def load(path):
    try:
        return json.loads(get(path).decode("utf-8"))
    except Exception:
        return None

data_paths = ["data/meta.json", "data/search.json", "data/audio-sizes.json",
              "data/hadith/index.json", "data/hadith/audio.json",
              "data/adhkar/all.json", "data/prayer/adhans.json",
              "data/seerah/index.json", "data/seerah/audio.json",
              "data/anbiya/index.json", "data/anbiya/pdfs.json",
              "data/pdf/quran-full.pdf"]
run(data_paths)

meta = load("data/meta.json")
if meta and meta.get("surahs"):
    n = len(meta["surahs"])
    run(["data/s/%03d.json" % i for i in range(1, n + 1)])
    print("surahs:", n)

hadith = load("data/hadith/index.json")
if hadith:
    hp = []
    for coll in hadith:
        for b in coll.get("books") or []:
            hp.append("data/hadith/%s/%03d.json" % (coll["id"], int(b["b"])))
    print("hadith books:", len(hp))
    run(hp)

anbiya = load("data/anbiya/pdfs.json")
if anbiya:
    run(["data/pdf/anbiya/%s.pdf" % str(name) for name in anbiya])

# quran PDFs: parts 1.. until the first miss (that miss is expected, not a failure)
PROBED_MISS = []
for i in range(1, 31):
    p = "data/pdf/quran-%d.pdf" % i
    code = done.get(p)
    if code is None:
        run([p])
        code = done.get(p)
    if code != 200:
        PROBED_MISS.append(p)
        break

# 3) anything else the app asks for, if it is there
run(["data/tafsir/index.json"])

# a miss we expect: files the app asks for that the site does not serve
EXPECTED = {"data/tafsir/index.json"} | set(PROBED_MISS)

# a transient upstream blip should not fail the run: give every miss one more go
retry = [p for p, c in missing if p not in EXPECTED]
if retry:
    print("retrying %d misses: %s" % (len(retry), ", ".join(sorted(retry)[:10])))
    missing = [(p, c) for p, c in missing if p in EXPECTED]
    for p in retry:
        done.pop(p, None)
    run(retry)

unexpected = [(p, c) for p, c in missing if p not in EXPECTED]
files = []
for root, _, names in os.walk(OUT):
    if ".git" in root.split(os.sep):
        continue
    for name in names:
        full = os.path.join(root, name)
        files.append((os.path.relpath(full, OUT), os.path.getsize(full)))

total = sum(s for _, s in files)
files.sort()
print("--- %d files, %.1f MB" % (len(files), total / 1048576.0))
for p, s in files[:5] + files[-5:]:
    print("   %8d  %s" % (s, p))
if unexpected:
    print("--- %d unexpected misses:" % len(unexpected))
    for p, c in unexpected[:40]:
        print("   %s -> %s" % (p, c))
    sys.exit("mirror incomplete: %d files could not be fetched" % len(unexpected))

MIN_FILES, MIN_BYTES = 550, 50 * 1048576
if len(files) < MIN_FILES or total < MIN_BYTES:
    sys.exit("mirror looks incomplete: %d files, %.1f MB (expected at least %d files, 50 MB)"
             % (len(files), total / 1048576.0, MIN_FILES))
print("--- mirror ok")
