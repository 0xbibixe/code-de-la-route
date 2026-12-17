"""Depassement d'un cycliste en agglomeration : voiture a 40 km/h, cycliste a 18 km/h
(25 m devant, a 1 m du bord droit). Clignotant gauche a t=1 s, deport, bande doree de
1 m entre la voiture et le cycliste a partir de t=3 s, retour a droite vers t=6 s."""
from kit import *
from kit.extra_misc import *

DURATION = 6.5
POSTER = 3.6
V_CAR = 40 / 3.6     # 11,1 m/s
V_BIKE = 18 / 3.6    # 5 m/s
X_BIKE = 2.5         # 1 m du bord droit (bord a x = 3,5)
X_RIGHT, X_LEFT = 1.75, 0.325   # voie de droite / position deportee (1,0 m entre carrosserie et cycliste)


def car_x(t):
    out = smooth(t, 1.0, 2.0, X_RIGHT, X_LEFT)
    return out if t < 5.0 else smooth(t, 5.0, 6.2, X_LEFT, X_RIGHT)


def build(ctx):
    rig = driver_camera(ctx, loc=(1.75, 0, 0), fov=64, pitch=-4, shift_y=-0.06, bob=0.01,
                        hood="blue")
    setup_environment(ctx, "day", ground_color="sidewalk")
    pts = [(0, -30 + 5 * i) for i in range(60)]
    road("rue", pts, 7.0, "dashed", True, True, 2.5)
    for p0, p1, sb, seed in (((-4, -30), (-4, 300), 1.0, 21), ((4, -30), (4, 300), -1.0, 22)):
        building_row(p0, p1, setback=sb * 3.0, seed=seed, height=(9, 18))
    for y in range(-20, 250, 14):
        tree((-4.2, y, 0), 0.9, "green")
        tree((4.2, y + 7, 0), 0.9, "darkgreen")

    # cycliste
    bike = bicycle("cycliste", "green", (X_BIKE, 25, 0))
    path_move(bike, ctx, lambda t: X_BIKE, lambda t: 25 + V_BIKE * t, -0.3, DURATION + 0.3)
    # bande doree d'1 m (collee au cycliste), de l'avant du cycliste vers l'arriere
    band = ground_band(-1.25, -0.25, -10, 18, z=0.06, color="gold", emit=1.0, parent=bike)
    band_ticks(band, -1.25, -0.25, 28, step=28, w=0.14)
    set_visible(band, ctx, [(3.0, 5.4)])

    # retroviseur droit (repere) + conducteur
    mirror = box("retro", (0.22, 0.12, 0.14), (1.02, 0.9, 0.98), color="darkblue", parent=rig,
                 bevel=0.03)
    mirror.visible_shadow = False
    path_move(rig, ctx, car_x, lambda t: V_CAR * t, -0.3, DURATION + 0.3)

    hud = hud_root()
    hud_pill(hud, "Agglomération : 1 m minimum", 0, 0.86, size=0.058, windows=[(0.2, DURATION)],
             ctx=ctx)
    hud_pill(hud, "1 m mini", 0, 0.60, size=0.1, color="#2b2f33", bg="#ffc800", width=0.5,
             windows=[(3.0, 5.4)], ctx=ctx)
    hud_arrow(hud, -1, -0.8, 0.70, windows=blink_windows(1.0, 2.6), ctx=ctx)
    hud_arrow(hud, 1, 0.8, 0.70, windows=blink_windows(5.0, 6.4), ctx=ctx)
