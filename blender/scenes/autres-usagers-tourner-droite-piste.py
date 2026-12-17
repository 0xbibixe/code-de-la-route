"""Tourner a droite avec une piste cyclable verte qui traverse la rue a prendre.
Voiture a ~15 km/h, clignotant droit ; le conducteur regarde a droite, un cycliste
(20 km/h) arrive sur la piste : la voiture s'arrete avant la piste (t=4 s), le
cycliste traverse devant elle (t=5 s)."""
import math
from kit import *
from kit.extra_misc import *
from kit.road import Z_MARK

DURATION = 6.5
POSTER = 4.4
V0 = 15 / 3.6            # 4,17 m/s
V_BIKE = 20 / 3.6        # 5,56 m/s
TX = 11.0                # axe de la piste (traverse la rue a prendre)
T_STOP, T_CROSS = 4.0, 5.0
R = 3.0
PATH = ([(1.75, -10.5), (1.75, -4.75)] + arc_points(4.75, -4.75, R, 180, 90, 20))
PL = polyline_length(PATH)


def dist_s(t):
    """Abscisse parcourue : croisiere puis freinage lineaire jusqu'a l'arret a T_STOP."""
    t1 = 1.0
    d1 = V0 * min(t, t1)
    tt = min(max(t - t1, 0.0), T_STOP - t1)
    d2 = V0 * tt - 0.5 * V0 / (T_STOP - t1) * tt * tt
    return (d1 + d2) * PL / (V0 * t1 + 0.5 * V0 * (T_STOP - t1))


def build(ctx):
    rig = driver_camera(ctx, loc=(1.75, -10.5, 0), fov=66, pitch=-4, shift_y=-0.04, bob=0.008,
                        hood="blue")
    setup_environment(ctx, "day", ground_color="sidewalk")
    # rue principale (axe Y) : deux troncons de part et d'autre du carrefour
    for a, b in ((-80, -3.5), (3.5, 80)):
        pts = [(0, a + (b - a) * i / 16) for i in range(17)]
        road("rue", pts, 7.0, "dashed", True, False)
        sidewalk("trottoir_d", pts, 2.5, -4.75)
    sidewalk("trottoir_g", [(0, -80 + 160 * i / 40) for i in range(41)], 2.5, 4.75)
    box("carrefour", (7, 7, 0.04), (0, 0, 0.01), color="asphalt")
    # rue a prendre a droite (sens +X), sans trottoir pour laisser passer la piste
    road("rue_droite", [(3.5 + 76.5 * i / 20, 0) for i in range(21)], 7.0, "dashed", False, False)
    # piste cyclable verte : traverse la rue a prendre
    ppts = [(TX, -80 + 160 * i / 40) for i in range(41)]
    ribbon("piste", ppts, 2.4, 0.05, "green")
    for s in (-1, 1):
        solid_line("piste_bord", ppts, 0.1, z=0.055, offset=s * 1.1)
    # decor
    building_row((-6, -80), (-6, 80), setback=2.5, seed=31, height=(9, 18))
    building_row((6, 8), (6, 80), setback=-2.5, seed=32, height=(9, 18))
    building_row((15, 5.5), (80, 5.5), setback=2.5, seed=33, height=(8, 16))
    building_row((15, -5.5), (80, -5.5), setback=-2.5, seed=34, height=(8, 16))
    for x, y in ((15.5, -16), (15.5, -28), (15.5, -40), (7.5, -22), (7.5, -36)):
        tree((x, y, 0), 0.9, "green")
    sign("mandatory", (5.2, -9.5, 0), rot_z=0, scale=1.8)   # piste cyclable (rond bleu)
    # cycliste
    bike = bicycle("cycliste", "gold", (TX, -29.5, 0), rider_color="red")
    path_move(bike, ctx, lambda t: TX, lambda t: -29.5 + V_BIKE * t, -0.3, DURATION + 0.3)
    # voiture : approche, tourne a droite, s'arrete avant la piste
    path_move(rig, ctx, lambda t: polyline_at(PATH, dist_s(t))[0],
              lambda t: polyline_at(PATH, dist_s(t))[1], -0.3, DURATION + 0.3, dt=0.08,
              head=lambda t: -28 * smooth(t, 1.8, 2.8) + 28 * smooth(t, 4.2, 5.2),
              yaw0=0.0)

    hud = hud_root()
    hud_pill(hud, "Priorité au cycliste sur la piste", 0, 0.86, size=0.056,
             windows=[(0.2, DURATION)], ctx=ctx)
    hud_arrow(hud, 1, 0.8, 0.70, windows=blink_windows(0.0, 4.4), ctx=ctx)
