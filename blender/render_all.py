"""Rend tous les clips blender/scenes/<id>.py (hors fichiers prefixes '_') vers
public/clips/<id>.mp4 + .jpg, en sautant ceux deja a jour (hash du script de scene +
du kit + de render.py, stocke dans blender/render-hashes.json).

    python blender/render_all.py [--force] [--preview] [id ...]
Fonctionne aussi via : blender -b -P blender/render_all.py -- [options]
Variable BLENDER = chemin de blender.exe (defaut : Blender 5.3 standard)."""
import hashlib
import json
import os
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
HASHES = os.path.join(HERE, "render-hashes.json")
DEFAULT_BLENDER = r"C:\Program Files\Blender Foundation\Blender 5.3\blender.exe"


def digest(scene_path):
    h = hashlib.sha256()
    files = [scene_path, os.path.join(HERE, "render.py")]
    kit = os.path.join(HERE, "kit")
    files += sorted(os.path.join(kit, f) for f in os.listdir(kit) if f.endswith(".py"))
    for f in files:
        with open(f, "rb") as fh:
            h.update(fh.read())
    return h.hexdigest()[:16]


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    force = "--force" in argv
    preview = "--preview" in argv
    wanted = [a for a in argv if not a.startswith("--")]
    blender = os.environ.get("BLENDER", DEFAULT_BLENDER)
    hashes = json.load(open(HASHES)) if os.path.exists(HASHES) else {}
    scenes = sorted(f[:-3] for f in os.listdir(os.path.join(HERE, "scenes"))
                    if f.endswith(".py") and not f.startswith("_"))
    failed = []
    for sid in scenes:
        if wanted and sid not in wanted:
            continue
        out = os.path.join(ROOT, "public", "clips", sid + ".mp4")
        d = digest(os.path.join(HERE, "scenes", sid + ".py"))
        if not force and not preview and hashes.get(sid) == d and os.path.exists(out):
            print("[skip] %s (a jour)" % sid)
            continue
        cmd = [blender, "-b", "-P", os.path.join(HERE, "render.py"), "--", "--scene", sid]
        cmd += ["--preview"] if preview else ["--out", out]
        t = time.time()
        print("[render] %s ..." % sid, flush=True)
        r = subprocess.run(cmd, capture_output=True, text=True)
        ok = r.returncode == 0 and "RENDER_OK" in r.stdout
        if ok and not preview:
            hashes[sid] = d
            json.dump(hashes, open(HASHES, "w"), indent=2, sort_keys=True)
        print("[%s] %s en %.0fs" % ("ok" if ok else "ECHEC", sid, time.time() - t))
        if not ok:
            failed.append(sid)
            print(r.stdout[-1500:], r.stderr[-800:])
    sys.exit(1 if failed else 0)


main()
