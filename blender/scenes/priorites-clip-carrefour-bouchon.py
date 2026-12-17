"""Grand carrefour a feux, feu vert pour le conducteur mais file arretee de l'autre cote
(aucun espace pour degager) : il s'arrete avant le carrefour ; le feu passe a l'orange puis
au rouge et les vehicules transversaux passent. 7 s."""
from kit import *
from kit.extra_a import *

DURATION = 7.0
POSTER = 4.4
LANE = 2.5


def build(ctx):
    rig = driver_camera(ctx, loc=(LANE, -33.3, 0.0), fov=60, pitch=-4, bob=0.012, hood="blue")
    rearview_mirror()
    setup_environment(ctx, "day", ground_color="sidewalk")
    intersection(center=(0, 0), width=10.0, arm=100, crosswalks=True)
    stop_line((LANE, -9.7), 0, 4.2)

    # facades (coupees au carrefour) + arbres d'alignement
    street_decor(-100, 100, x=8.6, seed=7, height=(10, 20), gaps=[(-12, 12)])
    building_row((22, 9.6), (90, 9.6), setback=0.0, seed=31, height=(9, 16))
    building_row((90, -9.6), (22, -9.6), setback=0.0, seed=32, height=(9, 16))
    building_row((-90, 9.6), (-22, 9.6), setback=0.0, seed=33, height=(9, 16))
    building_row((-22, -9.6), (-90, -9.6), setback=0.0, seed=34, height=(9, 16))
    for y in (-60, -40, -22, 24, 44):
        tree((-6.2, y, 0), 1.0, "green")
        tree((6.2, y + 6, 0), 1.0, "darkgreen")

    # feux : un de chaque cote du carrefour (face au conducteur), vert -> orange (5 s) -> rouge
    seq = [(1, "green"), (int(ctx.t(5.0)), "orange"), (int(ctx.t(5.8)), "red")]
    for loc in ((6.4, 6.4, 0), (6.4, -11.0, 0)):
        tl = traffic_light(loc, 0, "green", scale=2.0)
        traffic_light_sequence(tl, seq)

    # file arretee apres le carrefour : pare-chocs contre pare-chocs, feux stop allumes
    for i, col in enumerate(("white", "blue", "gold", "green", "grey", "orange")):
        car("file%d" % i, col, (LANE, 9.6 + 4.6 * i, 0), lights=True)
    car("sens_inverse", "white", (-LANE, 60, 0), rot_z=180)

    # voiture rouge : attend a droite, traverse apres le passage au rouge ; bleue venant de la gauche
    rouge = car("rouge", "red", (11.5, 2.5, 0))
    drive_speeds(rouge, [(40, 2.5), (-40, 2.5)], [(0, 0), (4.9, 0), (6.0, 9.0), (7.0, 10.0)], ctx,
                 anchor=(0.0, 28.5))
    bleue = car("bleue", "blue", (-60, -2.5, 0))
    drive_speeds(bleue, [(-70, -2.5), (70, -2.5)], [(0, 10.0), (ctx.seconds, 10.0)], ctx,
                 anchor=(6.3, 72.5))

    # conducteur : approche a 20 km/h, arret avant la ligne a t = 4,6 s
    drive_speeds(rig, [(LANE, -60), (LANE, 60)], [(0, kmh(20)), (3.0, kmh(20)), (4.6, 0), (7.0, 0)],
                 ctx, anchor=(4.6, 47.8))
    caption(ctx, "Je ne m'engage pas : risque d'être immobilisé", 3.0, 7.0)
