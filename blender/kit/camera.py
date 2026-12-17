"""Camera conducteur : rig au sol (animable avec move/follow) + camera a hauteur d'yeux
+ capot optionnel. Habitacle : yeux 1,25 m, regard +Y."""
import math
import bpy
from .core import group, box, link
from .anim import interp


def driver_camera(ctx=None, loc=(2.0, -40.0, 0.0), yaw=0.0, fov=70.0, fov_axis="HORIZONTAL",
                  height=1.25, pitch=-2.0, bob=0.0, hood="blue", shift_y=-0.1):
    """Cree le rig. fov_axis='HORIZONTAL' (70 deg ~ vision conducteur en cadre
    portrait) ou 'VERTICAL'. bob = amplitude (m) du tangage de route (ex 0.012).
    shift_y<0 baisse l'horizon (plus de route, moins de ciel). Retourne le rig
    (empty au sol, cap=yaw) : l'animer avec move()/follow()."""
    rig = group("cam_rig", loc, (0, 0, yaw))
    cd = bpy.data.cameras.new("driver_cam")
    cd.lens_unit = "FOV"
    cd.sensor_fit = fov_axis
    cd.angle = math.radians(fov)
    cd.clip_start, cd.clip_end = 0.15, 800.0
    cd.shift_y = shift_y
    cam = bpy.data.objects.new("driver_cam", cd)
    link(cam)
    cam.parent = rig
    cam.location = (0, 0, height)
    cam.rotation_euler = (math.radians(90 + pitch), 0, 0)
    bpy.context.scene.camera = cam
    if hood:  # capot flottant bas (sans ombre portee) : repere "derriere le capot"
        o = box("hood", (1.5, 1.3, 0.22), (0, 2.0, 0.26), (-3, 0, 0), color=hood, parent=rig,
                bevel=0.1)
        o.visible_shadow = False
    if bob and ctx:
        with interp("BEZIER"):
            n = int(ctx.frames / ctx.t(0.35)) + 2
            for i in range(n):
                f = 1 + i * ctx.t(0.35)
                s = 1 if i % 2 == 0 else -1
                cam.location = (0, 0, height + s * bob)
                cam.keyframe_insert("location", frame=f)
                cam.rotation_euler = (math.radians(90 + pitch + s * 0.25), 0, math.radians(s * 0.15))
                cam.keyframe_insert("rotation_euler", frame=f)
    return rig
