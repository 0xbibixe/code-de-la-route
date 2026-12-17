"""Depassement d'un cycliste hors agglomeration (D, 80 km/h) : retroviseur, clignotant
gauche, depassement avec une regle au sol de 1,6 m d'ecart lateral, rabattement avec
clignotant droit (R414-4). Legendes = surimpression applicative."""
from kit import *
from kit.extra_lotb import *

DURATION = 8.0
POSTER = 3.6

CAM_V = [(0, kmh(70)), (1.0, kmh(70)), (3.0, kmh(48)), (5.0, kmh(48)), (7.0, kmh(66)), (8, kmh(70))]
BIKE_V = kmh(20)
PASS_T = 4.2  # le capot est a hauteur du cycliste
cam_s = speed_profile(CAM_V)
CAM_Y0 = 0.0
cam_y = lambda t: CAM_Y0 + cam_s(t)
BIKE_X = 3.0
bike_y = lambda t: cam_y(PASS_T) + 0.0 + BIKE_V * (t - PASS_T)
cam_x = smooth([(0, 1.75), (2.0, 1.75), (3.6, BIKE_X - 2.775), (5.2, BIKE_X - 2.775), (7.0, 1.75)])


def build(ctx):
    rig = driver_camera(ctx, loc=(1.75, CAM_Y0, 0), fov=60, pitch=-4, shift_y=-0.05, bob=0.012, hood="blue")
    setup_environment(ctx, "day")
    ymin, ymax = -80, 420
    straight_road((0, ymin), (0, ymax), width=7.0, center="dashed", sidewalks=False, name="dep")
    # accotements en gravier clair
    for s in (-1, 1):
        ribbon("accot", [(0, ymin), (0, ymax)], 1.2, color="#b9b09a", offset=s * 4.1)
    # bornes blanches a droite, arbres epars, collines
    for y in range(int(ymin), int(ymax), 25):
        bollard((5.3, y, 0), "white")
    scatter_trees((-40, 40, ymin, ymax), 46, seed=7, avoid=[(-8, 8, ymin, ymax)])
    for x, y, r, c in ((-90, 260, 60, "green"), (110, 320, 70, "darkgreen"), (-130, 150, 50, "darkgreen")):
        sphere("colline", r, (x, y, -r * 0.55), c, None, sub=2, scale=(1.6, 1.2, 0.6), roughness=1.0)
    building((-26, 140, 0), (10, 8, 6), "wall2")
    sign("danger", (-5.6, 60, 0), 0, 1.8)

    drive(rig, ctx, cam_x, cam_y)
    rear_mirror(rig)
    blinker(rig, ctx, -1, 2.0, 3.9)
    blinker(rig, ctx, 1, 5.2, 7.2)

    anchor = group("cycliste_pos")
    drive(anchor, ctx, lambda t: BIKE_X, bike_y)
    bk = bicycle("velo", "green", rider_color="gold")
    bk.parent = anchor
    bk.scale = (1.3, 1.3, 1.3)
    rl = ruler_ground(1.6, (-0.25, 0, 0), "1,6 m", anchor, size=0.85)
    hide_between(rl, ctx, [(2.3, 4.7)])
    # voiture venant en face, tres loin, pour le double sens
    oc = car("inverse", "orange", rot_z=180)
    drive(oc, ctx, lambda t: -1.75, lambda t: 330 - kmh(80) * t)
