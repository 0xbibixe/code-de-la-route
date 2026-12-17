"""Arbres, batiments, feux tricolores, panneaux, mobilier urbain."""
import math
import random
import bpy
import bmesh
from .core import group, box, cyl, cone, sphere, mesh_obj
from .materials import mat
from .anim import keyframe_prop


# ----- vegetation / batiments ------------------------------------------------
def tree(loc=(0, 0, 0), scale=1.0, color="darkgreen", kind="round", parent=None):
    r = group("tree", loc, parent=parent)
    r.scale = (scale,) * 3
    cyl("trunk", 0.18, 1.6, (0, 0, 0.8), color="trunk", parent=r, seg=6)
    if kind == "cone":
        for i, (rad, z) in enumerate(((1.5, 2.0), (1.15, 3.0), (0.8, 3.9))):
            cone("leaf", rad, 1.6, (0, 0, z), color=color, parent=r, seg=7)
    else:
        sphere("leaf", 1.35, (0, 0, 2.6), color, r, scale=(1, 1, 0.95))
        sphere("leaf", 0.9, (0.55, 0.2, 3.3), "green", r)
    return r


def scatter_trees(area, n, seed=1, avoid=(), kind="round", parent=None):
    """Arbres aleatoires dans area=(x0,x1,y0,y1) hors zones avoid=[(x0,x1,y0,y1)]."""
    rnd = random.Random(seed)
    out, tries = [], 0
    while len(out) < n and tries < n * 30:
        tries += 1
        x, y = rnd.uniform(area[0], area[1]), rnd.uniform(area[2], area[3])
        if any(a[0] <= x <= a[1] and a[2] <= y <= a[3] for a in avoid):
            continue
        out.append(tree((x, y, 0), rnd.uniform(0.8, 1.5), rnd.choice(("darkgreen", "green")),
                        kind, parent))
    return out


