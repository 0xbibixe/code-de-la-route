"""Extensions additives du kit (ajout, rien du kit existant n'est modifie) :
texte 3D, surimpression (HUD) collee a la camera, fenetres de visibilite animees,
trajectoires parametriques, bandes lumineuses au sol, feux stop, panneaux de vitesse.

Usage dans une scene : `from kit import *` puis `from kit.extra_misc import *`.
Les temps sont toujours en secondes (ctx.t(sec) fait la conversion en frames)."""
import math
import bpy
from .core import group, box, cyl, link, mesh_obj
from .materials import mat
from .anim import interp, move, heading_of


# ---------------------------------------------------------------- visibilite
def _tree(root):
    yield root
    for c in root.children_recursive:
        yield c


def set_visible(root, ctx, windows):
    """Rend root (et ses enfants) visible uniquement dans `windows` = [(t_on, t_off)]
    en secondes. Animation de hide_render (aucun shader anime)."""
    marks = {1.0: False}
    for a, b in windows:
        marks[ctx.t(a)] = True
        marks[ctx.t(b)] = False
    frames = sorted(marks)
    start_vis = any(a <= 0 < b for a, b in windows)
    seq = [(1.0, start_vis)] + [(f, marks[f]) for f in frames if f > 1.0]
    for o in _tree(root):
        for f, vis in seq:
            o.hide_render = not vis
            o.keyframe_insert("hide_render", frame=f)
            o.hide_viewport = not vis
            o.keyframe_insert("hide_viewport", frame=f)
    return root


def blink_windows(t0, t1, period=0.8):
    """Fenetres on/off d'un clignotant entre t0 et t1."""
    out, t = [], t0
    while t < t1:
        out.append((t, min(t1, t + period / 2)))
        t += period
    return out


# ---------------------------------------------------------------- trajectoires
def path_move(obj, ctx, fx, fy, t0, t1, dt=0.1, z=0.0, head=None, yaw0=0.0):
    """Anime obj sur (fx(t), fy(t)) pour t dans [t0, t1] (secondes), cap automatique
    (avant = +Y). head(t) = decalage de cap en degres (regard)."""
    n = max(2, int(round((t1 - t0) / dt)))
    keys, prev = [], None
    e = 0.02
    for i in range(n + 1):
        t = t0 + (t1 - t0) * i / n
        x, y = fx(t), fy(t)
        dx, dy = fx(t + e) - fx(t - e), fy(t + e) - fy(t - e)
        if math.hypot(dx, dy) < 1e-5:
            yaw = prev if prev is not None else yaw0
        else:
            yaw = heading_of(dx, dy)
        if prev is not None:
            while yaw - prev > 180:
                yaw -= 360
            while yaw - prev < -180:
                yaw += 360
        prev = yaw
        extra = head(t) if head else 0.0
        keys.append((ctx.t(t), (x, y, z), (0, 0, yaw + extra)))
    return move(obj, keys)


def smooth(t, a, b, v0=0.0, v1=1.0):
    """Interpolation lissee (smoothstep) de v0 a v1 entre t=a et t=b."""
    u = min(1.0, max(0.0, (t - a) / (b - a)))
    u = u * u * (3 - 2 * u)
    return v0 + (v1 - v0) * u


def polyline_at(pts, s):
    """(x, y) a l'abscisse curviligne s sur la polyligne pts."""
    acc = 0.0
    for a, b in zip(pts, pts[1:]):
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        if acc + L >= s or (a, b) == (pts[-2], pts[-1]):
            u = min(1.0, max(0.0, (s - acc) / L))
            return a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u
        acc += L
    return pts[-1]


def polyline_length(pts):
    return sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(pts, pts[1:]))


# ---------------------------------------------------------------- texte 3D
def flat_emit(color, key="flat", strength=1.0):
    """Materiau 100 % emissif (couleur exacte a l'ecran, insensible a la lumiere)."""
    m = mat(color, 0.9, emit=strength, unique=key)
    n = m.node_tree.nodes["Principled BSDF"]
    n.inputs["Base Color"].default_value = (0, 0, 0, 1)
    return m


def text3d(body, loc=(0, 0, 0), size=1.0, color="white", rot=(0, 0, 0), emit=1.0,
           parent=None, align="CENTER", extrude=0.0, flat=False):
    """Texte plat emissif (police par defaut). rot en degres ; (90,0,0) = dresse,
    face a -Y (vers le conducteur). Pour l'ASCII et le latin-1 courant."""
    cu = bpy.data.curves.new("txt", "FONT")
    cu.body = body
    cu.size = size
    cu.align_x = align
    cu.align_y = "CENTER"
    cu.extrude = extrude
    o = bpy.data.objects.new("txt", cu)
    link(o)
    o.data.materials.append(flat_emit(color, "txtf") if flat else mat(color, 0.9, emit=emit, unique="txt"))
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    o.visible_shadow = False
    if parent:
        o.parent = parent
    return o


# ---------------------------------------------------------------- HUD camera
HUD_DIST = 1.0


