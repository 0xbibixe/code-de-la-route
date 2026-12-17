"""Distance de securite de 2 s : une voiture blanche roule devant a vitesse constante,
elle passe un repere fixe (ligne doree + poteau) a t=1,5 s ; notre vehicule le passe
2 s plus tard (t=3,5 s). Un chrono s'affiche entre les deux passages."""
from kit import *
from kit.extra_misc import *

DURATION = 6.0
POSTER = 3.0
V = 12.5                 # 45 km/h
GAP = 2.0 * V            # 25 m = 2 s
T_LEAD = 1.5             # la voiture de devant passe le repere
Y_MARK = GAP + V * T_LEAD  # position du repere


def build(ctx):
    rig = driver_camera(ctx, loc=(1.75, 0, 0), fov=50, pitch=-3, shift_y=-0.08, bob=0.01,
                        hood="blue")
    setup_environment(ctx, "day")
    pts = [(0, -20 + 6 * i) for i in range(70)]
    r = road("route", pts, 7.0, "dashed", False, False)
    for s in (-1, 1):
        solid_line("rive", pts, 0.18, offset=s * 3.15, parent=r)
    scatter_trees((-16, -6, -10, 400), 22, seed=11)
    scatter_trees((6.5, 16, -10, 400), 22, seed=12)
    for y in range(0, 400, 20):
        bollard((4.3, y, 0), "white")
        bollard((-4.3, y, 0), "white")
    # repere fixe : ligne doree sur la chaussee + poteau rouge/blanc au bord
    mk = box("repere", (7.0, 0.7, 0.01), (0, Y_MARK, 0.06), color="gold",
             material=mat("gold", 0.8, emit=0.8, unique="mark"))
    mk.visible_shadow = False
    striped_pole((4.4, Y_MARK, 0), 2.6)
    striped_pole((-4.4, Y_MARK, 0), 2.6)

    lead = car("devant", "white", (1.75, GAP, 0), lights=True)
    path_move(lead, ctx, lambda t: 1.75, lambda t: GAP + V * t, -0.3, DURATION + 0.3)
    path_move(rig, ctx, lambda t: 1.75, lambda t: V * t, -0.3, DURATION + 0.3)

    hud = hud_root()
    hud_pill(hud, "Au moins 2 secondes", 0, 0.86, size=0.068, windows=[(0.2, DURATION)], ctx=ctx)
    # chrono : de 0,0 s (la voiture de devant passe le repere) a 2,0 s (nous le passons)
    steps = ["0,0 s", "0,5 s", "1,0 s", "1,5 s"]
    for i, txt in enumerate(steps):
        a = T_LEAD + 0.5 * i
        hud_pill(hud, txt, 0, 0.60, size=0.11, color="#2b2f33", bg="#ffc800", width=0.5,
                 windows=[(a, a + 0.5)], ctx=ctx)
    hud_pill(hud, "2,0 s", 0, 0.60, size=0.11, color="#ffffff", bg="#58cc02", width=0.5,
             windows=[(T_LEAD + 2.0, DURATION)], ctx=ctx)
