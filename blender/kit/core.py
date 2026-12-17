"""Primitives low-poly basees sur bmesh (echelle 'cuite' dans le maillage)."""
import math
import bpy
import bmesh
from .materials import mat, reset_cache

FLAT_TAG = "flat"


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    reset_cache()
    return bpy.context.scene


def link(obj):
    bpy.context.scene.collection.objects.link(obj)
    return obj


def group(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    """Empty servant de racine animable (rot en degres)."""
    o = bpy.data.objects.new(name, None)
    o.empty_display_size = 0.5
    link(o)
    if parent:
        o.parent = parent
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    return o


def mesh_obj(name, verts, faces, color="white", parent=None, loc=(0, 0, 0),
             rot=(0, 0, 0), roughness=0.85, shadow=True, material=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    o = bpy.data.objects.new(name, me)
    link(o)
    o.data.materials.append(material or mat(color, roughness))
    if parent:
        o.parent = parent
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    if not shadow:
        o.visible_shadow = False
    return o


def _bm_obj(name, bm, color, parent, loc, rot, bevel, roughness, material):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    link(o)
    o.data.materials.append(material or mat(color, roughness))
    if parent:
        o.parent = parent
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    if bevel > 0:
        m = o.modifiers.new("bevel", "BEVEL")
        m.width = bevel
        m.segments = 2
        m.limit_method = "ANGLE"
    return o


def box(name, size=(1, 1, 1), loc=(0, 0, 0), rot=(0, 0, 0), color="white",
        parent=None, bevel=0.0, roughness=0.85, material=None):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= size[0]
        v.co.y *= size[1]
        v.co.z *= size[2]
    return _bm_obj(name, bm, color, parent, loc, rot, bevel, roughness, material)


def cyl(name, r=0.5, h=1.0, loc=(0, 0, 0), rot=(0, 0, 0), color="white",
        parent=None, seg=12, r2=None, bevel=0.0, roughness=0.85, material=None):
    """Cylindre/cone tronque d'axe Z (centre sur loc)."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r,
                          radius2=r if r2 is None else r2, depth=h)
    return _bm_obj(name, bm, color, parent, loc, rot, bevel, roughness, material)


def cone(name, r=0.5, h=1.0, loc=(0, 0, 0), rot=(0, 0, 0), color="white",
         parent=None, seg=8, roughness=0.85):
    return cyl(name, r, h, loc, rot, color, parent, seg, r2=0.0, roughness=roughness)


def sphere(name, r=0.5, loc=(0, 0, 0), color="white", parent=None, sub=1,
           scale=(1, 1, 1), roughness=0.85):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    for v in bm.verts:
        v.co.x *= scale[0]
        v.co.y *= scale[1]
        v.co.z *= scale[2]
    return _bm_obj(name, bm, color, parent, loc, (0, 0, 0), 0.0, roughness, None)
