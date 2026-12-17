"""Extras 'route' (distances d'arret / de securite) : fichier additif, importe a la demande
par les scenes (`from kit.extra_route import *`), jamais par kit/__init__.

- Cinematique : Track (position integree d'un profil de vitesse en km/h), drive().
- Surimpressions (HUD) collees a la camera : hud_pill, speed_hud, chrono_hud, wipers.
- Peinture au sol : paint, ground_label ; visibilite par temps : visible_between.
- Decor : carriageway (voies + marquages), guardrail, pole_marker, headlights, brake_lights.
Unites : metres / secondes / km/h. Temps de scene via ctx (ctx.t(sec) -> frame)."""
import math
import os
import bpy
from .core import group, box, cyl, link, mesh_obj
from .materials import mat, hex_to_linear
from .anim import move, keyframe_prop

KMH = 1.0 / 3.6
HOOD_FRONT = 2.65          # bord avant du capot (kit) devant le rig, en m
EYE = 1.25


# --------------------------------------------------------------------------- cinematique
class Track:
    """Position y(t) integree depuis speed_kmh(t) (fonction du temps en s), depart y0."""

    def __init__(self, speed_kmh, y0=0.0, t_end=12.0, dt=0.004):
        self.dt = dt
        self.ys = [y0]
        t = 0.0
        while t < t_end:
            a, b = speed_kmh(t) * KMH, speed_kmh(t + dt) * KMH
            self.ys.append(self.ys[-1] + 0.5 * (a + b) * dt)
            t += dt
        self.speed = speed_kmh

    def y(self, t):
        u = max(0.0, t) / self.dt
        i = min(len(self.ys) - 2, int(u))
        return self.ys[i] + (self.ys[i + 1] - self.ys[i]) * min(1.0, u - i)


def stop_profile(v0, t_brake, reaction, decel):
    """Vitesse (km/h) : constante v0 jusqu'a t_brake+reaction, puis freinage constant."""
    t_on = t_brake + reaction

    def fn(t):
        if t <= t_on:
            return v0
        return max(0.0, v0 - decel / KMH * (t - t_on))
    return fn


def decel_for(v_kmh, d_brake):
    """Deceleration (m/s2) pour s'arreter sur d_brake metres depuis v_kmh."""
    v = v_kmh * KMH
    return v * v / (2.0 * d_brake)


def drive(obj, ctx, track, x, z=0.0, yaw=0.0):
    """Une cle par image : obj suit track a x constant."""
    keys = []
    for f in range(1, ctx.frames + 1):
        keys.append((f, (x, track.y((f - 1) / ctx.fps), z), (0, 0, yaw)))
    return move(obj, keys)


def visible_between(objs, ctx, t0=0.0, t1=None):
    """Visible de t0 a t1 (s) au rendu (hide_render ; non herite par les enfants)."""
    if not isinstance(objs, (list, tuple)):
        objs = [objs]
    for o in objs:
        keys = [(1, t0 > 0)]
        if t0 > 0:
            keys.append((ctx.t(t0), False))
        if t1 is not None:
            keys.append((ctx.t(t1), True))
        keyframe_prop(o, "hide_render", keys, "CONSTANT")
    return objs


# --------------------------------------------------------------------------- texte / HUD
_FONT = []
_HUD = {}


def _font():
    if not _FONT:
        _FONT.append(None)
        for p in (r"C:\Windows\Fonts\arialbd.ttf", r"C:\Windows\Fonts\segoeuib.ttf"):
            if os.path.exists(p):
                _FONT[0] = bpy.data.fonts.load(p)
                break
    return _FONT[0]


def hud_mat(color):
    """Materiau emissif pur (couleur exacte, insensible a l'eclairage)."""
    if color in _HUD and _HUD[color].name in bpy.data.materials:
        return _HUD[color]
    m = bpy.data.materials.new("hud_" + color)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    em = nt.nodes.new("ShaderNodeEmission")
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    r, g, b = hex_to_linear(color)
    em.inputs["Color"].default_value = (r, g, b, 1)
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    m.diffuse_color = (r, g, b, 1)
    _HUD[color] = m
    return m


