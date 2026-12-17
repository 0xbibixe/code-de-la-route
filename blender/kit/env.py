"""Ciel, soleil, ambiance (jour / nuit / pluie / brouillard), sol, nuages."""
import math
import random
import bpy
from .core import box, sphere, group, link
from .materials import mat, hex_to_linear

MODES = {
    # top, horizon, sun energy, sun colour, ambient, sun elevation(deg)
    "day": ("#6fcaff", "#eaf8ff", 3.6, (1.0, 0.96, 0.86), 1.0, 50),
    "dusk": ("#ff9d66", "#ffe3b3", 2.2, (1.0, 0.7, 0.45), 0.7, 12),
    "night": ("#0b1330", "#24346a", 0.8, (0.55, 0.65, 1.0), 0.6, 35),
    "rain": ("#8d9aa6", "#c9d2d9", 1.3, (0.85, 0.9, 1.0), 0.9, 55),
    "fog": ("#cfd8dc", "#e8edf0", 1.6, (1.0, 1.0, 0.95), 1.1, 45),
}


def ground(size=900.0, color="green", z=0.0):
    return box("ground", (size, size, 0.1), (0, 0, z - 0.05), color=color, roughness=1.0)


def sky(top="#6fcaff", horizon="#eaf8ff", strength=1.0):
    """Degrade de ciel plat (world)."""
    w = bpy.data.worlds.new("sky")
    bpy.context.scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    rng = nt.nodes.new("ShaderNodeMapRange")
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    nt.links.new(sep.outputs["Z"], rng.inputs["Value"])
    rng.inputs["From Min"].default_value = 0.0
    rng.inputs["From Max"].default_value = 0.55
    rng.clamp = True
    nt.links.new(rng.outputs["Result"], mix.inputs["Factor"])
    mix.inputs["A"].default_value = (*hex_to_linear(horizon), 1)
    mix.inputs["B"].default_value = (*hex_to_linear(top), 1)
    nt.links.new(mix.outputs["Result"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = strength
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])
    return w


def fog_pass(density, color):
    """Brouillard par compositing (passe Mist -> melange vers `color`) : fiable en
    EEVEE headless, contrairement au volume monde (rendu gris/noir). density 0.008 =
    brume ; 0.012 = brouillard ; 0.03 = epais. Distance de visibilite ~ 1,2/density m."""
    sc = bpy.context.scene
    sc.view_layers[0].use_pass_mist = True
    ms = sc.world.mist_settings
    ms.start, ms.depth, ms.falloff = 0.0, min(600.0, 1.2 / density), "LINEAR"
    g = bpy.data.node_groups.new("fog_comp", "CompositorNodeTree")
    g.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    n = g.nodes
    rl = n.new("CompositorNodeRLayers")
    mix = n.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    out = n.new("NodeGroupOutput")
    mix.inputs["B"].default_value = (*hex_to_linear(color), 1)
    g.links.new(rl.outputs["Mist"], mix.inputs["Factor"])  # 0 pres -> 1 loin
    g.links.new(rl.outputs["Image"], mix.inputs["A"])
    g.links.new(mix.outputs["Result"], out.inputs[0])
    sc.compositing_node_group = g


def sun(elevation=50.0, azimuth=-35.0, energy=3.6, color=(1, 0.96, 0.86), angle=3.0):
    """Soleil (angle = adoucit les ombres)."""
    d = bpy.data.lights.new("sun", "SUN")
    d.energy, d.color, d.angle = energy, color, math.radians(angle)
    o = bpy.data.objects.new("sun", d)
    link(o)
    o.rotation_euler = (math.radians(90 - elevation), 0, math.radians(azimuth))
    return o


def clouds(n=7, seed=3, y0=250.0, z=(70, 110), spread=380.0):
    """Nuages plats (icospheres blanches) loin devant, pour la DA."""
    rnd = random.Random(seed)
    r = group("clouds")
    for i in range(n):
        c = group("cloud", (rnd.uniform(-spread, spread), y0 + rnd.uniform(0, 120), rnd.uniform(*z)), parent=r)
        for k in range(rnd.randint(3, 4)):
            s = rnd.uniform(14, 24)
            sphere("puff", s, (k * s * 1.1, 0, rnd.uniform(-3, 3)), "white", c, scale=(1.3, 0.8, 0.7),
                   roughness=1.0).visible_shadow = False
    return r


def _rain(cam_rig, ctx, n=140, seed=5):
    rnd = random.Random(seed)
    from .anim import move
    g = group("rain", parent=cam_rig)
    for i in range(n):
        x, y = rnd.uniform(-4, 4), rnd.uniform(1.5, 9)
        z0 = rnd.uniform(1.5, 4.0)
        b = box("drop", (0.012, 0.012, 0.35), (x, y, z0), color="white", parent=g,
                material=mat("#cfe6f5", 0.3, emit=0.8, unique="rain"))
        b.visible_shadow = False
        f = ctx.t(rnd.uniform(0.25, 0.4)) if ctx else 8
        f0 = 1
        total = ctx.frames if ctx else 144
        keys, t = [], f0
        while t <= total + f:
            keys += [(t, (x, y, z0)), (t + f - 1, (x, y, z0 - 3.2))]  # chute, puis retour
            t += f
        move(b, keys)
    return g


def setup_environment(ctx=None, mode="day", fog=0.0, cam_rig=None, clouds_on=None,
                      ground_color="green", shadows_angle=3.0):
    """Ambiance complete. mode : day | dusk | night | rain | fog.
    fog = densite volumetrique supplementaire (0 = aucune ; 0.008 = brume,
    0.03 = brouillard epais). cam_rig : requis pour les gouttes de pluie."""
    top, hor, energy, col, amb, elev = MODES[mode]
    if mode == "fog" and fog == 0.0:
        fog = 0.012
    sky(top, hor, amb)
    if fog > 0:
        fog_pass(fog, hor)
    sun(elev, -35, energy, col, shadows_angle)
    ground(color=ground_color if mode != "night" else "darkgreen")
    if clouds_on is None:
        clouds_on = mode in ("day", "dusk")
    if clouds_on:
        clouds()
    if mode == "rain" and cam_rig is not None:
        _rain(cam_rig, ctx)
    bpy.context.scene.view_settings.exposure = 0.0
    return {"mode": mode, "night": mode == "night"}


def weather(*a, **k):
    """Alias de setup_environment."""
    return setup_environment(*a, **k)
