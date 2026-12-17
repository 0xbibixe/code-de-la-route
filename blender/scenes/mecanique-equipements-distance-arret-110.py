"""Distance d'arret a 110 km/h : reaction 30 m (1 s) + freinage 67 m = 97 m.
Un obstacle (voiture grise, feux stop allumes) est a ~100 m. Reperes au sol dores
(reaction) puis rouges (freinage) qui se deploient sous la voiture ; compteur HUD.
Simplification : freinage a decelaration constante (7 m/s2) -> arret a t=5,4 s."""
from kit import *
from kit.extra_misc import *

DURATION = 7.0
POSTER = 6.2
V0 = 110 / 3.6                    # 30,56 m/s
T_REACT = 1.0
D_REACT = V0 * T_REACT            # 30,6 m
D_BRAKE = 67.0
A = V0 * V0 / (2 * D_BRAKE)       # decel pour 67 m exactement
T_BRAKE = V0 / A                  # 4,4 s
T_STOP = T_REACT + T_BRAKE        # 5,4 s
LEAD_REAR = 102.8                 # arriere de la voiture grise (arret a ~3 m)
XR = 1.85


def y_cam(t):
    if t <= T_REACT:
        return V0 * t
    tb = min(t - T_REACT, T_BRAKE)
    return D_REACT + V0 * tb - 0.5 * A * tb * tb


def speed_kmh(t):
    if t <= T_REACT:
        return 110.0
    return max(0.0, (V0 - A * (t - T_REACT)) * 3.6)


def build(ctx):
    rig = driver_camera(ctx, loc=(XR, 0, 0), fov=50, pitch=-2, shift_y=-0.04, bob=0.006,
                        hood="blue")
    setup_environment(ctx, "day")
    carriageway(0.0, -30, 800, 7.4)
    road("sens_oppose", [(-14.5, -30 + 15 * i) for i in range(56)], 7.4, "dashed", False, False)
    box("glissiere", (0.35, 840, 0.7), (-5.6, 400, 0.35), color="grey")
    box("glissiere_h", (0.36, 840, 0.12), (-5.6, 400, 0.62), color="white")
    scatter_trees((6.5, 18, -10, 600), 20, seed=51, kind="cone")
    scatter_trees((-30, -20, -10, 600), 14, seed=52, kind="cone")

    lead = car("grise", "#8c949b", (XR, LEAD_REAR + 2.15, 0), lights=True)
    stop_lights(lead, -2.17, size=(0.55, 0.07, 0.3), ctx=ctx, windows=[(0.0, DURATION)])
    # reperes au sol
    b1 = ground_band(XR - 1.2, XR + 1.2, 0, D_REACT, z=0.07, color="gold", emit=1.0)
    reveal_follow(b1, ctx, 0.0, D_REACT, y_cam, 0.0, T_REACT, lead=2.8)
    b2 = ground_band(XR - 1.2, XR + 1.2, D_REACT, D_REACT + D_BRAKE, z=0.07, color="red", emit=1.0)
    reveal_follow(b2, ctx, D_REACT, D_BRAKE, y_cam, T_REACT, DURATION, lead=2.8)
    mirror = box("retro", (0.22, 0.12, 0.14), (1.02, 0.9, 0.98), color="darkblue", parent=rig,
                 bevel=0.03)
    mirror.visible_shadow = False
    path_move(rig, ctx, lambda t: XR, y_cam, -0.3, DURATION + 0.3, dt=0.1)

    hud = hud_root()
    hud_pill(hud, "Réaction : 30 m", 0, 0.86, size=0.07, bg="#ffc800", color="#2b2f33",
             windows=[(0.0, T_REACT)], ctx=ctx)
    hud_pill(hud, "Début du freinage : 67 m", 0, 0.86, size=0.062, bg="#ff4b4b", color="#ffffff",
             windows=[(T_REACT, T_STOP)], ctx=ctx)
    hud_pill(hud, "Distance d'arrêt : 97 m", 0, 0.86, size=0.068, bg="#58cc02", color="#ffffff",
             windows=[(T_STOP, DURATION)], ctx=ctx)
    # compteur (par pas de 10 km/h)
    for v in range(110, -1, -10):
        wins = [(t / 20.0, (t + 1) / 20.0) for t in range(0, int(DURATION * 20))
                if int(round(speed_kmh(t / 20.0 + 0.025) / 10.0)) * 10 == v]
        if not wins:
            continue
        # fusion des fenetres contigues
        merged = [list(wins[0])]
        for a, b in wins[1:]:
            if abs(a - merged[-1][1]) < 1e-6:
                merged[-1][1] = b
            else:
                merged.append([a, b])
        hud_pill(hud, "%d km/h" % v, 0, -0.62, size=0.1, color="#ffffff", bg="#2b2f33",
                 width=0.5, windows=[tuple(m) for m in merged], ctx=ctx)