def _half_extents():
    cd = bpy.context.scene.camera.data
    hw = HUD_DIST * math.tan(cd.angle / 2.0)
    hh = hw * (bpy.context.scene.render.resolution_y / bpy.context.scene.render.resolution_x)
    return hw, hh, cd.shift_y


def hud_root():
    """Groupe racine colle a la camera de la scene."""
    cam = bpy.context.scene.camera
    return group("hud", (0, 0, 0), parent=cam)


def hud_pill(root, body, nx=0.0, ny=0.8, size=0.07, color="#ffffff", bg="#2b2f33",
             pad=0.035, emit_bg=1.0, windows=None, ctx=None, width=None):
    """Pastille de texte en surimpression. nx, ny dans [-1, 1] (centre de l'ecran = 0,0),
    size = hauteur du texte (m a HUD_DIST). windows=[(t_on,t_off)] pour la montrer."""
    hw, hh, sh = _half_extents()
    cx = nx * hw
    cy = ny * hh + sh * 2 * hw
    w = width or (len(body) * size * 0.56 + pad * 2)
    h = size + pad * 2
    g = group("pill", (cx, cy, -HUD_DIST), parent=root)
    b = box("pillbg", (w, h, 0.004), (0, 0, 0), color=bg, parent=g, bevel=min(h / 2.2, 0.03),
            material=flat_emit(bg, "hudbg"))
    b.visible_shadow = False
    text3d(body, (0, 0, 0.004), size * 0.82, color, parent=g, flat=True)
    if windows is not None:
        set_visible(g, ctx, windows)
    return g


def hud_arrow(root, direction, nx, ny, size=0.09, color="#ff9600", windows=None, ctx=None):
    """Fleche de clignotant (direction -1 = gauche, +1 = droite)."""
    hw, hh, sh = _half_extents()
    g = group("arrow", (nx * hw, ny * hh + sh * 2 * hw, -HUD_DIST), parent=root)
    m = flat_emit(color, "hudarrow")
    verts = [(direction * size * 0.6, 0, 0), (-direction * size * 0.1, size * 0.5, 0),
             (-direction * size * 0.1, -size * 0.5, 0)]
    mesh_obj("tip", verts, [(0, 1, 2) if direction > 0 else (0, 2, 1)], color, parent=g,
             material=m, shadow=False)
    b = box("tail", (size * 0.5, size * 0.3, 0.002), (-direction * size * 0.35, 0, 0),
            color=color, parent=g, material=m)
    b.visible_shadow = False
    if windows is not None:
        set_visible(g, ctx, windows)
    return g


# ---------------------------------------------------------------- sol / objets
def ground_band(x0, x1, y0, y1, z=0.05, color="gold", emit=1.2, parent=None, name="band"):
    """Bande plane lumineuse. Origine placee en (0, y0) : l'animer en scale Y pour la
    reveler (voir reveal)."""
    verts = [(x0, 0, 0), (x1, 0, 0), (x1, y1 - y0, 0), (x0, y1 - y0, 0)]
    o = mesh_obj(name, verts, [(0, 1, 2, 3)], color, parent=parent, loc=(0, y0, z),
                 material=mat(color, 0.9, emit=emit, unique="band_" + color), shadow=False)
    return o


