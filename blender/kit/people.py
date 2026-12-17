"""Pieton low-poly (~1,75 m). Avant = +Y."""
import math
from .core import group, box, sphere


def pedestrian(name="pieton", color="purple", loc=(0, 0, 0), rot_z=0.0, scale=1.0,
               walk=None):
    """walk=(f0, f1, period_frames) : balancement des jambes entre f0 et f1."""
    r = group(name, loc, (0, 0, rot_z))
    r.scale = (scale,) * 3
    legs = []
    for s in (-1, 1):
        leg = group("leg", (s * 0.11, 0, 0.85), parent=r)
        box("legmesh", (0.16, 0.18, 0.85), (0, 0, -0.425), color="darkblue", parent=leg, bevel=0.03)
        legs.append(leg)
    box("torso", (0.46, 0.26, 0.62), (0, 0, 1.17), color=color, parent=r, bevel=0.07)
    for s in (-1, 1):
        box("arm", (0.11, 0.14, 0.55), (s * 0.3, 0, 1.15), color=color, parent=r, bevel=0.03)
    sphere("head", 0.15, (0, 0, 1.64), "skin", r, sub=1)
    sphere("hair", 0.16, (0, -0.03, 1.69), "black", r, sub=1, scale=(1, 1, 0.8))
    if walk:
        f0, f1, per = walk
        for i, leg in enumerate(legs):
            sgn = 1 if i == 0 else -1
            keys, f, k = [], f0, 0
            while f <= f1 + per:
                keys.append((f, math.radians(sgn * (28 if k % 2 == 0 else -28))))
                f += per / 2
                k += 1
            for fr, v in keys:
                leg.rotation_euler[0] = v
                leg.keyframe_insert("rotation_euler", index=0, frame=fr)
    return r
