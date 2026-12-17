"""Brouillard dense, visibilite < 50 m : route departementale, seule la ligne de rive
est lisible, la balise '50 m' et les feux d'une voiture n'apparaissent que tres pres."""
from kit import *
from kit.extra_misc import *

DURATION = 6.0
POSTER = 4.2
V_CAM = 11.0   # ~40 km/h, approche lente
V_LEAD = 8.3   # ~30 km/h : la voiture devant se rapproche (feux visibles vers 40 m)


def build(ctx):
    rig = driver_camera(ctx, loc=(1.75, 0, 0), fov=58, pitch=-7, shift_y=-0.05, bob=0.01,
                        hood="blue")
    setup_environment(ctx, "fog")
    fog_lights(40.0, "#dfe5e8")  # tout est blanc a ~44 m (< 50 m)
    # route a double sens : axe pointille, lignes de rive pleines
    pts = [(0, -20 + 5.2 * i) for i in range(86)]
    r = road("route", pts, 7.0, "dashed", False, False)
    for s in (-1, 1):
        solid_line("rive", pts, 0.18, offset=s * 3.15, parent=r)
    # balises de bord de route (rouge/blanc) tous les 10 m : s'evanouissent vers 40 m
    for y in range(10, 140, 10):
        for sx in (-1, 1):
            bollard((sx * 4.3, y, 0), "white")
    # la balise "50 m" (panneau) a 50 m devant le point de depart : invisible au depart
    board("50 m", (5.6, 50.0, 0), w=1.7, h=0.9, color="white", text_color="black", scale=0.8)
    scatter_trees((-14, -7, -10, 160), 7, seed=3, kind="round")
    scatter_trees((7, 14, -10, 160), 7, seed=4, kind="round")
    # voiture devant : feux arriere (apparaissent vers 40 m)
    lead = car("devant", "white", (1.75, 55.0, 0), lights=True)
    stop_lights(lead, -2.17, ctx=ctx, windows=[(0, DURATION)], emit=7.0)
    mark_light(lead)
    path_move(lead, ctx, lambda t: 1.75, lambda t: 55.0 + V_LEAD * t, -0.2, DURATION + 0.2)
    path_move(rig, ctx, lambda t: 1.75, lambda t: V_CAM * t, -0.2, DURATION + 0.2)
    hud = hud_root()
    hud_pill(hud, "Visibilité < 50 m", 0, 0.86, size=0.075, color="#ffffff", bg="#2b2f33",
             windows=[(0.3, DURATION)], ctx=ctx)
