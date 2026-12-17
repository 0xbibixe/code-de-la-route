"""Nuit, route mouillee, 90 km/h, feux de croisement, essuie-glaces : la voiture rouge passe
le poteau a t=0, notre voiture l'atteint a t=2 s (50 m, >= 2 s respectees)."""
import bpy
from kit import *
from kit.env import _rain
from kit.extra_route import *

DURATION = 6.5
POSTER = 1.2

V, POLE_Y, GAP = 90.0, 110.0, 50.0


def build(ctx):
    me = Track(lambda t: V, POLE_Y - GAP - HOOD_FRONT, DURATION + 1)
    rig = driver_camera(ctx, loc=(1.75, 0, 0), fov=50, pitch=5, shift_y=0.0, bob=0.012, hood="darkblue")
    setup_environment(ctx, "night")
    for o in bpy.data.objects:                       # nuit plus sombre : lune faible
        if o.type == "LIGHT" and o.data.type == "SUN":
            o.data.energy = 0.22
    bpy.data.worlds["sky"].node_tree.nodes["Background"].inputs["Strength"].default_value = 0.22
    headlights(rig, energy=2600.0, spread=55.0, tilt=-2.0)
    _rain(rig, ctx, n=100)

    carriageway(-3.5, 2, -60, 400, wet=True, shoulder_r=1.2, shoulder_l=1.2, dash=3.0, gap=10.0)
    for i, y in enumerate(range(-50, 400, 23)):
        tree((-8 - (i % 3) * 2.5, y, 0), 1.4, "darkgreen")
        tree((9 + (i % 4) * 2.5, y + 9, 0), 1.4, "darkgreen")
    for y in range(-40, 400, 40):                    # balises reflechissantes
        for x in (-4.9, 4.7):
            box("balise", (0.14, 0.14, 0.9), (x, y, 0.45), color="white",
                material=mat("white", 0.5, emit=1.2, unique="refl"))

    cx = 1.75
    pole = pole_marker(4.6, POLE_Y, height=5.0, glow=1.4)
    for o in pole.children:
        o.scale = (1.6, 1.6, 1.0)
    paint("zone_50m", cx - 1.2, cx + 1.2, POLE_Y - GAP, POLE_Y, "green", glow=0.3)
    for y in (POLE_Y - GAP, POLE_Y):
        paint("trait", cx - 1.7, cx + 1.7, y - 0.25, y + 0.25, "white", z=0.08, glow=0.5)
    ground_label("50 m", cx, POLE_Y - GAP / 2, 5.0, "white", stretch=2.4)

    lead = car("voiture_rouge", "red", (cx, 0, 0), lights=True)
    # reflet des feux arriere sur la chaussee mouillee
    box("reflet", (0.5, 7.0, 0.01), (0.0, -6.0, 0.05), color="#ff3030", parent=lead,
        material=mat("#ff3030", 0.5, emit=0.9, unique="streak")).visible_shadow = False
    drive(lead, ctx, Track(lambda t: V, POLE_Y + 2.17, DURATION + 1), cx)
    drive(rig, ctx, me, cx)

    wipers(ctx)
    speed_hud(ctx, lambda t: V, step=10, fy=0.68, size=0.075)
    chrono_hud(ctx, 0.0, 2.0, fy=0.86, step=0.5)
    hud_pill(ctx, "Distance de sécurité :\nau moins 2 s", -0.46, "#58cc02", 0.06, t0=2.0)
    hud_pill(ctx, "Pluie + nuit : adapter sa vitesse,\nfeux de croisement, pas de feu\narrière de brouillard", -0.72, "#e5e5e5", 0.04)
