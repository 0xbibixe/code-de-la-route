"""Passage a niveau (barrieres levees, feux eteints) : la file de l'autre cote des rails
est arretee, il reste moins d'une longueur de voiture entre le dernier vehicule et les
rails. Le conducteur s'arrete avant la 1re croix de Saint-Andre ; la file avance de 5 m ;
il ne s'engage que lorsque l'espace libre depasse la longueur de sa voiture (R422-3).
Simplification : demarrage a ~15 m de la croix (et non 30 m) pour tenir en 8 s."""
from kit import *
from kit.extra_lotb import *

DURATION = 8.0
POSTER = 4.0

CAM_Y0 = -14.5
CAM_V = [(0, kmh(20)), (1.5, kmh(20)), (4.0, 0.0), (6.4, 0.0), (8.0, kmh(9))]
cam_s = speed_profile(CAM_V)
cam_y = lambda t: CAM_Y0 + cam_s(t)
RAIL_Y = 10.0
QUEUE_Y = [16.2, 22.0, 27.8, 33.6]  # centre de chaque voiture (1re : arriere a 14,05 m)
queue_dy = smooth([(0, 0.0), (4.3, 0.0), (6.0, 5.0)])


def build(ctx):
    rig = driver_camera(ctx, loc=(1.9, CAM_Y0, 0), fov=60, pitch=-4, shift_y=-0.05, bob=0.01, hood="blue")
    setup_environment(ctx, "day")
    straight_road((0, -120), (0, 6.5), width=7.0, center="dashed", sidewalks=True, name="rue_av")
    straight_road((0, 13.5), (0, 140), width=7.0, center="dashed", sidewalks=True, name="rue_ap")
    level_crossing(RAIL_Y, road_w=7.0, depth=3.0, span=70)
    # bande de route sous le PN (entre les deux troncons)
    box("pn_road", (7.0, 7.1, 0.04), (0, RAIL_Y, 0.02), color="asphalt")
    box("pn_axis", (0.15, 3.0, 0.011), (0, RAIL_Y, 0.075), color="white")
    for p0, p1, sb, seed in (((-6.6, -120), (-6.6, 5), 1.0, 1), ((6.6, -120), (6.6, 5), -1.0, 2),
                             ((-6.6, 15), (-6.6, 140), 1.0, 3), ((6.6, 15), (6.6, 140), -1.0, 4)):
        building_row(p0, p1, setback=sb, seed=seed, height=(8, 14))
    for y in (-100, -60, 30, 70):
        tree((-6.0, y, 0), 0.8, "green")
        tree((6.0, y + 10, 0), 0.8, "darkgreen")
    a7_sign((5.3, -4.0, 0), 0, scale=1.9)
    saint_andre((5.1, 5.0, 0), 0, scale=2.0)
    saint_andre((-5.1, 5.0, 0), 0, scale=2.0)
    crossing_lights((5.1, 7.0, 0), 0, 1.7)
    crossing_lights((-5.1, 7.0, 0), 0, 1.7)
    for x in (4.9, -4.9):
        barrier_up((x, 6.2, 0))
        barrier_up((x, 13.8, 0))
    saint_andre((-5.1, 17.0, 0), 180, scale=2.0)

    drive(rig, ctx, lambda t: 1.9, cam_y)
    rear_mirror(rig)

    colors = ("grey", "white", "gold", "purple")
    for i, (y, c) in enumerate(zip(QUEUE_Y, colors)):
        v = car("file%d" % i, c, lights=True)
        drive(v, ctx, lambda t: 1.9, lambda t, y=y: y + queue_dy(t))
    # circulation sens inverse (voie de gauche), fluide, pour la vie de la scene
    oc = car("inverse", "blue", rot_z=180)
    drive(oc, ctx, lambda t: -1.9, lambda t: 70 - 9.0 * t)
