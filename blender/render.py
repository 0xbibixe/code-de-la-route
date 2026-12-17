"""Rendu d'un clip : blender -b -P blender/render.py -- --scene <id> --out public/clips/<id>.mp4
Options : --preview (320x568, 12 fps, samples bas) ; --stills N (N PNG pleine
definition dans blender/_out/<id>/, pas de video) ; --poster-frame S (secondes) ;
--samples N ; --crf {LOWEST,VERYLOW,LOW,MEDIUM,HIGH,PERC_LOSSLESS}."""
import argparse
import importlib.util
import os
import sys
import time

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

from kit.core import reset_scene  # noqa: E402

FULL = dict(w=540, h=960, fps=24, samples=24)
PREVIEW = dict(w=320, h=568, fps=12, samples=4)


class Ctx:
    """Contexte passe a build(ctx) : duree, fps, conversion seconde -> frame."""

    def __init__(self, scene, fps, seconds, preview):
        self.scene, self.fps, self.seconds, self.preview = scene, fps, seconds, preview
        self.frames = int(round(fps * seconds))
        self.poster_s = 0.5

    def t(self, sec):
        """Seconde -> numero de frame (1 = t=0)."""
        return 1 + sec * self.fps


def parse():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--scene", required=True)
    p.add_argument("--out")
    p.add_argument("--preview", action="store_true")
    p.add_argument("--stills", type=int, default=0)
    p.add_argument("--poster-frame", type=float, default=None)
    p.add_argument("--samples", type=int)
    p.add_argument("--crf", default="MEDIUM")
    p.add_argument("--seconds", type=float)
    return p.parse_args(argv)


def load_scene_module(sid):
    path = os.path.join(HERE, "scenes", sid + ".py")
    if not os.path.exists(path):
        raise SystemExit("scene introuvable: %s" % path)
    spec = importlib.util.spec_from_file_location("scene_" + sid.replace("-", "_"), path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def configure(scene, cfg, seconds, crf):
    r = scene.render
    r.engine = "BLENDER_EEVEE"  # 5.x : un seul identifiant EEVEE (ex-NEXT)
    r.resolution_x, r.resolution_y, r.resolution_percentage = cfg["w"], cfg["h"], 100
    r.fps = cfg["fps"]
    scene.frame_start, scene.frame_end = 1, int(round(cfg["fps"] * seconds))
    e = scene.eevee
    e.taa_render_samples = cfg["samples"]
    for attr, val in (("use_raytracing", False), ("use_fast_gi", False), ("use_shadows", True),
                      ("shadow_ray_count", 1), ("shadow_step_count", 6)):
        if hasattr(e, attr):
            setattr(e, attr, val)
    for attr, val in (("volumetric_samples", 48), ("use_volumetric_shadows", False)):
        if hasattr(e, attr):
            setattr(e, attr, val)
    r.film_transparent = False
    try:
        scene.view_settings.view_transform = "Standard"
        scene.view_settings.look = "None"
    except TypeError:
        pass
    scene.display_settings.display_device = "sRGB"
    im = r.image_settings
    im.media_type = "VIDEO"
    im.file_format = "FFMPEG"
    im.color_mode = "RGB"
    ff = r.ffmpeg
    ff.format, ff.codec = "MPEG4", "H264"
    ff.constant_rate_factor = crf
    ff.ffmpeg_preset = "GOOD"
    ff.gopsize = cfg["fps"] * 2
    ff.audio_codec = "NONE"
    r.use_file_extension = False


def render_still(scene, path, frame, fmt):
    r, im = scene.render, scene.render.image_settings
    old = (im.media_type, im.file_format, im.color_mode, r.filepath)
    im.media_type = "IMAGE"
    im.file_format = fmt
    im.color_mode = "RGB"
    if fmt == "JPEG":
        im.quality = 88
    scene.frame_set(frame)
    r.filepath = path
    bpy.ops.render.render(write_still=True)
    im.media_type, im.file_format, im.color_mode, r.filepath = old


def main():
    a = parse()
    cfg = dict(PREVIEW if a.preview else FULL)
    if a.samples:
        cfg["samples"] = a.samples
    reset_scene()
    scene = bpy.context.scene
    mod = load_scene_module(a.scene)
    seconds = a.seconds or getattr(mod, "DURATION", 6.0)
    ctx = Ctx(scene, cfg["fps"], seconds, a.preview)
    ctx.poster_s = a.poster_frame if a.poster_frame is not None else getattr(mod, "POSTER", 0.5)
    t0 = time.time()
    mod.build(ctx)
    configure(scene, cfg, seconds, a.crf)
    if scene.camera is None:
        raise SystemExit("la scene doit definir une camera (driver_camera)")

    if a.stills:
        outdir = os.path.join(HERE, "_out", a.scene)
        os.makedirs(outdir, exist_ok=True)
        for i in range(a.stills):
            frame = int(1 + (ctx.frames - 1) * i / max(1, a.stills - 1))
            render_still(scene, os.path.join(outdir, "still_%d.png" % (i + 1)).replace("\\", "/"),
                         frame, "PNG")
        print("STILLS dans", outdir, "(%.1fs)" % (time.time() - t0))
        return

    out = a.out or os.path.join(HERE, "_out", a.scene + ("-preview" if a.preview else "") + ".mp4")
    out = os.path.abspath(out)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if not a.preview:
        render_still(scene, os.path.splitext(out)[0].replace("\\", "/") + ".jpg",
                     int(ctx.t(ctx.poster_s)), "JPEG")
    scene.frame_set(1)
    scene.render.filepath = out.replace("\\", "/")
    t1 = time.time()
    bpy.ops.render.render(animation=True)
    size = os.path.getsize(out) / 1024 / 1024 if os.path.exists(out) else -1
    print("RENDER_OK %s %.2f Mo, build %.1fs, render %.1fs (%d frames)" % (
        out, size, t1 - t0, time.time() - t1, ctx.frames))


if __name__ == "__main__":
    main()
