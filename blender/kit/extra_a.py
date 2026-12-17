"""Extensions additives (lot A) : conduite a profil de vitesse, legendes et pictogrammes
incrustes (enfants de la camera), mouvement de tete, rond-point a deux voies, decor.
N'altere pas le reste du kit. Import : from kit.extra_a import *"""
import math
import bpy
from .core import group, box, cyl, sphere, mesh_obj, link
from .materials import mat
from .anim import move, keyframe_prop
from .road import (arc_points, dashed, ribbon, sidewalk, road, Z_ROAD, Z_MARK,
                   roundabout)
from .props import tree, building, building_row

__all__ = ["drive_speeds", "bezier", "caption", "head_turn", "eye_icon", "turn_signal_icon",
           "rearview_mirror", "kmh", "sidewalk_gaps", "ring_decor", "street_decor"]


def kmh(v):
    return v / 3.6


# ----- conduite ----------------------------------------------------------------
def _sampler(pts):
    cum = [0.0]
    for a, b in zip(pts, pts[1:]):
        cum.append(cum[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))

    def at(s):
        if s <= 0:
            a, b, u = pts[0], pts[1], s / ((cum[1] - cum[0]) or 1.0)
            i = 0
        elif s >= cum[-1]:
            i = len(pts) - 2
            a, b = pts[i], pts[i + 1]
            u = 1 + (s - cum[-1]) / ((cum[-1] - cum[-2]) or 1.0)
        else:
            i = max(j for j in range(len(cum) - 1) if cum[j] <= s)
            a, b = pts[i], pts[i + 1]
            u = (s - cum[i]) / ((cum[i + 1] - cum[i]) or 1.0)
        return (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)
    return at, cum[-1]


def drive_speeds(obj, pts, profile, ctx, anchor=(0.0, 0.0), z=0.0, step=0.1, yaw_offset=0.0):
    """Fait rouler obj le long de pts [(x,y)] avec un profil de vitesse
    profile=[(sec, m/s)] (interpolation lineaire). anchor=(sec, abscisse) : a l'instant `sec`
    l'objet est a l'abscisse curviligne `abscisse` (sert a placer un arret precis)."""
    prof = sorted(profile)

    def v(t):
        if t <= prof[0][0]:
            return prof[0][1]
        for (t0, v0), (t1, v1) in zip(prof, prof[1:]):
            if t <= t1:
                return v0 + (v1 - v0) * (t - t0) / ((t1 - t0) or 1.0)
        return prof[-1][1]

    dt = 1.0 / 96
    cum, c, t = [0.0], 0.0, 0.0
    n = int(ctx.seconds / dt) + 2
    for i in range(n):
        c += 0.5 * (v(t) + v(t + dt)) * dt
        t += dt
        cum.append(c)

    def C(tt):
        return cum[min(len(cum) - 1, int(round(tt / dt)))]

    at, _ = _sampler(pts)
    keys, prev = [], None
    k = 0
    while True:
        tt = min(k * step, ctx.seconds)
        s = anchor[1] + C(tt) - C(anchor[0])
        p, q = at(s - 0.6), at(s + 0.6)
        yaw = math.degrees(math.atan2(-(q[0] - p[0]), q[1] - p[1])) + yaw_offset
        if prev is not None:
            while yaw - prev > 180:
                yaw -= 360
            while yaw - prev < -180:
                yaw += 360
        prev = yaw
        x, y = at(s)
        keys.append((ctx.t(tt), (x, y, z), (0, 0, yaw)))
        if tt >= ctx.seconds:
            break
        k += 1
    return move(obj, keys)


