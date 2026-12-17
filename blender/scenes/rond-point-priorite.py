"""Rond-point : cedez-le-passage. Le conducteur s'approche, une voiture deja
engagee (venant de sa gauche) traverse devant lui : il doit ceder."""
from kit import *

DURATION = 6.0
POSTER = 0.4


def build(ctx):
    cam_rig = driver_camera(ctx, loc=(2.0, -40.0, 0.0), fov=56, pitch=-4, shift_y=0.0, bob=0.012, hood="blue")
    setup_environment(ctx, "day")

    rb = roundabout(center=(0, 0), island_r=6.0, ring_w=5.5, branches=4, angle0=-90, arm=95,
                    branch_w=8.0)
    # passage pieton + panneau cedez-le-passage cote usager (a droite de la voie)
    crosswalk((0, -15.5), angle=0, length=7.4)
    sign("yield", (5.0, -14.5, 0), rot_z=0, scale=1.9)
    sign("danger", (-5.5, -52.0, 0), rot_z=0, scale=1.9)  # annonce de carrefour

    # decor : batiments en alignement + arbres le long des branches
    for p0, p1, sb, seed in (((-7, -95), (-7, -17), 1.0, 1), ((7, -95), (7, -17), -1.0, 2),
                             ((-7, 17), (-7, 95), 1.0, 3), ((7, 17), (7, 95), -1.0, 4)):
        building_row(p0, p1, setback=sb * 2.5, seed=seed, height=(10, 22))
    for p0, p1, sb, seed in (((-17, -7), (-95, -7), 1.0, 5), ((-17, 7), (-95, 7), -1.0, 6),
                             ((17, -7), (95, -7), -1.0, 7), ((17, 7), (95, 7), 1.0, 8)):
        building_row(p0, p1, setback=sb * 2.5, seed=seed, height=(8, 18))
    for y in range(-80, -20, 13):
        tree((-7.6, y, 0), 1.0, "green")
        tree((7.6, y - 4, 0), 1.0, "darkgreen")
    for sx, sy in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        tree((sx * 19, sy * 19, 0), 1.3, "darkgreen")
        building((sx * 31, sy * 28, 0), (12, 11, 16), "wall2" if sx > 0 else "wall3")

    # voiture deja engagee dans le giratoire (sens anti-horaire), vient de la gauche
    ring = arc_points(0, 0, rb["ring_r"], 128, 345, 60)
    other = car("voiture", "red", (0, 0, 0))
    follow(other, ring, int(ctx.t(0.0)), int(ctx.t(ctx.seconds)))

    # trafic lointain : camion qui s'eloigne sur la branche nord
    tr = truck("camion", "white", "blue", (2.0, 22, 0))
    move(tr, [(ctx.t(0), (2.0, 22, 0), (0, 0, 0)), (ctx.t(ctx.seconds), (2.0, 70, 0), (0, 0, 0))])

    # approche du conducteur : decelere jusqu'a l'arret derriere le passage pieton
    follow(cam_rig, [(2.0, -40.0), (2.0, -21.5)], 1, ctx.frames, ease="out", z=0.0)
