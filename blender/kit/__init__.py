"""Kit Blender 'code de la route' : scenes low-poly flat, vue conducteur.

Import usuel dans une scene :
    from kit import *
Unites : metres, Z vers le haut, la route principale est le long de +Y,
l'avant d'un vehicule/personnage est +Y (rotation 0). Voir README.md.
"""
from .materials import PALETTE, mat, hex_to_linear
from .core import (group, box, cyl, cone, sphere, mesh_obj, link, reset_scene,
                   FLAT_TAG)
from .anim import move, follow, interp, keyframe_prop, heading_of
from .road import (road, straight_road, curve_road, arc_points, crosswalk,
                   stop_line, yield_line, intersection, roundabout, sidewalk,
                   dashed, solid_line, ribbon)
from .vehicles import car, truck, bus, motorbike, bicycle
from .people import pedestrian
from .props import (tree, building, street_light, traffic_light,
                    traffic_light_sequence, SIGN_KINDS, sign, bollard, fence_row,
                    scatter_trees, building_row)
from .env import ground, sky, sun, weather, setup_environment
from .camera import driver_camera