def _windows(name, w, d, h, floors, color="glass", parent=None):
    verts, faces = [], []
    cols_x, cols_y = max(1, int(w // 2.6)), max(1, int(d // 2.6))
    for f in range(floors):
        z0 = 1.2 + f * 3.0
        for face, (n_cols, span) in enumerate(((cols_x, w), (cols_x, w), (cols_y, d), (cols_y, d))):
            for c in range(n_cols):
                u = -span / 2 + (c + 0.5) * span / n_cols
                a, b = u - 0.55, u + 0.55
                e = 0.02
                if face == 0:
                    q = [(a, -d / 2 - e, z0), (b, -d / 2 - e, z0), (b, -d / 2 - e, z0 + 1.4), (a, -d / 2 - e, z0 + 1.4)]
                elif face == 1:
                    q = [(b, d / 2 + e, z0), (a, d / 2 + e, z0), (a, d / 2 + e, z0 + 1.4), (b, d / 2 + e, z0 + 1.4)]
                elif face == 2:
                    q = [(-w / 2 - e, b, z0), (-w / 2 - e, a, z0), (-w / 2 - e, a, z0 + 1.4), (-w / 2 - e, b, z0 + 1.4)]
                else:
                    q = [(w / 2 + e, a, z0), (w / 2 + e, b, z0), (w / 2 + e, b, z0 + 1.4), (w / 2 + e, a, z0 + 1.4)]
                i = len(verts)
                verts += q
                faces.append((i, i + 1, i + 2, i + 3))
    return mesh_obj(name, verts, faces, color, parent=parent, roughness=0.3, shadow=False)


def building(loc=(0, 0, 0), size=(8, 8, 9), color="wall", roof="roof", windows=True,
             rot_z=0.0, parent=None):
    """Cube-batiment ; size=(largeur X, profondeur Y, hauteur Z) ; loc = centre au sol."""
    w, d, h = size
    r = group("building", loc, (0, 0, rot_z), parent)
    box("walls", (w, d, h), (0, 0, h / 2), color=color, parent=r, bevel=0.1)
    box("roof", (w + 0.5, d + 0.5, 0.35), (0, 0, h + 0.17), color=roof, parent=r)
    if windows:
        floors = max(1, int((h - 1.0) // 3.0))
        _windows("windows", w, d, h, floors, parent=r)
    return r


def building_row(p0, p1, setback=3.0, seed=1, height=(6, 14), depth=8.0, gap=1.5,
                 parent=None, colors=("wall", "wall2", "wall3")):
    """Alignement de batiments le long de p0->p1 ; setback>0 = a gauche de p0->p1."""
    rnd = random.Random(seed)
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    L = math.hypot(dx, dy)
    ux, uy = dx / L, dy / L
    nx, ny = -uy, ux
    sgn = 1 if setback >= 0 else -1
    s, out = 0.0, []
    rot = math.degrees(math.atan2(uy, ux))
    while s < L:
        w = rnd.uniform(6, 11)
        if s + w > L:
            break
        c = s + w / 2
        off = abs(setback) + depth / 2
        loc = (p0[0] + ux * c + nx * off * sgn, p0[1] + uy * c + ny * off * sgn, 0)
        out.append(building(loc, (w, depth, rnd.uniform(*height)), rnd.choice(colors),
                            rot_z=rot, parent=parent))
        s += w + gap
    return out


# ----- mobilier --------------------------------------------------------------
def bollard(loc, color="red", parent=None):
    r = group("bollard", loc, parent=parent)
    cyl("post", 0.12, 0.9, (0, 0, 0.45), color=color, parent=r, seg=8)
    cyl("band", 0.125, 0.12, (0, 0, 0.7), color="white", parent=r, seg=8)
    return r


def fence_row(p0, p1, step=2.0, color="white", parent=None):
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    n = max(1, int(math.hypot(dx, dy) // step))
    rot = math.degrees(math.atan2(dy, dx))
    r = group("fence", parent=parent)
    for i in range(n + 1):
        box("post", (0.1, 0.1, 0.9), (p0[0] + dx * i / n, p0[1] + dy * i / n, 0.45), color=color, parent=r)
    box("rail", (math.hypot(dx, dy), 0.06, 0.1), ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, 0.8),
        (0, 0, rot), color=color, parent=r)
    return r


def street_light(loc, rot_z=0.0, on=False, parent=None):
    """Lampadaire ; rot_z oriente le bras (+Y local par defaut)."""
    r = group("street_light", loc, (0, 0, rot_z), parent)
    cyl("pole", 0.08, 6.0, (0, 0, 3.0), color="black", parent=r, seg=8)
    box("arm", (0.1, 1.4, 0.1), (0, 0.65, 6.0), color="black", parent=r)
    box("lamp", (0.4, 0.7, 0.12), (0, 1.3, 5.95), color="gold", parent=r,
        material=mat("gold", 0.4, emit=8.0 if on else 0.0))
    if on:
        L = bpy.data.lights.new("lamp", "POINT")
        L.energy, L.color, L.shadow_soft_size = 1500, (1, 0.85, 0.5), 0.3
        o = bpy.data.objects.new("lamp_light", L)
        bpy.context.scene.collection.objects.link(o)
        o.parent, o.location = r, (0, 1.3, 5.7)
    return r


# ----- feux tricolores -------------------------------------------------------
_LAMPS = (("red", 0.45), ("orange", 0.0), ("green", -0.45))
LAMP_ON = 7.0


def traffic_light(loc, rot_z=0.0, state="red", scale=1.6, parent=None):
    """Feu tricolore sur mat. state : 'red' | 'orange' | 'green' | 'off'.
    Fait face a -Y (usager arrivant du sud) ; tourner via rot_z.
    Chaque lampe = disque eteint + disque emissif dont la visibilite est animee
    (jamais de cle sur un shader : ca recompile EEVEE a chaque frame)."""
    r = group("traffic_light", loc, (0, 0, rot_z), parent)
    cyl("pole", 0.07 * scale, 3.4 * scale, (0, 0, 1.7 * scale), color="black", parent=r, seg=8)
    box("housing", (0.4 * scale, 0.3 * scale, 1.35 * scale), (0, 0, 3.55 * scale), color="black",
        parent=r, bevel=0.04)
    for lamp, dz in _LAMPS:
        z = (3.55 + dz) * scale
        cyl("off_" + lamp, 0.14 * scale, 0.05, (0, -0.16 * scale, z), (90, 0, 0),
            color="lamp_off", parent=r, seg=14)
        on = cyl("on_" + lamp, 0.14 * scale, 0.05, (0, -0.185 * scale, z), (90, 0, 0), color=lamp,
                 parent=r, seg=14, material=mat(lamp, 0.4, emit=LAMP_ON))
        on.visible_shadow = False
        on.hide_render = lamp != state
    return r


def traffic_light_sequence(tl, states):
    """states = [(frame, 'red'|'orange'|'green'|'off')] : bascule instantanee."""
    for lamp, _ in _LAMPS:
        on = next(c for c in tl.children if c.name.startswith("on_" + lamp))
        keyframe_prop(on, "hide_render", [(f, s != lamp) for f, s in states], kind="CONSTANT")
    return tl


# ----- panneaux --------------------------------------------------------------
def _prism(name, pts, thick, y, color, parent):
    """Prisme extrude le long de Y, profil pts (x, z), centre en y."""
    n = len(pts)
    verts = [(p[0], y - thick / 2, p[1]) for p in pts] + [(p[0], y + thick / 2, p[1]) for p in pts]
    faces = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))]
    faces += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    return mesh_obj(name, verts, faces, color, parent=parent, roughness=0.5)


def _ngon(n, R, rot=90.0, sx=1.0):
    return [(R * math.cos(math.radians(rot + 360 * i / n)) * sx,
             R * math.sin(math.radians(rot + 360 * i / n))) for i in range(n)]


SIGN_KINDS = ("yield", "stop", "danger", "forbidden", "mandatory", "priority")


def sign(kind, loc, rot_z=0.0, scale=1.7, pole=True, parent=None):
    """Panneau simple facing -Y (tourner via rot_z). `scale` grossit le panneau
    (1,7 = lisible sur mobile). kind : yield (cedez-le-passage), stop (octogone),
    danger (triangle pointe en haut), forbidden (disque rouge), mandatory
    (disque bleu), priority (losange jaune route prioritaire)."""
    r = group("sign_" + kind, loc, (0, 0, rot_z), parent)
    h = 2.2 * scale / 1.7 + 0.3
    R = 0.45 * scale
    zc = h + R * 0.6
    if pole:
        cyl("pole", 0.045 * scale / 1.7, zc, (0, 0.06, zc / 2), color="grey", parent=r, seg=6)
    fy = -0.02  # decalage des couches vers le conducteur
    if kind == "yield":
        outer = [(x, y) for x, y in _ngon(3, R * 1.18, -90)]
        inner = [(x * 0.62, y * 0.62 + 0.0) for x, y in outer]
        _prism("outer", [(x, y + zc) for x, y in outer], 0.04, 0, "red", r)
        _prism("inner", [(x, y + zc + R * 0.08) for x, y in inner], 0.04, fy, "white", r)
    elif kind == "danger":
        outer = _ngon(3, R * 1.18, 90)
        inner = [(x * 0.62, y * 0.62) for x, y in outer]
        _prism("outer", [(x, y + zc - R * 0.2) for x, y in outer], 0.04, 0, "red", r)
        _prism("inner", [(x, y + zc - R * 0.2 - R * 0.08) for x, y in inner], 0.04, fy, "white", r)
        box("bang", (0.07 * scale, 0.03, 0.38 * scale), (0, 2 * fy, zc - R * 0.18), color="black", parent=r)
    elif kind == "stop":
        _prism("outer", [(x, y + zc) for x, y in _ngon(8, R, 22.5)], 0.05, 0, "white", r)
        _prism("inner", [(x, y + zc) for x, y in _ngon(8, R * 0.9, 22.5)], 0.05, fy, "red", r)
        box("text", (R * 1.15, 0.03, R * 0.34), (0, 2 * fy, zc), color="white", parent=r)
    elif kind == "priority":
        _prism("outer", [(x, y + zc) for x, y in _ngon(4, R * 1.15, 90)], 0.04, 0, "white", r)
        _prism("inner", [(x, y + zc) for x, y in _ngon(4, R * 1.0, 90)], 0.04, fy, "gold", r)
    else:  # forbidden / mandatory : disques
        outer_c = "red" if kind == "forbidden" else "blue"
        cyl("outer", R, 0.05, (0, 0, zc), (90, 0, 0), color=outer_c, parent=r, seg=24)
        cyl("inner", R * (0.72 if kind == "forbidden" else 0.9), 0.05, (0, fy, zc), (90, 0, 0),
            color="white" if kind == "forbidden" else "blue", parent=r, seg=24)
        if kind == "mandatory":
            box("arrow", (0.1 * scale, 0.03, 0.5 * scale), (0, 2 * fy, zc), color="white", parent=r)
    return r
