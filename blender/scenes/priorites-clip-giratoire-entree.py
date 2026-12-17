"""Entree d'un giratoire a une voie (AB25 + cedez-le-passage AB3a) : la voiture grise sur
l'anneau passe de gauche a droite devant le capot ; le conducteur cede puis s'engage. 8 s."""
from kit import *
from kit.extra_a import *
import math

DURATION = 8.0
POSTER = 4.0
ISLAND, RING_W = 6.0, 5.5


def build(ctx):
    rig = driver_camera(ctx, loc=(2.0, -45.0, 0.0), fov=60, pitch=-4, bob=0.012, hood="blue")
    rearview_mirror()
    setup_environment(ctx, "day")
    rb = roundabout(center=(0, 0), island_r=ISLAND, ring_w=RING_W, branches=4, angle0=-90,
                    arm=95, branch_w=8.0)
    ring_r = rb["ring_r"]
    sign("yield", (5.3, -14.0, 0), scale=2.0)
    sign("danger", (5.6, -34.0, 0), scale=2.0)   # AB25 : annonce de giratoire
    ring_decor()

    # voiture grise sur l'anneau (anti-horaire), 25 km/h, devant l'entree a t = 4 s (angle 270)
    grise = car("grise", "grey", (0, 0, 0))
    circ = arc_points(0, 0, ring_r, 90, 90 + 3 * 360, 288)
    v = kmh(25)
    drive_speeds(grise, circ, [(0, v), (ctx.seconds, v)], ctx,
                 anchor=(4.0, math.radians(180) * ring_r))

    # conducteur : 40 km/h, ralentit, quasi arret au cedez-le-passage, s'engage a t = 5 s
    a = (2.0, -12.0)
    ang = math.radians(300)
    p = (ring_r * math.cos(ang), ring_r * math.sin(ang))
    tang = (-math.sin(ang), math.cos(ang))
    s_ = (p[0] - 2.0) / tang[0]
    c = (2.0, p[1] - s_ * tang[1])
    path = [(2.0, -80.0), a] + bezier(a, c, p, 12)[1:] + arc_points(0, 0, ring_r, 300, 520, 60)[1:]
    # arret dynamique : capot a la ligne (y = -12,6) -> abscisse 80 - 15,3 a t = 5 s
    drive_speeds(rig, path,
                 [(0, kmh(40)), (3.0, 3.8), (4.8, 1.2), (5.3, 1.2), (6.3, 5.5), (8.0, 5.5)], ctx,
                 anchor=(5.2, 64.0))
    caption(ctx, "Je cède à l'anneau", 3.0, 5.0)
    caption(ctx, "Je m'engage quand c'est libre", 5.0, 8.0)
