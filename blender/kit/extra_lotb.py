"""Ajouts lot B (additifs, n'altere pas le kit) : cinematique par profil de vitesse,
ambulance, retroviseur interieur (diorama miniature), texte 3D, temoin de clignotant,
passage a niveau, balise, regle au sol, chronometre.
Usage dans une scene : from kit.extra_lotb import *   (apres from kit import *)"""
import math
import bpy
from .core import group, box, cyl, link, mesh_obj
from .materials import mat
from .anim import move, keyframe_prop, interp
from .vehicles import _wheels, _lights
from .props import sign

# --------------------------------------------------------------------------- cinematique
def kmh(v):
    return v / 3.6


def speed_profile(keys):
    """keys=[(t, v m/s)], vitesse lineaire entre cles -> fonction s(t) (distance, m)."""
    def s(t):
        acc, (t0, v0) = 0.0, keys[0]
        if t <= t0:
            return v0 * (t - t0)
        for t1, v1 in keys[1:]:
            if t <= t1:
                u = t - t0
                a = (v1 - v0) / (t1 - t0)
                return acc + v0 * u + a * u * u / 2
            acc += (v0 + v1) / 2 * (t1 - t0)
            t0, v0 = t1, v1
        return acc + v0 * (t - t0)
    return s


def smooth(keys):
    """keys=[(t, valeur)] -> fonction t->valeur, smoothstep entre cles."""
    def f(t):
        if t <= keys[0][0]:
            return keys[0][1]
        for (t0, a), (t1, b) in zip(keys, keys[1:]):
            if t <= t1:
                u = (t - t0) / (t1 - t0)
                u = u * u * (3 - 2 * u)
                return a + (b - a) * u
        return keys[-1][1]
    return f


def drive(obj, ctx, fx, fy, t0=0.0, t1=None, z=0.0, step=2, yaw_extra=0.0, min_speed=6.0):
    """Anime obj sur (fx(t), fy(t)), cap deduit de la trajectoire."""
    t1 = ctx.seconds if t1 is None else t1
    fa, fb = int(round(ctx.t(t0))), int(round(ctx.t(t1)))
    keys, prev, last_yaw = [], None, 0.0
    for f in list(range(fa, fb, step)) + [fb]:
        t = (f - 1) / ctx.fps
        e = 0.02
        dx, dy = fx(t + e) - fx(t - e), fy(t + e) - fy(t - e)
        dy = math.copysign(max(abs(dy), min_speed * 2 * e), dy if dy else 1.0)
        yaw = math.degrees(math.atan2(-dx, dy))
        last_yaw = yaw
        keys.append((f, (fx(t), fy(t), z), (0, 0, yaw + yaw_extra)))
    return move(obj, keys)


def _tree(obj):
    yield obj
    for c in obj.children:
        yield from _tree(c)


def hide_between(obj, ctx, intervals):
    """Visible seulement dans les intervalles [(t0, t1)] (secondes) ; s'applique aussi
    aux enfants (hide_render n'est pas herite)."""
    iv = sorted(intervals)
    ks = [(1, iv[0][0] > 0)]
    for a, b in iv:
        ks += [(max(1, int(ctx.t(a))), False), (int(ctx.t(b)), True)]
    for o in _tree(obj):
        if o.type != "EMPTY":
            keyframe_prop(o, "hide_render", ks, kind="CONSTANT")
    return obj


def flash_keys(ctx, t0, t1, period=0.35):
    """[(frame, etat)] alternant allume/eteint entre t0 et t1 (clignotant)."""
    out, t, on = [], t0, True
    while t < t1:
        out.append((int(ctx.t(t)), on))
        on = not on
        t += period / 2
    out.append((int(ctx.t(t1)), False))
    return out


# --------------------------------------------------------------------------- ambulance
SIREN = "#2d9bff"


