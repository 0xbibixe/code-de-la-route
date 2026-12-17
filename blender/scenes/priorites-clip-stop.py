"""STOP (AB4) en campagne, voie transversale libre : arret marque a la ligne continue,
regard a gauche puis a droite (pictogramme oeil), engagement. 7 s."""
from kit import *
from kit.extra_a import *

DURATION = 7.0
POSTER = 3.6


def build(ctx):
    rig = driver_camera(ctx, loc=(1.75, -34.0, 0.0), fov=64, pitch=-4, bob=0.012, hood="blue")
    rearview_mirror()
    setup_environment(ctx, "day", ground_color="green")

    # route principale (double sens, axe discontinu) + route transversale libre
    road("sud", [(0, y) for y in range(-110, -3, 8)] + [(0, -3.5)], 7.0, "dashed", True, False)
    road("nord", [(0, y) for y in range(4, 111, 8)], 7.0, "dashed", True, False)
    road("ouest", [(x, 0) for x in range(-110, -3, 8)] + [(-3.5, 0)], 7.0, "dashed", True, False)
    road("est", [(x, 0) for x in range(4, 111, 8)], 7.0, "dashed", True, False)
    box("junction", (7.0, 7.0, 0.04), (0, 0, 0.01), color="asphalt")

    # STOP : panneau AB4 a droite + ligne d'arret continue sur la voie
    sign("stop", (4.9, -5.0, 0), scale=2.0)
    stop_line((1.75, -4.1), 0, 3.2)

    # campagne : champs plats, haies, arbres
    for (x, y, w, d, c) in ((14, -30, 18, 22, "gold"), (-16, -40, 20, 24, "darkgreen"),
                            (16, 22, 22, 16, "darkgreen"), (-18, 24, 24, 20, "gold"),
                            (-14, -12, 14, 9, "gold"), (13, -10, 12, 9, "darkgreen")):
        box("champ", (w, d, 0.06), (x, y, 0.03), color=c, roughness=1.0)
    scatter_trees((-60, 60, -90, 60), 26, seed=4,
                  avoid=[(-9, 9, -120, 120), (-120, 120, -9, 9)])
    for sx in (-1, 1):
        sphere("colline", 70, (sx * 120, 140, -45), "darkgreen", sub=2, scale=(1.5, 1, 0.8)).visible_shadow = False
    tree((6.2, -16, 0), 1.2, "darkgreen")
    tree((-6.4, -22, 0), 1.2, "green")
    for y in (-50, -30, -12):
        bollard((4.6, y, 0), "white")

    drive_speeds(rig, [(1.75, -60), (1.75, 60)],
                 [(0, kmh(45)), (3.0, 0), (5.0, 0), (7.0, 4.0)], ctx, anchor=(3.0, 53.3))
    head_turn(ctx, [(0, 0), (3.0, 0), (3.4, 32), (3.8, 32), (4.2, -32), (4.7, -32), (5.1, 0), (7.0, 0)])
    eye_icon(ctx, 3.0, 5.1, [(3.0, 0), (3.4, -1), (3.8, -1), (4.2, 1), (4.7, 1), (5.1, 0)])
    caption(ctx, "Arrêt marqué à la ligne", 3.0, 5.0)
    caption(ctx, "Je m'engage quand c'est libre", 5.0, 7.0)
