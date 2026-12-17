"""Brouillard dense sur autoroute : les feux de la voiture de devant ne se voient qu'a ~40 m
(jauge de 40 m posee devant le capot). Vitesse 110 -> 50 km/h progressivement.
Simplification : la jauge est une regle peinte qui suit la voiture (pas une jauge d'ecran)."""
from kit import *
from kit.extra_route import *

DURATION = 7.0
POSTER = 3.2

T_RAMP0, T_RAMP1 = 0.5, 6.0
LEAD_KMH, MIN_GAP, VIS = 80.0, 33.0, 40.0


def speed(t):
    u = min(1.0, max(0.0, (t - T_RAMP0) / (T_RAMP1 - T_RAMP0)))
    return 110.0 - 60.0 * (u * u * (3 - 2 * u))


def build(ctx):
    me = Track(speed, 0.0, DURATION + 1)
    # voiture de devant a vitesse constante ; position choisie pour que l'ecart minimal
    # (avant du capot -> pare-chocs arriere) soit MIN_GAP, atteint quand on passe sous sa vitesse
    ts = [i * 0.05 for i in range(int(DURATION / 0.05) + 1)]
    m = min(LEAD_KMH * KMH * t - me.y(t) for t in ts)
    shift = MIN_GAP + 2.17 + HOOD_FRONT - m
    rig = driver_camera(ctx, loc=(5.25, 0, 0), fov=50, pitch=5, shift_y=0.0, bob=0.01, hood="blue")
    setup_environment(ctx, "fog", fog=0.022)

    _, lanes = carriageway(0.0, 2, -60, 400, shoulder_r=2.5, shoulder_l=0.6)
    guardrail(-1.2, -60, 400)
    guardrail(10.0, -60, 400)
    for i, y in enumerate(range(-40, 400, 15)):
        tree((-8 - (i % 3) * 2, y, 0), 1.5, "darkgreen")
        tree((14 + (i % 3) * 2, y + 6, 0), 1.5, "darkgreen")

    cx = lanes[1]
    # voiture de devant : feux arriere de brouillard allumes
    lead_car = car("devant", "#8d949b", (cx, 0, 0), lights=True)
    brake_lights(lead_car, ctx, 0.0, size=(0.5, 0.08, 0.3))
    drive(lead_car, ctx, Track(lambda t: LEAD_KMH, shift, DURATION + 1), cx)

    # jauge de visibilite : regle de 40 m collee a la voiture (traits tous les 10 m)
    gauge = group("jauge", (0, 0, 0), parent=rig)
    for d in (10, 20, 30, VIS):
        col = "#ffc800" if d == VIS else "white"
        w = 2.4 if d == VIS else 1.3
        hw = 0.45 if d == VIS else 0.2
        o = paint("tick", -w, w, HOOD_FRONT + d - hw, HOOD_FRONT + d + hw, col, z=0.09)
        o.parent = gauge
    o = paint("regle", -0.12, 0.12, HOOD_FRONT, HOOD_FRONT + VIS, "#ffc800", z=0.085)
    o.parent = gauge

    drive(rig, ctx, me, cx)

    speed_hud(ctx, speed, step=10, fy=0.86)
    hud_pill(ctx, "Visibilité : 40 m", 0.68, "#ffc800", 0.06)
    hud_pill(ctx, "Feux de croisement +\nfeux de brouillard avant", 0.50, "#e5e5e5", 0.04)
    hud_pill(ctx, "Visibilité < 50 m : 50 km/h", -0.55, "#58cc02", 0.062, t0=3.0)
