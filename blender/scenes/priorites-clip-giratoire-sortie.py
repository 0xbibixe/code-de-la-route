"""Giratoire a deux voies : le conducteur, sur la voie de droite (exterieure) de l'anneau a
25 km/h, depasse la 1re sortie sans signaler, met son clignotant droit (+ retroviseur droit)
avant la 2e sortie qu'il prend. 7 s."""
from kit import *
from kit.extra_a import *
import math

DURATION = 7.0
POSTER = 4.2
ISLAND, RING_W = 7.0, 9.5


def build(ctx):
    R = ISLAND + RING_W * 0.75          # voie exterieure (droite)
    rig = driver_camera(ctx, loc=(0, 0, 0), fov=62, pitch=-4, bob=0.010, hood="blue")
    rearview_mirror()
    setup_environment(ctx, "day")
    rb = roundabout(center=(0, 0), island_r=ISLAND, ring_w=RING_W, branches=4, angle0=-90,
                    arm=95, branch_w=8.0)
    dashed("voies", arc_points(0, 0, ISLAND + RING_W / 2, 0, 360, 120), 3.0, 3.5, 0.15)
    ring_decor()
    sign("danger", (5.6, -30.0, 0), scale=2.0)

    # voiture grise sur la voie interieure (anti-horaire), un peu en arriere : decor vivant
    gris = car("grise", "grey", (0, 0, 0))
    Ri = ISLAND + RING_W * 0.25
    drive_speeds(gris, arc_points(0, 0, Ri, -150, 500, 160), [(0, kmh(25)), (ctx.seconds, kmh(25))], ctx,
                 anchor=(0.0, math.radians(0) * Ri))

    # trajectoire : anneau (-45 -> 70 deg) puis sortie nord, voie de droite (x = 2)
    a = math.radians(70)
    P = (R * math.cos(a), R * math.sin(a))
    T = (-math.sin(a), math.cos(a))
    c = (2.0, P[1] + (P[0] - 2.0) / -T[0] * T[1])
    path = arc_points(0, 0, R, -45, 70, 40) + bezier(P, c, (2.0, 19.5), 10)[1:] + [(2.0, 90.0)]
    drive_speeds(rig, path, [(0, kmh(25)), (ctx.seconds, kmh(25))], ctx, anchor=(0.0, 0.0))

    turn_signal_icon(ctx, "right", 3.0, 6.0)
    head_turn(ctx, [(0, 0), (3.0, 0), (3.3, -32), (3.8, -32), (4.2, 0), (7.0, 0)])
    caption(ctx, "Clignotant à droite avant la sortie voulue", 3.0, 7.0)
