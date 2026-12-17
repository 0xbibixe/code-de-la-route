"""Distance de securite de 2 s a 90 km/h (25 m/s = 50 m) : la voiture grise passe le poteau
a t=0, notre voiture l'atteint a t=2 s ; 50 m peints au sol, chronometre en surimpression."""
from kit import *
from kit.extra_route import *

DURATION = 6.0
POSTER = 1.0

V, POLE_Y, GAP = 90.0, 110.0, 50.0


def build(ctx):
    me = Track(lambda t: V, POLE_Y - GAP - HOOD_FRONT, DURATION + 1)
    rig = driver_camera(ctx, loc=(1.75, 0, 0), fov=50, pitch=5, shift_y=0.0, bob=0.012, hood="blue")
    setup_environment(ctx, "day")

    carriageway(-3.5, 2, -60, 400, shoulder_r=1.2, shoulder_l=1.2, dash=3.0, gap=10.0)
    for i, y in enumerate(range(-50, 400, 23)):
        tree((-8 - (i % 3) * 2.5, y, 0), 1.4, "green" if i % 2 else "darkgreen")
        tree((9 + (i % 4) * 2.5, y + 9, 0), 1.4, "darkgreen" if i % 2 else "green")
    building((-22, 140, 0), (9, 8, 6), "wall2")
    building((24, 230, 0), (10, 8, 7), "wall3")
    for y in range(-40, 400, 50):
        bollard((4.7, y, 0))

    pole = pole_marker(4.6, POLE_Y, height=5.0)
    for o in pole.children:
        o.scale = (1.6, 1.6, 1.0)
    # 50 m peints : de l'avant du capot (t=0) jusqu'au poteau
    cx = 1.75
    paint("zone_50m", cx - 1.2, cx + 1.2, POLE_Y - GAP, POLE_Y, "green")
    for y in (POLE_Y - GAP, POLE_Y):
        paint("trait", cx - 1.7, cx + 1.7, y - 0.25, y + 0.25, "white", z=0.08)
    ground_label("50 m", cx, POLE_Y - GAP / 2, 5.0, "white", stretch=2.4)

    lead = car("voiture_grise", "#8d949b", (cx, 0, 0))
    drive(lead, ctx, Track(lambda t: V, POLE_Y + 2.17, DURATION + 1), cx)
    drive(rig, ctx, me, cx)

    speed_hud(ctx, lambda t: V, step=10, fy=0.68, size=0.075)
    chrono_hud(ctx, 0.0, 2.0, fy=0.86, step=0.5)
    hud_pill(ctx, "2 secondes = 50 m", -0.50, "#ffc800", 0.075, t0=2.0)
    hud_pill(ctx, "à 90 km/h (25 m/s)", -0.66, "#e5e5e5", 0.05, t0=2.0)
