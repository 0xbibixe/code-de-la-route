"""Rue debouchant a droite, aucun panneau ni marquage : la voiture rouge (A) vient de la
droite, le conducteur (qui vient de sa gauche par rapport a elle) cede. 7 s."""
from kit import *
from kit.extra_a import *

DURATION = 7.0
POSTER = 4.2
W_MAIN, W_SIDE = 7.0, 6.0


def build(ctx):
    rig = driver_camera(ctx, loc=(1.75, -43.6, 0.0), fov=64, pitch=-4, bob=0.012, hood="blue")
    rearview_mirror()
    setup_environment(ctx, "rain", ground_color="sidewalk")   # ciel couvert, sans pluie

    # rue principale (sans aucun marquage) + rue laterale a droite
    road("main", [(0, y) for y in range(-100, 101, 10)], W_MAIN, None, False, False)
    road("side", [(x, 0) for x in range(3, 91, 6)], W_SIDE, None, False, False)
    sidewalk_gaps((-4.75, -100), (-4.75, 100), 0.0, [], 2.5)
    sidewalk_gaps((4.75, -100), (4.75, 100), 0.0, [(93.5, 106.5)], 2.5)
    for off in (-4.25, 4.25):
        sidewalk_gaps((6.0, 0), (90, 0), off, [], 2.5)

    # facades : fermees a gauche, ouvertes a droite pour la rue laterale
    street_decor(-100, 100, x=8.0, seed=3, height=(10, 17), gaps=[(-5.5, 5.5)])
    building_row((22, 8), (85, 8), setback=0.0, seed=21, height=(9, 14))
    building_row((85, -8), (22, -8), setback=0.0, seed=22, height=(9, 14))
    for y in (-60, -34, -16, 18, 40):
        tree((-6.6, y, 0), 1.0, "green")
        tree((6.6, y + 7, 0), 1.0, "darkgreen")
    car("garee", "blue", (-2.45, -27.0, 0))
    car("garee2", "gold", (-2.45, -12.5, 0))

    # voiture rouge A : vient de la rue de droite (cap ouest), 20 km/h, traverse a t = 4-6 s
    red = car("rouge", "red", (60, 1.5, 0))
    drive_speeds(red, [(60, 1.5), (-30, 1.5)], [(0, kmh(20)), (ctx.seconds, kmh(20))], ctx,
                 anchor=(5.0, 60.0))

    # conducteur : 40 km/h, ralentit des t = 2 s, arret a t = 4,6 s, repart a t = 6 s
    drive_speeds(rig, [(1.75, -60), (1.75, 60)],
                 [(0, kmh(40)), (2.0, kmh(40)), (4.6, 0), (5.8, 0), (7.0, 3.5)], ctx,
                 anchor=(5.8, 53.0))
    caption(ctx, "Priorité à droite : je cède", 3.8, 7.0)
