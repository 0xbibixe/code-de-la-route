"""Catalogue visuel du kit (ignore par render_all.py : prefixe '_').
Rendre : blender -b -P blender/render.py -- --scene _kit-demo --stills 4"""
import os
from kit import *

DURATION = 4.0


def build(ctx):
    mode = os.environ.get("KIT_MODE", "day")  # day | dusk | night | rain | fog
    rig = driver_camera(ctx, loc=(2.0, -30.0, 0.0), fov=70, hood="blue", pitch=-4)
    setup_environment(ctx, mode, cam_rig=rig)
    # carrefour en T (branche sud absente de la route principale E-O ... ici arms 0,90,180)
    intersection((0, 30), width=8, arm=60, arms=(0, 90, 180))
    straight_road((0, -60), (0, 22), width=8, center="dashed", sidewalks=True, name="south")
    # rangee de vehicules et usagers
    car("c1", "blue", (-2, -12, 0), lights=(mode == "night"))
    truck("t1", "white", "orange", (-2, 0, 0))
    bus("b1", "gold", (2, 10, 0))
    motorbike("m1", "orange", (2, -8, 0))
    bicycle("v1", "green", (5.2, -14, 0))
    pedestrian("p1", "purple", (5.6, -10, 0), 180, walk=(1, 100, 6))
    pedestrian("p2", "pink", (6.4, -9, 0), 90)
    crosswalk((0, -18), 0, 7.4)
    stop_line((2, -16), 0, 3.6)
    yield_line((2, -25), 0, 3.6)
    tl = traffic_light((5.2, -4, 0), 0, "red")
    traffic_light_sequence(tl, [(1, "red"), (ctx.t(1.5), "orange"), (ctx.t(2.5), "green")])
    for i, k in enumerate(SIGN_KINDS):
        sign(k, (-6.5, -34 + i * 6, 0), 0, scale=1.7)
    street_light((6.0, -20, 0), 0, on=(mode == "night"))
    tree((-8, -25, 0)); tree((-9, -3, 0), kind="cone")
    building_row((-7, -60), (-7, 20), setback=2.5, seed=3)
    bollard((4.3, -28, 0))
    follow(rig, [(2.0, -30.0), (2.0, -17.0)], 1, ctx.frames)