def text3d(body, size, color="white", loc=(0, 0, 0), rot=(0, 0, 0), parent=None,
           align="CENTER", scale=(1, 1, 1), hud=False, bold=0.0):
    """Texte 3D (police Arial gras si presente). hud=True : emissif (surimpression),
    sinon peinture (materiau plat eclaire). `size` en metres (hauteur d'em)."""
    cu = bpy.data.curves.new("txt", "FONT")
    cu.body, cu.size, cu.align_x, cu.align_y = body, size, align, "CENTER"
    cu.offset = bold
    f = _font()
    if f:
        cu.font = f
    o = bpy.data.objects.new("txt", cu)
    link(o)
    o.data.materials.append(hud_mat(color) if hud else mat(color, 0.9))
    o.visible_shadow = False
    if parent:
        o.parent = parent
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    o.scale = scale
    return o


class _Frame:
    """Geometrie du cadre a 1 m de la camera (fx, fy dans [-1, 1])."""

    def __init__(self):
        cam = bpy.context.scene.camera
        self.cam = cam
        self.hw = math.tan(cam.data.angle / 2.0)          # demi-largeur a 1 m
        self.hh = self.hw * 960.0 / 540.0   # cadre portrait 540x960 (la resolution est fixee apres build)
        self.W = 2 * self.hw

    def loc(self, fx, fy, d=1.0):
        return (fx * self.hw * d, fy * self.hh * d, -d)


def hud_pill(ctx, text, fy, color="white", size=0.075, t0=0.0, t1=None, fx=0.0,
             bg="#2b2f33", min_w=0.0):
    """Bandeau texte colle a l'ecran. size = hauteur d'em en fraction de la largeur
    d'image (0.075 ~ 40 px sur 540). fy dans [-1 (bas), 1 (haut)]. Retourne les objets."""
    fr = _Frame()
    lines = text.split("\n")
    wfrac = max(max(len(s) for s in lines) * size * 0.54 + size * 1.0, min_w)
    wfrac = min(wfrac, 0.97)
    hfrac = len(lines) * size * 1.12 + size * 0.5
    x, y, z = fr.loc(fx, fy)
    pill = box("hud_bg", (wfrac * fr.W, hfrac * fr.W, 0.004), (x, y, z - 0.003), color=bg,
               parent=fr.cam, bevel=min(0.028, hfrac * fr.W * 0.3), material=hud_mat(bg))
    pill.visible_shadow = False
    t = text3d(text, size * fr.W, color, (x, y, z), parent=fr.cam, hud=True)
    objs = [pill, t]
    visible_between(objs, ctx, t0, t1)
    return objs


def _steps(ctx, fn, step):
    """[(valeur, t0, t1)] : plages de temps ou fn(t) arrondie a `step` est constante."""
    out = []
    for f in range(1, ctx.frames + 1):
        t = (f - 1) / ctx.fps
        v = int(round(fn(t) / step) * step)
        if out and out[-1][0] == v:
            out[-1][2] = t + 1.0 / ctx.fps
        else:
            out.append([v, t, t + 1.0 / ctx.fps])
    out[-1][2] = None
    return out


def speed_hud(ctx, speed_fn, step=10, fy=0.86, size=0.1, color="white", bg="#2b2f33"):
    """Compteur de vitesse (nombre + 'km/h') en haut de l'image."""
    fr = _Frame()
    x, y, z = fr.loc(0, fy)
    w, h = 0.64, size * 1.55
    pill = box("spd_bg", (w * fr.W, h * fr.W, 0.004), (x, y, z - 0.003), color=bg, parent=fr.cam,
               bevel=0.03, material=hud_mat(bg))
    pill.visible_shadow = False
    text3d("km/h", size * 0.5 * fr.W, "#e5e5e5", (x + 0.1 * fr.W, y, z), parent=fr.cam, hud=True,
           align="LEFT")
    for v, a, b in _steps(ctx, speed_fn, step):
        o = text3d(str(v), size * fr.W, color, (x - 0.07 * fr.W, y, z), parent=fr.cam,
                   hud=True, align="RIGHT")
        visible_between([o], ctx, a, b)


def chrono_hud(ctx, t_start, t_stop, fy=0.86, size=0.1, color="white", bg="#2b2f33",
               stop_color="#58cc02", step=0.5):
    """Chronometre 'x,x s' entre t_start et t_stop (puis fige en stop_color)."""
    fr = _Frame()
    x, y, z = fr.loc(0, fy)
    w, h = 0.5, size * 1.55
    pill = box("chr_bg", (w * fr.W, h * fr.W, 0.004), (x, y, z - 0.003), color=bg, parent=fr.cam,
               bevel=0.03, material=hud_mat(bg))
    pill.visible_shadow = False
    visible_between([pill], ctx, t_start)
    n = int(round((t_stop - t_start) / step))
    for i in range(n + 1):
        v = i * step
        last = i == n
        o = text3d(("%.1f s" % v).replace(".", ","), size * fr.W, stop_color if last else color,
                   (x, y, z), parent=fr.cam, hud=True)
        visible_between([o], ctx, t_start + v, None if last else t_start + v + step)


