"""Distance d'arret a 50 km/h en ville : un pieton sort de derriere un camion gare a ~28 m ;
14 m de reaction (1 s) + 14 m de freinage = 28 m, arret juste avant le pieton."""
from kit import *
from kit.extra_route import *

DURATION = 6.0
POSTER = 2.6

V0, T_EVENT, REACTION, D_BRAKE = 50.0, 1.0, 1.0, 14.0
PED_SPEED = 1.0  # m/s


def build(ctx):
    a = decel_for(V0, D_BRAKE)
    me = Track(stop_profile(V0, T_EVENT, REACTION, a), 0.0, DURATION + 1)
    t_stop = T_EVENT + REACTION + V0 * KMH / a
    rig = driver_camera(ctx, loc=(1.75, 0, 0), fov=56, pitch=5, shift_y=0.0, bob=0.012, hood="blue")
    setup_environment(ctx, "day", ground_color="sidewalk")

    # rue : 2 voies (x -3.5..3.5), bande de stationnement a droite, trottoirs surleves
    carriageway(-3.5, 2, -60, 220, lane_w=3.5, shoulder_r=2.3)
    for x0, x1 in ((5.8, 8.8), (-6.5, -3.5)):
        box("trottoir", (x1 - x0, 280, 0.16), ((x0 + x1) / 2, 80, 0.08), color="sidewalk")
    building_row((8.8, -60), (8.8, 220), setback=-0.2, seed=11, height=(9, 18))
    building_row((-6.5, -60), (-6.5, 220), setback=0.2, seed=12, height=(9, 18))
    for i, y in enumerate(range(-45, 220, 14)):
        tree((7.4, y, 0), 0.9, "green" if i % 2 else "darkgreen")
        street_light((-5.0, y + 5, 0), -90 if False else 0)

    z0 = me.y(T_EVENT) + HOOD_FRONT
    r_len = V0 * KMH * REACTION
    z1, z2 = z0 + r_len, z0 + r_len + D_BRAKE
    ped_y = z2 + 0.6
    cx = 1.75
    paint("zone_reaction", cx - 1.2, cx + 1.2, z0, z1, "green", ctx, T_EVENT)
    paint("zone_freinage", cx - 1.2, cx + 1.2, z1, z2, "orange", ctx, T_EVENT)
    for y in (z0, z1, z2):
        paint("trait", cx - 1.7, cx + 1.7, y - 0.2, y + 0.2, "white", ctx, T_EVENT, z=0.08)
    ground_label("14 m", cx, (z0 + z1) / 2, 1.6, "white", ctx=ctx, t0=T_EVENT, stretch=2.0)
    ground_label("14 m", cx, (z1 + z2) / 2, 1.6, "white", ctx=ctx, t0=T_EVENT, stretch=2.0)

    # vehicules gares a droite ; le camion cache le pieton
    truck("camion_gare", "white", "orange", (4.65, ped_y - 5.4, 0))
    for y, col in ((ped_y - 17.0, "blue"), (ped_y - 23.5, "gold"), (ped_y - 30.0, "purple"),
                   (ped_y + 6.0, "green"), (ped_y + 12.0, "orange")):
        car("gare", col, (4.65, y, 0))
    # voiture en sens inverse
    oncoming = car("sens_inverse", "red", (-1.75, 0, 0), 180)
    drive(oncoming, ctx, Track(lambda t: -V0, 80.0, DURATION + 1), -1.75, yaw=180)

    # pieton : cache jusqu'a t = 1 s, puis traverse vers la gauche a 1 m/s
    ped = pedestrian("pieton", "purple", (4.6, ped_y, 0), 90,
                     walk=(int(ctx.t(T_EVENT)), ctx.frames, int(ctx.t(0.7) - 1)))
    x_end = 4.6 - PED_SPEED * (DURATION - T_EVENT)
    move(ped, [(1, (4.6, ped_y, 0), (0, 0, 90)), (ctx.t(T_EVENT), (4.6, ped_y, 0), (0, 0, 90)),
               (ctx.frames, (x_end, ped_y, 0), (0, 0, 90))])

    drive(rig, ctx, me, cx)

    speed_hud(ctx, me.speed, step=5)
    hud_pill(ctx, "chaussée sèche, réaction 1 s", 0.70, "#e5e5e5", 0.042)
    hud_danger(ctx, 0.0, 0.42, 0.2, T_EVENT, T_EVENT + 1.2)
    hud_pill(ctx, "Réaction : 14 m", -0.50, "#58cc02", 0.07, t0=T_EVENT)
    hud_pill(ctx, "Freinage : 14 m", -0.64, "#ff9600", 0.07, t0=T_EVENT + REACTION)
    hud_pill(ctx, "14 m + 14 m = 28 m", -0.80, "#ffc800", 0.075, t0=t_stop - 0.3)