def bezier(p0, c, p1, n=12):
    """Courbe de Bezier quadratique [(x,y)] (raccord route -> anneau)."""
    return [((1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * c[0] + u * u * p1[0],
             (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * c[1] + u * u * p1[1])
            for u in [i / n for i in range(n + 1)]]


# ----- incrustations camera ----------------------------------------------------
def _cam():
    return bpy.data.objects["driver_cam"]


def _show(objs, ctx, t0, t1):
    """Visible entre t0 et t1 (secondes) : cles constantes sur hide_render."""
    f0, f1 = int(ctx.t(t0)), int(ctx.t(t1))
    keys = [(1, f0 > 1)] if f0 > 1 else []
    keys += [(f0, False), (f1, True)]
    for o in objs:
        o.hide_render = f0 > 1
        keyframe_prop(o, "hide_render", keys, kind="CONSTANT")


def _wrap(text, n):
    words, lines, cur = text.split(), [], ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > n:
            lines.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    return lines + [cur]


def caption(ctx, text, t0, t1, y=0.60, size=0.07, wrap=21):
    """Legende incrustee (pastille sombre + texte blanc) visible de t0 a t1."""
    cam = _cam()
    lines = _wrap(text, wrap)
    cu = bpy.data.curves.new("cap", "FONT")
    cu.body = "\n".join(lines)
    cu.size = size
    cu.align_x = "CENTER"
    cu.align_y = "CENTER"
    cu.space_line = 1.1
    cu.extrude = 0.004
    txt = bpy.data.objects.new("caption", cu)
    link(txt)
    txt.parent = cam
    txt.location = (0, y, -0.99)
    txt.data.materials.append(mat("white", 1.0, emit=1.0, unique="cap_txt"))
    txt.visible_shadow = False
    w = max(len(l) for l in lines) * size * 0.56 + 0.12
    h = len(lines) * size * 1.25 + 0.07
    plate = box("caption_bg", (w, h, 0.004), (0, y, -1.0), color="black", parent=cam, bevel=0.01,
                material=mat("#2b2f33", 1.0, emit=0.6, unique="cap_bg"))
    plate.visible_shadow = False
    _show((txt, plate), ctx, t0, t1)
    return txt


def head_turn(ctx, keys):
    """Rotation de tete du conducteur : keys=[(sec, yaw_deg)] (+ = gauche), via
    delta_rotation de la camera (independant du tangage)."""
    cam = _cam()
    for sec, yaw in keys:
        cam.delta_rotation_euler[2] = math.radians(yaw)
        cam.keyframe_insert("delta_rotation_euler", index=2, frame=ctx.t(sec))
    ad = cam.animation_data
    if ad and ad.action:
        try:
            for fc in ad.action.fcurves:
                if fc.data_path == "delta_rotation_euler":
                    for kp in fc.keyframe_points:
                        kp.interpolation = "BEZIER"
        except Exception:
            pass


def eye_icon(ctx, t0, t1, gaze, y=0.34):
    """Pictogramme d'oeil incruste ; gaze=[(sec, x)] position de la pupille (-1 gauche, 1 droite)."""
    cam = _cam()
    white = sphere("eye", 0.5, (0, y, -0.99), "white", cam, sub=2, scale=(0.26, 0.15, 0.012))
    white.data.materials.clear()
    white.data.materials.append(mat("white", 1.0, emit=1.0, unique="eye_w"))
    ring = sphere("eye_ring", 0.5, (0, y, -0.9985), "black", cam, sub=2, scale=(0.29, 0.18, 0.012))
    ring.data.materials.clear()
    ring.data.materials.append(mat("#2b2f33", 1.0, emit=1.0, unique="eye_b"))
    pup = sphere("pupil", 0.5, (0, y, -0.985), "blue", cam, sub=2, scale=(0.085, 0.085, 0.012))
    pup.data.materials.clear()
    pup.data.materials.append(mat("blue", 1.0, emit=1.0, unique="eye_p"))
    for o in (white, ring, pup):
        o.visible_shadow = False
    move(pup, [(ctx.t(s), (gx * 0.08, y, -0.985)) for s, gx in gaze], kind="BEZIER")
    _show((white, ring, pup), ctx, t0, t1)


def turn_signal_icon(ctx, side, t0, t1, period=0.5):
    """Fleche de clignotant incrustee (verte) qui clignote de t0 a t1. side 'right'|'left'."""
    cam = _cam()
    s = 1 if side == "right" else -1
    verts = [(s * 0.0, 0.07, 0), (s * 0.12, 0.0, 0), (s * 0.0, -0.07, 0),
             (s * 0.0, -0.03, 0), (s * -0.1, -0.03, 0), (s * -0.1, 0.03, 0), (s * 0.0, 0.03, 0)]
    faces = [(0, 1, 2, 3, 4, 5, 6)] if s > 0 else [(6, 5, 4, 3, 2, 1, 0)]
    o = mesh_obj("blinker", verts, faces, "green", parent=cam, loc=(s * 0.46, 0.34, -1.0),
                 material=mat("green", 1.0, emit=2.0, unique="blink"), shadow=False)
    o.visible_shadow = False
    seq, hidden = [(1, True)], False
    t = t0
    while t < t1:
        seq.append((int(ctx.t(t)), hidden))
        hidden = not hidden
        t += period / 2
    seq.append((int(ctx.t(t1)), True))
    o.hide_render = True
    keyframe_prop(o, "hide_render", seq, kind="CONSTANT")
    return o


def rearview_mirror(color="#e5e5e5"):
    """Retroviseur interieur (cadre sombre + glace claire) en haut du champ."""
    cam = _cam()
    f = box("mirror_frame", (0.5, 0.16, 0.01), (0.12, 0.93, -1.0), color="black", parent=cam, bevel=0.02,
            material=mat("#2b2f33", 1.0, emit=0.5, unique="mir_f"))
    g = box("mirror_glass", (0.45, 0.12, 0.004), (0.12, 0.93, -0.99), color="grey", parent=cam, bevel=0.015,
            material=mat("#cfe6f5", 0.3, emit=0.9, unique="mir_g"))
    for o in (f, g):
        o.visible_shadow = False
    return f


# ----- routes / decor ------------------------------------------------------------
def sidewalk_gaps(p0, p1, offset, gaps, width=2.5, parent=None):
    """Trottoir le long de p0->p1 (decalage lateral offset), interrompu aux intervalles
    gaps=[(s0, s1)] (abscisses depuis p0). Retourne la liste des objets."""
    L = math.hypot(p1[0] - p0[0], p1[1] - p0[1])
    ux, uy = (p1[0] - p0[0]) / L, (p1[1] - p0[1]) / L
    cuts, s = [], 0.0
    for g0, g1 in sorted(gaps):
        if g0 > s:
            cuts.append((s, g0))
        s = max(s, g1)
    if s < L:
        cuts.append((s, L))
    out = []
    for a, b in cuts:
        pts = [(p0[0] + ux * (a + (b - a) * i / 6), p0[1] + uy * (a + (b - a) * i / 6)) for i in range(7)]
        out.append(sidewalk("sw", pts, width, offset, parent=parent))
    return out


def ring_decor(skip_front=True):
    """Decor autour d'un giratoire centre en (0,0) (batiments en alignement, arbres)."""
    for p0, p1, sb, seed in (((-7, -95), (-7, -17), 1.0, 1), ((7, -95), (7, -17), -1.0, 2),
                             ((-7, 17), (-7, 95), 1.0, 3), ((7, 17), (7, 95), -1.0, 4)):
        building_row(p0, p1, setback=sb * 2.5, seed=seed, height=(10, 22))
    for p0, p1, sb, seed in (((-17, -7), (-95, -7), 1.0, 5), ((-17, 7), (-95, 7), -1.0, 6),
                             ((17, -7), (95, -7), -1.0, 7), ((17, 7), (95, 7), 1.0, 8)):
        building_row(p0, p1, setback=sb * 2.5, seed=seed, height=(8, 18))
    for y in range(-80, -20, 13):
        tree((-7.6, y, 0), 1.0, "green")
        tree((7.6, y - 4, 0), 1.0, "darkgreen")
    for sx, sy in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        tree((sx * 19, sy * 19, 0), 1.3, "darkgreen")
        building((sx * 31, sy * 28, 0), (12, 11, 16), "wall2" if sx > 0 else "wall3")


def street_decor(y0, y1, x=8.0, seed=1, height=(10, 18), gaps=()):
    """Facades des deux cotes d'une rue le long de Y (de y0 a y1, hors intervalles `gaps`)."""
    segs, s = [], y0
    for g0, g1 in sorted(gaps):
        if g0 > s:
            segs.append((s, g0))
        s = max(s, g1)
    if s < y1:
        segs.append((s, y1))
    for k, (a, b) in enumerate(segs):
        if b - a < 7:
            continue
        building_row((-x, a), (-x, b), setback=0.0, seed=seed + k, height=height)
        building_row((x, b), (x, a), setback=0.0, seed=seed + 10 + k, height=height)
    return segs