def ambulance(name="ambulance", loc=(0, 0, 0), rot_z=0.0, ctx=None, flash=(0.0, 99.0)):
    """Ambulance blanche et orange, gyrophare bleu qui alterne gauche/droite."""
    r = group(name, loc, (0, 0, rot_z))
    box("lower", (2.05, 5.7, 0.8), (0, 0, 0.85), color="white", parent=r, bevel=0.1)
    box("cargo", (2.05, 3.9, 1.15), (0, -0.9, 1.78), color="white", parent=r, bevel=0.1)
    box("cab", (2.0, 1.55, 0.95), (0, 1.9, 1.62), color="white", parent=r, bevel=0.1)
    box("windshield", (1.7, 0.08, 0.6), (0, 2.68, 1.7), color="glass", parent=r, roughness=0.3)
    for s in (-1, 1):
        box("side_glass", (0.06, 1.0, 0.5), (s * 1.0, 1.9, 1.72), color="glass", parent=r)
        box("stripe", (0.07, 5.0, 0.3), (s * 1.03, -0.1, 1.15), color="orange", parent=r)
        box("cross", (0.07, 0.9, 0.3), (s * 1.03, -1.6, 1.95), color="red", parent=r)
        box("cross2", (0.07, 0.3, 0.9), (s * 1.03, -1.6, 1.95), color="red", parent=r)
    box("stripe_f", (1.9, 0.07, 0.3), (0, 2.88, 0.95), color="orange", parent=r)
    box("stripe_b", (2.0, 0.07, 0.3), (0, -2.88, 0.95), color="orange", parent=r)
    box("bar", (1.7, 0.45, 0.1), (0, 1.5, 2.28), color="black", parent=r)
    _wheels(r, (-0.92, 0.92), (-1.9, 1.9), r=0.38)
    _lights(r, 2.88, -2.88, 2.0, 0.85, False)
    lamps = []
    for s in (-1, 1):
        for y, z, sz in ((1.5, 2.42, (0.7, 0.42, 0.24)), (2.9, 0.98, (0.4, 0.08, 0.14)),
                         (-2.9, 1.5, (0.3, 0.08, 0.14))):
            lamps.append((s, box("siren", sz, (s * (0.42 if y == 1.5 else 0.6), y, z), color=SIREN,
                                 parent=r, material=mat(SIREN, 0.4, emit=14.0, unique="siren"))))
    if ctx:
        for s, lamp in lamps:
            lamp.visible_shadow = False
            ks = flash_keys(ctx, flash[0], min(flash[1], ctx.seconds), 0.22)
            ks = [(f, (on if s > 0 else not on)) for f, on in ks]
            ks = [(f, not on) for f, on in ks]  # hide_render = not visible
            keyframe_prop(lamp, "hide_render", [(1, True)] + ks, kind="CONSTANT")
    return r


# --------------------------------------------------------------------------- texte 3D
def label3d(text, loc, size=0.3, color="white", parent=None, rot=(90, 0, 0), emit=1.5,
            name="label"):
    """Texte plat (police Blender). rot=(90,0,0) : face a la camera (regard +Y) ;
    rot=(0,0,0) : pose a plat sur le sol, lisible depuis -Y."""
    cu = bpy.data.curves.new(name, "FONT")
    cu.body, cu.size = text, size
    cu.align_x, cu.align_y = "CENTER", "CENTER"
    o = bpy.data.objects.new(name, cu)
    link(o)
    o.data.materials.append(mat(color, 0.6, emit=emit, unique="txt"))
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    o.visible_shadow = False
    if parent:
        o.parent = parent
    return o


# --------------------------------------------------------------------------- cabine
def blinker(rig, ctx, side, t0, t1, period=0.7):
    """Temoin de clignotant (fleche ambre) sur le tableau de bord. side=-1 gauche, 1 droite."""
    pts = [(-0.08, -0.025), (0.0, -0.025), (0.0, -0.06), (0.08, 0.0), (0.0, 0.06), (0.0, 0.025),
           (-0.08, 0.025)]
    verts = [(side * x, 0.0, z) for x, z in pts]
    face = [tuple(range(len(pts)))]
    pos = (side * 0.3, 0.8, 1.02)
    mesh_obj("blk_off", verts, face, "lamp_off", parent=rig, loc=pos, shadow=False)
    on = mesh_obj("blk_on", verts, face, "orange", parent=rig, loc=(pos[0], pos[1] - 0.004, pos[2]),
                  shadow=False, material=mat("#ffb300", 0.4, emit=6.0, unique="blink"))
    ks = flash_keys(ctx, t0, t1, period)
    keyframe_prop(on, "hide_render", [(1, True)] + [(f, not s) for f, s in ks], kind="CONSTANT")
    return on


