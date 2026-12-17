"""Freinage a 130 km/h sur autoroute seche : a t=1 s un vehicule arrete apparait loin
devant ; 36 m de reaction (vert) + 93 m de freinage (orange) = 129 m, arret juste avant."""
from kit import *
from kit.extra_route import *

DURATION = 7.8
POSTER = 2.4

V0, T_EVENT, REACTION, D_BRAKE = 130.0, 1.0, 1.0, 93.0


def build(ctx):
    a = decel_for(V0, D_BRAKE)
    me = Track(stop_profile(V0, T_EVENT, REACTION, a), 0.0, DURATION + 1)
    t_stop = T_EVENT + REACTION + V0 * KMH / a
    rig = driver_camera(ctx, loc=(5.25, 0, 0), fov=46, pitch=6, shift_y=0.0, bob=0.008, hood="blue")
    setup_environment(ctx, "day")

    x1, lanes = carriageway(0.0, 2, -60, 300, shoulder_r=2.5, shoulder_l=0.6)
    guardrail(-1.2, -60, 300)
    guardrail(10.0, -60, 300)
    for i, y in enumerate(range(-50, 300, 19)):
        tree((-9 - (i % 3) * 3, y, 0), 1.5, "darkgreen" if i % 2 else "green")
        tree((17 + (i % 3) * 3, y + 7, 0), 1.5, "green" if i % 2 else "darkgreen")

    z0 = me.y(T_EVENT) + HOOD_FRONT
    r_len = V0 * KMH * REACTION
    z1, z2 = z0 + r_len, z0 + r_len + D_BRAKE
    cx = lanes[1]
    paint("zone_reaction", cx - 1.3, cx + 1.3, z0, z1, "green", ctx, T_EVENT)
    paint("zone_freinage", cx - 1.3, cx + 1.3, z1, z2, "orange", ctx, T_EVENT)
    for y in (z0, z1, z2):
        paint("trait", cx - 1.9, cx + 1.9, y - 0.25, y + 0.25, "white", ctx, T_EVENT, z=0.08)
    ground_label("36 m", cx, (z0 + z1) / 2, 3.0, "white", ctx=ctx, t0=T_EVENT)
    ground_label("93 m", cx, (z1 + z2) / 2, 5.0, "white", ctx=ctx, t0=T_EVENT)
    ground_label("129 m", cx, z2 - 9.0, 5.0, "#ffc800", ctx=ctx, t0=T_EVENT)

    # obstacle : camion arrete (apparait a t = 1 s), arriere a 0,9 m de la fin du freinage
    obst = truck("obstacle", "white", "orange", (cx, z2 + 0.9 + 4.6, 0), lights=True)
    visible_between(_all_children(obst), ctx, T_EVENT)
    # un vehicule rapide dans l'autre voie, pour le sentiment de vitesse
    other = car("voiture", "gold", (lanes[0], 0, 0))
    drive(other, ctx, Track(lambda t: 150.0, -45.0, DURATION + 1), lanes[0])

    drive(rig, ctx, me, cx)

    speed_hud(ctx, me.speed, step=10)
    hud_pill(ctx, "Réaction : 36 m", -0.50, "#58cc02", 0.07, t0=T_EVENT)
    hud_pill(ctx, "Freinage : 93 m", -0.64, "#ff9600", 0.07, t0=T_EVENT + REACTION)
    hud_pill(ctx, "36 m + 93 m = 129 m", -0.80, "#ffc800", 0.075, t0=t_stop - 0.3)


def _all_children(root):
    out = []
    for o in root.children_recursive:
        out.append(o)
    return out
