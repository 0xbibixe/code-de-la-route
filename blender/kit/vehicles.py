"""Vehicules low-poly. Origine au sol au centre, avant = +Y, ~echelle reelle (m).
Chaque fonction renvoie un empty racine : l'animer avec move()/follow()."""
import bpy
from .core import group, box, cyl, sphere
from .materials import mat

HEAD_LIGHT = "#fff3b0"


def _wheels(root, xs, ys, r=0.34, w=0.26, color="black"):
    for x in xs:
        for y in ys:
            cyl("wheel", r, w, (x, y, r), (0, 90, 0), color=color, parent=root, seg=12)
            cyl("hub", r * 0.5, w + 0.02, (x, y, r), (0, 90, 0), color="grey", parent=root, seg=8)


def _lights(root, y_front, y_back, w, z, on=False):
    for s in (-1, 1):
        box("headlight", (0.32, 0.06, 0.18), (s * w * 0.36, y_front, z), color=HEAD_LIGHT,
            parent=root, material=mat(HEAD_LIGHT, 0.4, emit=6.0 if on else 0.0))
        box("taillight", (0.32, 0.06, 0.16), (s * w * 0.36, y_back, z), color="red",
            parent=root, material=mat("red", 0.4, emit=3.0 if on else 0.0, unique="tail"))


def car(name="car", color="red", loc=(0, 0, 0), rot_z=0.0, lights=False):
    r = group(name, loc, (0, 0, rot_z))
    box("body", (1.85, 4.3, 0.62), (0, 0, 0.66), color=color, parent=r, bevel=0.14)
    box("cabin", (1.66, 2.1, 0.58), (0, -0.25, 1.2), color="glass", parent=r, bevel=0.1,
        roughness=0.3)
    box("roof", (1.74, 1.95, 0.08), (0, -0.25, 1.52), color=color, parent=r, bevel=0.03)
    _wheels(r, (-0.92, 0.92), (-1.35, 1.35))
    _lights(r, 2.17, -2.17, 1.85, 0.78, lights)
    return r


def truck(name="truck", color="white", cab_color="blue", loc=(0, 0, 0), rot_z=0.0, lights=False):
    r = group(name, loc, (0, 0, rot_z))
    box("chassis", (2.1, 8.4, 0.4), (0, -0.4, 0.62), color="black", parent=r)
    box("cab", (2.45, 2.2, 2.1), (0, 3.2, 1.55), color=cab_color, parent=r, bevel=0.12)
    box("cab_glass", (2.3, 0.08, 0.8), (0, 4.3, 2.0), color="glass", parent=r, roughness=0.3)
    box("cargo", (2.55, 6.0, 2.7), (0, -1.1, 2.0), color=color, parent=r, bevel=0.06)
    _wheels(r, (-1.1, 1.1), (3.2, -1.0, -2.4), r=0.5, w=0.3)
    _lights(r, 4.3, -4.6, 2.4, 0.95, lights)
    return r


def bus(name="bus", color="gold", loc=(0, 0, 0), rot_z=0.0, lights=False):
    r = group(name, loc, (0, 0, rot_z))
    box("body", (2.55, 11.5, 2.9), (0, 0, 1.75), color=color, parent=r, bevel=0.15)
    for s in (-1, 1):
        box("windows", (0.06, 9.8, 0.95), (s * 1.28, -0.2, 2.25), color="glass", parent=r,
            roughness=0.3)
    box("windshield", (2.3, 0.06, 1.1), (0, 5.78, 2.15), color="glass", parent=r, roughness=0.3)
    box("stripe", (2.58, 11.0, 0.25), (0, 0, 1.15), color="white", parent=r)
    _wheels(r, (-1.1, 1.1), (3.8, -3.6), r=0.5, w=0.3)
    _lights(r, 5.77, -5.77, 2.3, 0.75, lights)
    return r


def _rider(root, y, z, color="blue", helmet="gold"):
    box("torso", (0.42, 0.28, 0.6), (0, y, z), color=color, parent=root, bevel=0.06)
    sphere("head", 0.16, (0, y, z + 0.5), helmet, root)
    for s in (-1, 1):
        box("arm", (0.1, 0.5, 0.1), (s * 0.24, y + 0.3, z + 0.1), color=color, parent=root)
        box("leg", (0.14, 0.55, 0.14), (s * 0.18, y + 0.1, z - 0.42), color="darkblue", parent=root)


def motorbike(name="moto", color="orange", loc=(0, 0, 0), rot_z=0.0, rider_color="blue"):
    r = group(name, loc, (0, 0, rot_z))
    for y in (-0.7, 0.7):
        cyl("wheel", 0.33, 0.14, (0, y, 0.33), (0, 90, 0), color="black", parent=r, seg=12)
    box("frame", (0.22, 1.5, 0.35), (0, 0, 0.62), color=color, parent=r, bevel=0.06)
    box("tank", (0.3, 0.6, 0.25), (0, 0.2, 0.9), color=color, parent=r, bevel=0.06)
    box("bars", (0.7, 0.08, 0.08), (0, 0.55, 1.02), color="black", parent=r)
    _rider(r, -0.15, 1.2, rider_color)
    return r


def bicycle(name="bike", color="green", loc=(0, 0, 0), rot_z=0.0, rider_color="gold"):
    r = group(name, loc, (0, 0, rot_z))
    for y in (-0.55, 0.55):
        cyl("wheel", 0.34, 0.05, (0, y, 0.34), (0, 90, 0), color="black", parent=r, seg=14)
    box("frame", (0.05, 1.1, 0.06), (0, 0, 0.62), color=color, parent=r, rot=(-12, 0, 0))
    box("bars", (0.5, 0.05, 0.05), (0, 0.5, 1.0), color="black", parent=r)
    _rider(r, -0.1, 1.1, rider_color, helmet="blue")
    return r