# --------------------------------------------------------------------------- retroviseur
MIRROR_Y, MIRROR_Z = 0.9, 1.56


def rear_mirror(rig, horizon_z=None, road="#5b6168", land="#8fd14f", sky="#bfe6ff"):
    """Retroviseur interieur : cadre + decor miniature (route qui fuit vers l'horizon).
    Retourne le groupe racine (enfant du rig) ; y de la glace = MIRROR_Y - 0.02."""
    m = group("mirror", (0, 0, 0), parent=rig)
    box("frame", (0.40, 0.03, 0.14), (0, MIRROR_Y, MIRROR_Z), color="black", parent=m, bevel=0.012)
    box("stalk", (0.03, 0.03, 0.09), (0, MIRROR_Y + 0.02, MIRROR_Z + 0.115), color="black", parent=m)
    yg = MIRROR_Y - 0.0165
    hz = MIRROR_Z - 0.012
    box("m_sky", (0.37, 0.002, 0.118), (0, yg, MIRROR_Z), color=sky, parent=m)
    box("m_land", (0.37, 0.002, 0.06), (0, yg - 0.001, MIRROR_Z - 0.059 + 0.0), color=land,
        parent=m).location.z = hz - 0.03
    z0 = MIRROR_Z - 0.057
    verts = [(-0.11, yg - 0.002, z0), (0.11, yg - 0.002, z0), (0.006, yg - 0.002, hz),
             (-0.006, yg - 0.002, hz)]
    mesh_obj("m_road", verts, [(0, 1, 2, 3)], road, parent=m, shadow=False)
    # axe discontinu
    for i in range(3):
        zz = z0 + 0.012 + i * 0.013
        w = 0.002 * (1 - i * 0.28)
        box("m_dash", (w, 0.001, 0.007 * (1 - i * 0.2)), (0, yg - 0.003, zz), color="white", parent=m)
    return m


def mirror_vehicle(mirror, ctx, maker, cam_xy, obj_xy, t0, t1, k=0.55, dmin=4.5,
                   smax=0.034, step=2, xlim=0.12):
    """Place un vehicule miniature dans le retroviseur d'apres sa position reelle.
    maker() -> vehicule (cree par l'appelant, face +Y). cam_xy(t), obj_xy(t) -> (x, y).
    Le vehicule est vu de face (rot 180) ; il grossit en approchant."""
    v = maker()
    v.parent = mirror
    keys_loc, keys_sc, vis = [], [], []
    fa, fb = int(round(ctx.t(t0))), int(round(ctx.t(t1)))
    for f in list(range(fa, fb, step)) + [fb]:
        t = (f - 1) / ctx.fps
        cx, cy = cam_xy(t)
        ox, oy = obj_xy(t)
        d = cy - oy
        ok = d >= dmin
        dd = max(d, dmin)
        s = min(smax, k / (dd + 5.0))
        mx = max(-xlim, min(xlim, (ox - cx) * s * 0.45))
        zg = MIRROR_Z - 0.052 + 0.04 * (dd / (15.0 + dd))
        keys_loc.append((f, (mx, MIRROR_Y - 0.026, zg), (0, 0, 180)))
        keys_sc.append((f, (s, s * 0.12, s)))
        vis.append((f, not ok))
    move(v, keys_loc)
    with interp("LINEAR"):
        for f, sc in keys_sc:
            v.scale = sc
            v.keyframe_insert("scale", frame=f)
    keyframe_prop(v, "hide_render", vis, kind="CONSTANT")
    return v


