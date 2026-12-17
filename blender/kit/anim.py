"""Animation par keyframes. Les frames sont des numeros de frame ; dans une scene
utiliser ctx.t(secondes) pour rester independant du fps (preview 12 fps)."""
import math
from contextlib import contextmanager
import bpy


@contextmanager
def interp(kind="LINEAR"):
    """Interpolation des nouvelles cles : LINEAR, CONSTANT, BEZIER."""
    ed = bpy.context.preferences.edit
    old = ed.keyframe_new_interpolation_type
    ed.keyframe_new_interpolation_type = kind
    try:
        yield
    finally:
        ed.keyframe_new_interpolation_type = old


def move(obj, keys, kind="LINEAR"):
    """keys = [(frame, (x,y,z), (rx,ry,rz) en degres | None)]. rot optionnelle."""
    with interp(kind):
        for k in keys:
            frame, loc = k[0], k[1]
            rot = k[2] if len(k) > 2 else None
            obj.location = loc
            obj.keyframe_insert("location", frame=frame)
            if rot is not None:
                obj.rotation_euler = [math.radians(a) for a in rot]
                obj.keyframe_insert("rotation_euler", frame=frame)
    return obj


def keyframe_prop(target, path, keys, kind="LINEAR", index=-1):
    """keys = [(frame, valeur)] sur target.<path> (ex: socket d'un node)."""
    with interp(kind):
        for frame, value in keys:
            if index >= 0:
                getattr(target, path)[index] = value
            else:
                setattr(target, path, value)
            target.keyframe_insert(path, index=index, frame=frame)


def heading_of(dx, dy):
    """Yaw (deg) pour qu'un objet dont l'avant est +Y regarde (dx, dy)."""
    return math.degrees(math.atan2(-dx, dy))


def _resample(pts, n):
    d = [0.0]
    for a, b in zip(pts, pts[1:]):
        d.append(d[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    total = d[-1] or 1.0
    out = []
    j = 0
    for i in range(n + 1):
        s = total * i / n
        while j < len(d) - 2 and d[j + 1] < s:
            j += 1
        seg = (d[j + 1] - d[j]) or 1.0
        u = (s - d[j]) / seg
        a, b = pts[j], pts[j + 1]
        out.append((a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u,
                    a[2] if len(a) > 2 else 0.0))
    return out


def follow(obj, pts, f0, f1, ease=None, step=2, z=None, yaw_offset=0.0):
    """Fait suivre a obj la polyligne pts [(x,y)] de f0 a f1, cap automatique.
    ease: None (vitesse constante), 'out' (ralentit), 'in' (accelere), 'inout'."""
    n = max(2, int((f1 - f0) / step))
    fine = _resample(pts, 400)
    prev = None
    keys = []
    for i in range(n + 1):
        u = i / n
        if ease == "out":
            u = 1 - (1 - u) ** 2
        elif ease == "in":
            u = u * u
        elif ease == "inout":
            u = u * u * (3 - 2 * u)
        idx = min(400, int(round(u * 400)))
        p = fine[idx]
        q = fine[min(400, idx + 1)] if idx < 400 else fine[idx]
        r = fine[idx - 1] if idx >= 400 else p
        dx, dy = (q[0] - p[0], q[1] - p[1]) if idx < 400 else (p[0] - r[0], p[1] - r[1])
        yaw = heading_of(dx, dy) + yaw_offset
        if prev is not None:  # deroule l'angle pour eviter les sauts +-180
            while yaw - prev > 180:
                yaw -= 360
            while yaw - prev < -180:
                yaw += 360
        prev = yaw
        zz = obj.location.z if z is None else z
        keys.append((f0 + (f1 - f0) * i / n, (p[0], p[1], zz), (0, 0, yaw)))
    return move(obj, keys)
