"""Ambulance du SAMU qui arrive par l'arriere : visible d'abord dans le retroviseur
(gyrophare bleu), le conducteur ralentit, se range a droite, s'arrete ; l'ambulance
passe a gauche ; il repart (R415-12 / R414-9). Legendes = surimpression applicative."""
from kit import *
from kit.extra_lotb import *

DURATION = 7.0
POSTER = 4.9

CAM_V = [(0, kmh(40)), (2.0, kmh(40)), (4.2, kmh(6)), (5.2, 0.0), (6.0, 0.0), (7.0, kmh(14))]
CAM_Y0 = -72.0
cam_s = speed_profile(CAM_V)
cam_x = smooth([(0, 2.0), (3.2, 2.0), (5.0, 2.95)])
cam_y = lambda t: CAM_Y0 + cam_s(t)
AMB_V = kmh(72)
AMB_T = 5.2  # instant ou l'ambulance est a hauteur du conducteur
amb_x = smooth([(0, 0.6), (3.0, 0.2), (5.2, -1.3), (7, -1.3)])
amb_y = lambda t: cam_y(AMB_T) + AMB_V * (t - AMB_T)


def build(ctx):
    rig = driver_camera(ctx, loc=(2, CAM_Y0, 0), fov=60, pitch=-4, shift_y=-0.05, bob=0.01, hood="blue")
    setup_environment(ctx, "day")
    straight_road((0, -140), (0, 260), width=8.0, center="dashed", sidewalks=True, name="avenue")
    for p0, p1, sb, seed in (((-7, -140), (-7, 260), 1.0, 1), ((7, -140), (7, 260), -1.0, 2)):
        building_row(p0, p1, setback=sb, seed=seed, height=(10, 20))
    for y in range(-130, 250, 16):
        tree((-5.6, y + 4, 0), 0.8, "green")
        tree((5.6, y - 3, 0), 0.8, "darkgreen")
    for y in (-100, -40, 20, 80):
        street_light((5.4, y, 0), 0, False)
    sign("priority", (6.0, -50, 0), scale=1.9)

    drive(rig, ctx, cam_x, cam_y)

    mirror = rear_mirror(rig)
    blue_lead = car("voiture_devant", "blue")
    drive(blue_lead, ctx, smooth([(0, 2.0), (3.5, 2.0), (5.5, 2.9)]),
          lambda t: cam_y(t) + 30 + 4 * min(t, 4.0) * 0.0)
    # circulation sens inverse : une camionnette blanche
    oncoming = truck("camion_inverse", "white", "orange", rot_z=180)
    drive(oncoming, ctx, lambda t: -2.0, lambda t: 160 - kmh(40) * t, yaw_extra=0)

    amb = ambulance("ambulance", ctx=ctx, flash=(0.0, DURATION))
    drive(amb, ctx, amb_x, amb_y)
    mirror_vehicle(mirror, ctx, lambda: ambulance("amb_mini", ctx=ctx, flash=(0.0, DURATION)),
                   lambda t: (cam_x(t), cam_y(t)), lambda t: (amb_x(t), amb_y(t)), 0.0, DURATION,
                   k=0.6, dmin=6.0)