def band_ticks(band, x0, x1, length, step=10.0, color="white", w=0.18, z=0.004):
    """Reperes transversaux tous les `step` m le long d'une bande (enfants de band)."""
    n = int(length // step)
    out = []
    for i in range(0, n + 1):
        b = box("tick", (x1 - x0, w, 0.004), ((x0 + x1) / 2, i * step, z), color=color,
                parent=band, material=mat(color, 0.9, emit=1.4, unique="tick_" + color))
        b.visible_shadow = False
        out.append(b)
    return out


def reveal(obj, ctx, t0, t1, axis=1):
    """La bande grandit de 0 a 1 le long de son axe local (defaut Y) entre t0 et t1."""
    s0 = [1, 1, 1]
    s0[axis] = 0.001
    with interp("LINEAR"):
        for f, s in ((1, s0), (ctx.t(t0), s0), (ctx.t(t1), (1, 1, 1))):
            obj.scale = s
            obj.keyframe_insert("scale", frame=f)
    return obj


def reveal_follow(obj, ctx, y0, length, y_front, t0, t1, lead=0.0, dt=0.1):
    """La bande (origine en y0, longueur `length`) se deploie en suivant l'avant du
    vehicule : echelle Y = (y_front(t) + lead - y0) / length, bornee a [0.001, 1]."""
    n = max(2, int(round((t1 - t0) / dt)))
    with interp("LINEAR"):
        if t0 > 0:
            obj.scale = (1, 0.001, 1)
            obj.keyframe_insert("scale", frame=1)
        for i in range(n + 1):
            t = t0 + (t1 - t0) * i / n
            u = min(1.0, max(0.001, (y_front(t) + lead - y0) / length))
            obj.scale = (1, u, 1)
            obj.keyframe_insert("scale", frame=ctx.t(t))
    return obj


def stop_lights(root, y_back, z=0.78, w=1.85, size=(0.5, 0.06, 0.26), ctx=None, windows=None,
                color="#ff2222", emit=9.0):
    """Gros feux stop emissifs (visibles dans le brouillard)."""
    g = group("stoplights", parent=root)
    for s in (-1, 1):
        b = box("stop", size, (s * w * 0.34, y_back - 0.04, z), color=color, parent=g,
                material=flat_emit(color, "stoplight", strength=2.0))
        b.visible_shadow = False
        b.pass_index = 1
    if windows is not None:
        set_visible(g, ctx, windows)
    return g


def speed_sign(value, loc, rot_z=0.0, scale=2.0):
    """Panneau de limitation de vitesse : disque rouge + chiffre."""
    from .props import sign
    r = sign("forbidden", loc, rot_z, scale)
    h = 2.2 * scale / 1.7 + 0.3
    R = 0.45 * scale
    zc = h + R * 0.6
    text3d(str(value), (0, -0.07, zc), R * 0.9, "black", rot=(90, 0, 0), emit=0.3, parent=r)
    return r


def board(body, loc, w=1.6, h=0.9, color="white", text_color="black", scale=1.0):
    """Panneau rectangulaire sur poteau portant un texte (face a -Y)."""
    r = group("board", loc)
    cyl("pole", 0.05, 2.2, (0, 0.05, 1.1), color="grey", parent=r, seg=6)
    box("plate", (w, 0.05, h), (0, 0, 2.2 + h / 2 - 0.3), color=color, parent=r, bevel=0.03)
    text3d(body, (0, -0.045, 2.2 + h / 2 - 0.3), h * 0.5, text_color, rot=(90, 0, 0), emit=0.3,
           parent=r)
    r.scale = (scale,) * 3
    return r


def striped_pole(loc, height=2.4, parent=None):
    """Poteau repere rouge et blanc."""
    r = group("pole_repere", loc, parent=parent)
    n = 6
    for i in range(n):
        cyl("band", 0.12, height / n, (0, 0, height / n * (i + 0.5)),
            color="red" if i % 2 == 0 else "white", parent=r, seg=8)
    return r


def carriageway(x_center, y0, y1, width=7.4, color="asphalt"):
    """Chaussee a 2 voies de meme sens (x_center = axe), axe pointille, rives pleines."""
    from .road import road, solid_line
    pts = [(x_center, y0 + (y1 - y0) * i / 40) for i in range(41)]
    r = road("carriageway", pts, width, "dashed", False, False, color=color)
    for s in (-1, 1):
        solid_line("rive", pts, 0.15, offset=s * (width / 2 - 0.35), parent=r)
    return r


# ---------------------------------------------------------------- brouillard (feux visibles)
def fog_lights(depth, color, light_keep=0.6):
    """Brouillard par passe Mist (comme env.fog_pass) mais les surfaces tres
    emissives (feux : voir stop_lights) ne sont voilees qu'a (1 - light_keep) :
    les feux arriere restent devinables dans le brouillard. depth = distance (m) a
    laquelle tout est blanc."""
    from .materials import hex_to_linear
    sc = bpy.context.scene
    vl = sc.view_layers[0]
    vl.use_pass_mist = True
    vl.use_pass_emit = True  # EEVEE n'a pas de passe d'index objet : on isole les feux par leur emission
    ms = sc.world.mist_settings
    ms.start, ms.depth, ms.falloff = 0.0, depth, "LINEAR"
    g = bpy.data.node_groups.new("fog_lights_comp", "CompositorNodeTree")
    g.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    n = g.nodes
    rl = n.new("CompositorNodeRLayers")
    sep = n.new("CompositorNodeSeparateColor")
    ids = n.new("ShaderNodeMath")  # masque = min(R_emission, 1)
    ids.operation = "MINIMUM"
    ids.inputs[1].default_value = 1.0
    keep = n.new("ShaderNodeMath")       # keep = 1 - light_keep * mask
    keep.operation = "MULTIPLY_ADD"
    keep.inputs[1].default_value = -light_keep
    keep.inputs[2].default_value = 1.0
    fac = n.new("ShaderNodeMath")        # fac = mist * keep
    fac.operation = "MULTIPLY"
    mix = n.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    out = n.new("NodeGroupOutput")
    mix.inputs["B"].default_value = (*hex_to_linear(color), 1)
    g.links.new(rl.outputs["Emission"], sep.inputs[0])
    g.links.new(sep.outputs["Red"], ids.inputs[0])
    g.links.new(ids.outputs[0], keep.inputs[0])
    g.links.new(rl.outputs["Mist"], fac.inputs[0])
    g.links.new(keep.outputs[0], fac.inputs[1])
    g.links.new(fac.outputs[0], mix.inputs["Factor"])
    g.links.new(rl.outputs["Image"], mix.inputs["A"])
    g.links.new(mix.outputs["Result"], out.inputs[0])
    sc.compositing_node_group = g


def mark_light(obj, names=("taillight", "stop", "headlight")):
    """Marque les feux (conservee pour compat : le masque vient de l'emission)."""
    for o in _tree(obj):
        if o.name.split(".")[0] in names:
            o.pass_index = 1  # sans effet en EEVEE ; garde pour Cycles
    return obj
