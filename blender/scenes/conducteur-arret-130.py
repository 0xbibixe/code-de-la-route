"""Distance d'arret a 130 km/h : 36 m de reaction (1 s) + 93 m de freinage = 129 m.
Autoroute 3 voies, voie du milieu ; le vehicule devant (arrete, feux stop a t=1 s)."""
from kit import *
from kit.extra_route import *

DURATION = 7.8
POSTER = 1.6

V0, T_EVENT, REACTION, D_BRAKE = 130.0, 1.0, 1.0, 93.0


def build(ctx):
    a = decel_for(V0, D_BRAKE)
    me = Track(stop_profile(V0, T_EVENT, REACTION, a), 0.0, DURATION + 1)
    rig = driver_camera(ctx, loc=(0, 0, 0), fov=46, pitch=6, shift_y=0.0, bob=0.008, hood="blue")
    setup_environment(ctx, "day")

    x1, lanes = carriageway(-5.25, 3, -60, 300, shoulder_r=2.5, shoulder_l=1.0)
    guardrail(-6.6, -60, 300)
    guardrail(8.2, -60, 300)
    for i, y in enumerate(range(-50, 300, 17)):
        tree((-13 - (i % 3) * 3, y, 0), 1.5, "darkgreen" if i % 2 else "green")
        tree((13 + (i % 3) * 3, y + 6, 0), 1.5, "green" if i % 2 else "darkgreen")

    # reperes : debut de zone = avant du capot quand le vehicule apparait (t = 1 s)
    z0 = me.y(T_EVENT) + HOOD_FRONT
    r_len = V0 * KMH * REACTION
    z1, z2 = z0 + r_len, z0 + r_len + D_BRAKE
    paint("zone_reaction", -1.3, 1.3, z0, z1, "green", ctx, T_EVENT)
    paint("zone_freinage", -1.3, 1.3, z1, z2, "orange", ctx, T_EVENT)
    for y in (z0, z1, z2):
        paint("trait", -1.9, 1.9, y - 0.25, y + 0.25, "white", ctx, T_EVENT, z=0.08)
    ground_label("36 m", 0, (z0 + z1) / 2, 3.0, "white", ctx=ctx, t0=T_EVENT)
    ground_label("93 m", 0, (z1 + z2) / 2, 5.0, "white", ctx=ctx, t0=T_EVENT)

    # vehicule devant (arrete) : pare-chocs arriere a 0,9 m apres la fin du freinage
    lead = car("devant", "red", (lanes[1], z2 + 0.9 + 2.17, 0), lights=True)
    brake_lights(lead, ctx, T_EVENT)
    # trafic voisin : camion voie de droite a 90 km/h (depasse puis double)
    tr = truck("camion", "white", "blue", (lanes[2], 0, 0))
    drive(tr, ctx, Track(lambda t: 90.0, 30.0, DURATION + 1), lanes[2])

    drive(rig, ctx, me, 0.0)

    speed_hud(ctx, me.speed, step=10)
    hud_pill(ctx, "chaussée sèche, réaction 1 s", 0.70, "#e5e5e5", 0.042)
    hud_pill(ctx, "Réaction : 36 m", -0.50, "#58cc02", 0.07, t0=T_EVENT)
    hud_pill(ctx, "Freinage : 93 m", -0.64, "#ff9600", 0.07, t0=T_EVENT + REACTION)
    t_end = T_EVENT + REACTION + V0 * KMH / a
    hud_pill(ctx, "36 m + 93 m = 129 m", -0.80, "#ffc800", 0.075, t0=t_end - 0.3)