def wipers(ctx, period=1.5, fy=-0.93):
    """Deux balais d'essuie-glace sur le pare-brise (en bas), balayage continu."""
    fr = _Frame()
    d = 1.1   # derriere les bandeaux (d = 1)
    for k, fx in enumerate((-0.35, 0.45)):
        piv = group("wiper", fr.loc(fx, fy, d), parent=fr.cam)
        blade = box("blade", (0.55, 0.022, 0.006), (0.275, 0, 0), color="black", parent=piv,
                    material=hud_mat("#101214"))
        blade.visible_shadow = False
        keys, t, up = [], 0.0, False
        while t <= ctx.seconds + period:
            keys.append((ctx.t(t), (0, 0, 70 if up else 120)))
            up = not up
            t += period / 2.0
        from .anim import interp
        with interp("BEZIER"):
            for f, rot in keys:
                piv.rotation_euler = [math.radians(a) for a in rot]
                piv.keyframe_insert("rotation_euler", frame=f)


# --------------------------------------------------------------------------- sol, route
def _quads(name, rects, z, color, shadow=False, roughness=0.9, material=None):
    verts, faces = [], []
    for x0, x1, y0, y1 in rects:
        b = len(verts)
        verts += [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)]
        faces.append((b, b + 1, b + 2, b + 3))
    return mesh_obj(name, verts, faces, color, shadow=shadow, roughness=roughness,
                    material=material)


def paint(name, x0, x1, y0, y1, color, ctx=None, t0=0.0, t1=None, z=0.07, glow=0.0):
    """Bande peinte au sol (rectangle), visible de t0 a t1. glow>0 : emissive (nuit)."""
    o = _quads(name, [(x0, x1, y0, y1)], z, color,
               material=mat(color, 0.9, emit=glow, unique="glow") if glow else None)
    if ctx is not None and (t0 > 0 or t1 is not None):
        visible_between([o], ctx, t0, t1)
    return o


def ground_label(body, x, y, size=3.0, color="white", stretch=2.4, ctx=None, t0=0.0, t1=None):
    """Texte peint a plat sur la chaussee, lisible depuis le conducteur."""
    o = text3d(body, size, color, (x, y, 0.09), scale=(1, stretch, 1))
    if ctx is not None and (t0 > 0 or t1 is not None):
        visible_between([o], ctx, t0, t1)
    return o


def _boxes(name, specs, color, roughness=0.8, shadow=True):
    verts, faces = [], []
    for cx, cy, cz, sx, sy, sz in specs:
        b = len(verts)
        for dx in (-1, 1):
            for dy in (-1, 1):
                for dz in (-1, 1):
                    verts.append((cx + dx * sx / 2, cy + dy * sy / 2, cz + dz * sz / 2))
        idx = lambda i, j, k: b + i * 4 + j * 2 + k
        for quad in (((0, 0, 0), (0, 0, 1), (0, 1, 1), (0, 1, 0)),
                     ((1, 0, 0), (1, 1, 0), (1, 1, 1), (1, 0, 1)),
                     ((0, 0, 0), (1, 0, 0), (1, 0, 1), (0, 0, 1)),
                     ((0, 1, 0), (0, 1, 1), (1, 1, 1), (1, 1, 0)),
                     ((0, 0, 0), (0, 1, 0), (1, 1, 0), (1, 0, 0)),
                     ((0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1))):
            faces.append(tuple(idx(*q) for q in quad))
    return mesh_obj(name, verts, faces, color, shadow=shadow, roughness=roughness)


