"""Distance entre poids lourds : sur une 2x2 voies hors agglomeration, deux camions
(80 km/h) se suivent sur la voie de droite avec 50 m entre eux. Une bande doree
repere l'ecart (reperes tous les 10 m jusqu'a 50 m) ; la voiture (110 km/h) double.
Simplification : en 6 s la voiture double le 2e camion et arrive a 25 m du 1er."""
from kit import *
from kit.extra_misc import *

DURATION = 6.0
POSTER = 4.6
V_CAM, V_TRUCK = 110 / 3.6, 80 / 3.6
XR, XL = 1.85, -1.85            # voie de droite / de gauche (sens +Y)
C2_Y0 = 20.6                    # centre du camion 2 au depart (arriere a ~16 m de la voiture)
LEN = 9.0                       # longueur camion (arriere -4,6 / avant +4,3)
GAP = 50.0


def lane_x(t):
    return smooth(t, 0.6, 1.6, XR, XL)


def build(ctx):
    rig = driver_camera(ctx, loc=(XR, 0, 0), fov=54, pitch=-3, shift_y=-0.06, bob=0.01,
                        hood="blue")
    setup_environment(ctx, "day")
    carriageway(0.0, -30, 700, 7.4)                    # notre sens
    road("sens_oppose", [(-14.5, -30 + 15 * i) for i in range(50)], 7.4, "dashed", False, False)
    box("glissiere", (0.35, 740, 0.7), (-5.6, 340, 0.35), color="grey")
    box("glissiere_h", (0.36, 740, 0.12), (-5.6, 340, 0.62), color="white")
    scatter_trees((6.5, 18, -10, 600), 20, seed=41, kind="cone")
    scatter_trees((-30, -20, -10, 600), 14, seed=42, kind="cone")

    c2 = truck("camion2", "white", "gold", (XR, C2_Y0, 0), lights=True)
    c1 = truck("camion1", "white", "blue", (XR, C2_Y0 + 4.3 + GAP + 4.6, 0), lights=True)
    for c, y0 in ((c2, C2_Y0), (c1, C2_Y0 + 4.3 + GAP + 4.6)):
        path_move(c, ctx, lambda t: XR, lambda t, y0=y0: y0 + V_TRUCK * t, -0.3, DURATION + 0.3)

    # bande doree entre les deux camions (attachee au camion 2, a partir de son avant)
    band = ground_band(-1.2, 1.2, 4.3 + 0.3, 4.3 + GAP, z=0.07, color="gold", emit=0.9, parent=c2)
    band_ticks(band, -1.2, 1.2, GAP - 0.3, step=10.0, w=0.35)
    set_visible(band, ctx, [(3.3, DURATION)])

    mirror = box("retro", (0.22, 0.12, 0.14), (1.02, 0.9, 0.98), color="darkblue", parent=rig,
                 bevel=0.03)
    mirror.visible_shadow = False
    path_move(rig, ctx, lane_x, lambda t: V_CAM * t, -0.3, DURATION + 0.3,
              head=None)

    hud = hud_root()
    hud_pill(hud, "Plus de 3,5 t : 50 m", 0, 0.86, size=0.07, windows=[(0.2, DURATION)], ctx=ctx)
    hud_pill(hud, "50 m", 0, 0.60, size=0.11, color="#2b2f33", bg="#ffc800", width=0.45,
             windows=[(3.3, DURATION)], ctx=ctx)
    hud_arrow(hud, -1, -0.8, 0.70, windows=blink_windows(0.1, 1.7), ctx=ctx)