# --------------------------------------------------------------------------- decor
def balise(loc, scale=1.6, parent=None):
    """Poteau de balise (delineateur) blanc, bande noire, catadioptre rouge."""
    r = group("balise", loc, parent=parent)
    r.scale = (scale,) * 3
    box("post", (0.14, 0.1, 1.1), (0, 0, 0.55), color="white", parent=r, bevel=0.02)
    box("band", (0.145, 0.105, 0.2), (0, 0, 0.86), color="black", parent=r)
    box("refl", (0.1, 0.02, 0.1), (0, -0.06, 0.86), color="red", parent=r,
        material=mat("red", 0.4, emit=1.0, unique="refl"))
    return r


def guardrail(y0, y1, x, parent=None, color="#c9cfd4"):
    """Glissiere de securite le long de y (x fixe)."""
    L = y1 - y0
    r = group("guardrail", parent=parent)
    box("rail", (0.12, L, 0.32), (x, (y0 + y1) / 2, 0.6), color=color, parent=r, roughness=0.5)
    box("rail2", (0.1, L, 0.12), (x, (y0 + y1) / 2, 0.38), color=color, parent=r, roughness=0.5)
    n = int(L // 4)
    for i in range(n + 1):
        box("post", (0.1, 0.1, 0.7), (x, y0 + L * i / max(1, n), 0.35), color="grey", parent=r)
    return r


def ground_gate(y, x0, x1, color="gold", width=0.35, z=0.025):
    """Bande de reperage au sol traversant la chaussee en y (portique de mesure)."""
    return box("gate", (x1 - x0, width, 0.01), ((x0 + x1) / 2, y, z), color=color)


def saint_andre(loc, rot_z=0.0, scale=1.6, parent=None):
    """Croix de Saint-Andre (X rouge et blanc) sur poteau, face a -Y."""
    r = group("croix_sa", loc, (0, 0, rot_z), parent)
    zc = 2.5 * scale / 1.6
    cyl("pole", 0.05 * scale / 1.6, zc, (0, 0.05, zc / 2), color="grey", parent=r, seg=6)
    cz = zc + 0.1
    L = 1.3 * scale / 1.6
    for sgn in (-1, 1):
        box("arm_r", (L, 0.04, 0.26 * scale / 1.6), (0, 0, cz), (0, sgn * 38, 0), color="red", parent=r)
        box("arm_w", (L * 0.92, 0.04, 0.12 * scale / 1.6), (0, -0.025, cz), (0, sgn * 38, 0),
            color="white", parent=r)
    return r


def a7_sign(loc, rot_z=0.0, scale=1.9, parent=None):
    """Triangle de danger 'passage a niveau avec barrieres' (AB-like A7) : picto barriere."""
    r = sign("danger", loc, rot_z, scale, True, parent)
    for c in r.children:
        if c.name.startswith("bang"):
            c.hide_render = True
    zc = (2.2 * scale / 1.7 + 0.3) + 0.45 * scale * 0.6 - 0.45 * scale * 0.2
    s = scale / 1.9
    box("pn_bar", (0.46 * s, 0.03, 0.05 * s), (0, -0.045, zc - 0.05 * s), color="black", parent=r)
    box("pn_bar_r", (0.18 * s, 0.03, 0.05 * s), (-0.14 * s, -0.05, zc - 0.05 * s), color="red", parent=r)
    for sx in (-1, 1):
        box("pn_post", (0.05 * s, 0.03, 0.26 * s), (sx * 0.19 * s, -0.045, zc - 0.17 * s), color="black",
            parent=r)
    return r


def level_crossing(y, road_w=8.0, depth=3.0, parent=None, span=60.0):
    """Voies ferrees (2 rails + traverses) traversant la route en x, centrees en y."""
    r = group("railway", (0, y, 0), parent=parent)
    box("bed", (span, depth + 1.4, 0.05), (0, 0, 0.025), color="#8c8176", parent=r, roughness=1.0)
    for i in range(-int(span / 2 / 0.8), int(span / 2 / 0.8)):
        box("sleeper", (0.3, depth + 0.5, 0.07), (i * 0.8, 0, 0.06), color="#6b4a2f", parent=r)
    for dy in (-0.72, 0.72):
        box("rail", (span, 0.12, 0.12), (0, dy * 1.0, 0.13), color="#9aa3ab", parent=r, roughness=0.4)
    box("deck", (road_w, depth, 0.09), (0, 0, 0.06), color="asphalt_dark", parent=r)
    return r


def barrier_up(loc, rot_z=0.0, parent=None):
    """Barriere de PN en position haute (levee) : mat a bandes rouge/blanc + boitier."""
    r = group("barriere", loc, (0, 0, rot_z), parent)
    box("housing", (0.5, 0.5, 1.0), (0, 0, 0.5), color="black", parent=r, bevel=0.04)
    for i in range(6):
        box("seg", (0.12, 0.12, 0.62), (0, 0, 1.3 + i * 0.62), color="red" if i % 2 == 0 else "white",
            parent=r)
    return r


def crossing_lights(loc, rot_z=0.0, scale=1.5, parent=None):
    """Feux de PN eteints (2 lanternes rouges eteintes sur mat)."""
    r = group("pn_feux", loc, (0, 0, rot_z), parent)
    zc = 2.8 * scale / 1.5
    cyl("pole", 0.06, zc, (0, 0.05, zc / 2), color="grey", parent=r, seg=6)
    box("lamp_bar", (0.9 * scale / 1.5, 0.12, 0.3 * scale / 1.5), (0, 0, zc), color="black", parent=r,
        bevel=0.03)
    for sx in (-1, 1):
        cyl("lamp", 0.1 * scale / 1.5, 0.05, (sx * 0.28 * scale / 1.5, -0.08, zc), (90, 0, 0),
            color="lamp_off", parent=r, seg=14)
    return r


def ruler_ground(length=1.6, loc=(0, 0, 0), text="1,6 m", parent=None, size=0.9):
    """Regle posee au sol, du x=0 vers -x sur `length` m (extremite 0 contre l'obstacle),
    graduee, avec libelle a plat devant."""
    r = group("regle", loc, parent=parent)
    box("band", (length, 0.34, 0.015), (-length / 2, 0, 0.04), color="gold", parent=r)
    n = int(round(length / 0.1))
    for i in range(n + 1):
        h = 0.2 if i % 5 == 0 else 0.1
        box("tick", (0.025, h, 0.016), (-i * 0.1, 0.17 - h / 2 + 0.0, 0.05), color="black", parent=r)
    for x in (0.0, -length):
        box("cap", (0.06, 0.6, 0.02), (x, 0, 0.05), color="red", parent=r)
    label3d(text, (-length / 2, 1.1, 0.07), size, "white", r, (0, 0, 0), emit=1.0, name="regle_txt")
    return r


def chrono_hud(rig, ctx, t_start, duration, t_show_end, step=0.1, loc=(0, 1.15, 1.43),
               size=0.07, color_end="red", prefix="", reset_after=None):
    """Chronometre en surimpression : compte de 0,0 a `duration` s a partir de t_start,
    reste affiche (couleur_fin) jusqu'a t_show_end. Un objet texte par valeur."""
    n = int(round(duration / step))
    panel = box("chrono_bg", (0.34, 0.01, 0.1), (loc[0], loc[1] + 0.01, loc[2]), color="black",
                parent=rig, bevel=0.02)
    keyframe_prop(panel, "hide_render", [(1, True), (int(ctx.t(t_start)), False),
                                         (int(ctx.t(t_show_end)), True)], kind="CONSTANT")
    objs = []
    for i in range(n + 1):
        val = ("%.1f" % (i * step)).replace(".", ",") + " s"
        last = i == n
        o = label3d(prefix + val, loc, size, color_end if last else "white", rig, emit=2.0, name="chrono")
        o.location = (loc[0], loc[1], loc[2] - 0.005)
        a = t_start + i * step
        b = t_show_end if last else t_start + (i + 1) * step
        keyframe_prop(o, "hide_render", [(1, True), (max(1, int(ctx.t(a))), False),
                                         (int(ctx.t(b)), True)], kind="CONSTANT")
        objs.append(o)
    return panel, objs
