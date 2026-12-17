"""Insertion sur autoroute 2x2 par une voie d'acceleration : le conducteur cede aux
vehicules de l'autoroute (camion, puis un espace, puis une voiture grise), accelere,
met le clignotant gauche et s'insere derriere le camion (R421-3).
Simplification : camion a 88 km/h (et non 85) pour qu'il depasse reellement le candidat
et laisse un intervalle sur la voie de droite."""
from kit import *
from kit.extra_lotb import *

DURATION = 8.0
POSTER = 4.4

CAM_V = [(0, kmh(66)), (5.0, kmh(72)), (8.0, kmh(100))]
cam_s = speed_profile(CAM_V)
CAM_Y0 = -105.0
cam_y = lambda t: CAM_Y0 + cam_s(t)
RAMP = [(9.0, -240), (9.0, -120), (5.45, -62), (5.45, 150)]


def ramp_x(y):
    for (x0, y0), (x1, y1) in zip(RAMP, RAMP[1:]):
        if y <= y1:
            u = max(0.0, (y - y0) / (y1 - y0))
            u = u * u * (3 - 2 * u)
            return x0 + (x1 - x0) * u
    return RAMP[-1][0]


merge = smooth([(5.2, 0.0), (7.6, 1.0)])
cam_x = lambda t: ramp_x(cam_y(t)) + (1.75 - ramp_x(cam_y(t))) * merge(t)
VT = kmh(88)
TRUCK_T = 2.0  # le camion a l'avant a 7 m devant le conducteur
truck_front = lambda t: cam_y(TRUCK_T) + 7.0 + VT * (t - TRUCK_T)
truck_y = lambda t: truck_front(t) - 4.3
GAP = 4.0 * VT
grey_y = lambda t: truck_front(t) - 8.4 - GAP - 2.17


def build(ctx):
    rig = driver_camera(ctx, loc=(9.0, CAM_Y0, 0), fov=60, pitch=-4, shift_y=-0.05, bob=0.012, hood="blue")
    setup_environment(ctx, "day")
    y0, y1 = -240, 420
    main = [(0, y0), (0, y1)]
    ribbon("chaussee", main, 7.0, color="asphalt")
    ribbon("chaussee_g", [(-8.7, y0), (-8.7, y1)], 7.0, color="asphalt")  # sens inverse
    ribbon("accot_d", main, 2.6, color="asphalt_dark", offset=5.0)
    ribbon("terre_plein", [(-4.35, y0), (-4.35, y1)], 1.2, color="#9aa07c")
    dashed("axe", main, 3.0, 10.0, 0.15)
    solid_line("rive_g", main, 0.18, offset=-3.3)
    # voie d'insertion (bretelle), asphalte + marquage
    ramp_pts = []
    for y in range(-240, 151, 5):
        ramp_pts.append((ramp_x(y), y))
    ribbon("bretelle", ramp_pts, 3.5, color="asphalt")
    taper = [(3.5, 150), (5.45 + 1.75, 150), (3.5, 185)]
    mesh_obj("fin_voie", [(5.2, 150, 0.02), (7.2, 150, 0.02), (3.5, 190, 0.02)], [(0, 1, 2)], "asphalt",
             shadow=False)
    dashed("rive_d_tiret", [(3.45, -62), (3.45, 150)], 3.0, 3.5, 0.16)
    solid_line("rive_d", [(3.45, y0), (3.45, -64)], 0.18)
    solid_line("bretelle_g", [(ramp_x(y) - 1.75 + 0.2, y) for y in range(-240, -60, 5)], 0.15)
    solid_line("bretelle_d", [(ramp_x(y) + 1.75 - 0.2, y) for y in range(-240, 151, 5)], 0.15)
    yield_line((5.45, -64), 0, 3.0)
    sign("yield", (8.0, -60, 0), 0, 1.9)
    guardrail(y0, y1, -4.35)
    guardrail(y0, -80, 12.0)
    for y in range(-230, 420, 40):
        balise((8.2 if y > -60 else 12.4, y, 0), 1.5)
    for sx in (1, -1):
        scatter_trees((sx * 14, sx * 60 + (6 if sx > 0 else -6), y0, y1), 40, seed=4 + sx,
                      avoid=[(-16, 16, y0, y1)])
    scatter_trees((-60, -20, y0, y1), 26, seed=9)
    scatter_trees((16, 70, y0, y1), 26, seed=11)

    drive(rig, ctx, cam_x, cam_y, min_speed=8.0)
    mirror = rear_mirror(rig)
    blinker(rig, ctx, -1, 5.0, 7.8)

    tr = truck("camion", "white", "blue")
    drive(tr, ctx, lambda t: 1.75, truck_y)
    gr = car("voiture_grise", "grey")
    drive(gr, ctx, lambda t: 1.75, grey_y)
    # sens inverse
    for i, (c, y, v) in enumerate((("red", 200, 30), ("white", 330, 33))):
        oc = car("inv%d" % i, c, rot_z=180)
        drive(oc, ctx, lambda t, y=y, v=v: -8.7 + 1.9, lambda t, y=y, v=v: y - v * t)
    mirror_vehicle(mirror, ctx, lambda: truck("camion_mini", "white", "blue"),
                   lambda t: (cam_x(t), cam_y(t)), lambda t: (1.75, truck_y(t)), 0.0, 3.4,
                   k=0.5, dmin=5.0, smax=0.021)
    mirror_vehicle(mirror, ctx, lambda: car("grise_mini", "grey"),
                   lambda t: (cam_x(t), cam_y(t)), lambda t: (1.75, grey_y(t)), 0.0, DURATION,
                   k=0.9, dmin=7.0)