def carriageway(x0, lanes, y0, y1, lane_w=3.5, asphalt="asphalt", wet=False, shoulder_r=2.5,
                shoulder_l=0.0, dash=3.0, gap=9.0):
    """Chaussee de `lanes` voies de x0 a x0+lanes*lane_w, de y0 a y1 ; separateurs
    pointilles, rives continues, accotement droit. Retourne (x1, centres_de_voie)."""
    x1 = x0 + lanes * lane_w
    rough = 0.22 if wet else 0.9
    _quads("asphalt", [(x0, x1, y0, y1)], 0.02, asphalt, roughness=rough)
    if shoulder_r:
        _quads("shoulder_r", [(x1, x1 + shoulder_r, y0, y1)], 0.02, "#6d737b", roughness=rough)
    if shoulder_l:
        _quads("shoulder_l", [(x0 - shoulder_l, x0, y0, y1)], 0.02, "#6d737b", roughness=rough)
    marks = []
    for k in range(1, lanes):
        x = x0 + k * lane_w
        y = y0
        while y < y1:
            marks.append((x - 0.07, x + 0.07, y, min(y1, y + dash)))
            y += dash + gap
    _quads("lane_dash", marks, 0.045, "white")
    _quads("edges", [(x0 + 0.12, x0 + 0.3, y0, y1), (x1 - 0.3, x1 - 0.12, y0, y1)], 0.045, "white")
    return x1, [x0 + lane_w * (k + 0.5) for k in range(lanes)]


def guardrail(x, y0, y1, step=4.0, color="#cdd3d9"):
    """Glissiere metallique (rail + poteaux) en x de y0 a y1."""
    posts = [(x, y, 0.4, 0.1, 0.1, 0.8) for y in _frange(y0, y1, step)]
    posts.append((x, (y0 + y1) / 2, 0.62, 0.08, y1 - y0, 0.3))
    return _boxes("guardrail", posts, color)


def _frange(a, b, s):
    out, v = [], a
    while v <= b:
        out.append(v)
        v += s
    return out


def pole_marker(x, y, height=3.2, ctx=None, glow=0.0):
    """Poteau blanc a bande rouge (repere fixe de bord de route)."""
    r = group("poteau", (x, y, 0))
    em = (lambda c: mat(c, 0.6, emit=glow, unique="pole")) if glow else (lambda c: None)
    cyl("pole", 0.16, height, (0, 0, height / 2), color="white", parent=r, seg=10,
        material=em("white"))
    cyl("band", 0.17, 0.5, (0, 0, height * 0.7), color="red", parent=r, seg=10,
        material=em("red"))
    return r


# --------------------------------------------------------------------------- vehicules
def brake_lights(vehicle, ctx, t_on, y_back=-2.2, half_w=0.7, z=0.82, size=(0.5, 0.08, 0.26)):
    """Feux stop (2 + feu central) allumes a partir de t_on (s)."""
    objs = []
    for s in (-1, 0, 1):
        sz = (size[0] if s else size[0] * 1.4, size[1], size[2] * (0.5 if s == 0 else 1))
        z_ = z + (0.55 if s == 0 else 0.0)
        objs.append(box("brake", sz, (s * half_w, y_back, z_), color="#ff1f1f", parent=vehicle,
                        material=mat("#ff1f1f", 0.4, emit=2.5, unique="brake")))
    visible_between(objs, ctx, t_on)
    return objs


def headlights(rig, energy=4000.0, spread=62.0, blend=0.8, height=0.75, tilt=-3.0):
    """Deux phares (spots) sur le rig, pour le conducteur de nuit."""
    out = []
    for sx in (-0.6, 0.6):
        d = bpy.data.lights.new("headlight", "SPOT")
        d.energy, d.color = energy, (1.0, 0.95, 0.8)
        d.spot_size, d.spot_blend, d.shadow_soft_size = math.radians(spread), blend, 0.1
        o = bpy.data.objects.new("headlight", d)
        link(o)
        o.parent = rig
        o.location = (sx, 1.6, height)
        o.rotation_euler = (math.radians(90 + tilt), 0, 0)
        out.append(o)
    return out


# --------------------------------------------------------------------------- icones HUD
def hud_danger(ctx, fx, fy, size=0.16, t0=0.0, t1=None):
    """Pictogramme 'danger' (triangle rouge, fond blanc, '!') a l'ecran."""
    fr = _Frame()
    x, y, z = fr.loc(fx, fy)
    R = size * fr.W * 0.6

    def tri(r, dz, col, dy=0.0):
        pts = [(x + r * math.cos(math.radians(90 + 120 * i)), y + dy + r * math.sin(math.radians(90 + 120 * i)),
                z + dz) for i in range(3)]
        o = mesh_obj("hud_tri", pts, [(0, 1, 2)], col, parent=fr.cam, material=hud_mat(col),
                     shadow=False)
        return o
    objs = [tri(R, -0.002, "#ff4b4b"), tri(R * 0.7, -0.001, "white", -R * 0.08)]
    objs.append(text3d("!", R * 0.95, "#2b2f33", (x, y - R * 0.12, z), parent=fr.cam, hud=True))
    visible_between(objs, ctx, t0, t1)
    return objs
