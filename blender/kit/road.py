"""Routes, marquages, trottoirs, intersections, rond-point.
Tout est genere a partir de polylignes [(x, y)] (ribbons)."""
import math
from .core import mesh_obj, box, group, cyl
from .materials import mat

Z_ROAD, Z_MARK, Z_SIDE = 0.02, 0.045, 0.16


def arc_points(cx, cy, r, a0, a1, n=32):
    """Points d'un arc (angles en degres, sens trigo)."""
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)),
             cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n)))
            for i in range(n + 1)]


def _normals(pts):
    out = []
    for i, p in enumerate(pts):
        a = pts[max(0, i - 1)]
        b = pts[min(len(pts) - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy) or 1.0
        out.append((-dy / L, dx / L))
    return out


def _ribbon_geo(pts, width, z, offset=0.0, height=0.0, verts=None, faces=None):
    """Ajoute a (verts, faces) une bande de largeur `width` centree a `offset`
    du trace ; height>0 : bande surelevee avec flanc (bordure de trottoir)."""
    verts = [] if verts is None else verts
    faces = [] if faces is None else faces
    nrm = _normals(pts)
    base = len(verts)
    for p, n in zip(pts, nrm):
        for s in (-0.5, 0.5):
            o = offset + s * width
            verts.append((p[0] + n[0] * o, p[1] + n[1] * o, z + height))
    for i in range(len(pts) - 1):
        a = base + 2 * i
        faces.append((a, a + 1, a + 3, a + 2))
    if height > 0:
        base2 = len(verts)
        for p, n in zip(pts, nrm):
            for s in (-0.5, 0.5):
                o = offset + s * width
                verts.append((p[0] + n[0] * o, p[1] + n[1] * o, z))
        for i in range(len(pts) - 1):
            a = base2 + 2 * i
            top = base + 2 * i
            faces.append((top, a, a + 2, top + 2))          # flanc cote -
            faces.append((top + 3, a + 3, a + 1, top + 1))  # flanc cote +
    return verts, faces


def ribbon(name, pts, width, z=Z_ROAD, color="asphalt", offset=0.0, height=0.0,
           parent=None, shadow=False):
    v, f = _ribbon_geo(pts, width, z, offset, height)
    return mesh_obj(name, v, f, color, parent=parent, shadow=shadow or height > 0)


def _sub_polyline(pts, s0, s1):
    """Portion de polyligne entre abscisses curvilignes s0 et s1."""
    out, acc = [], 0.0
    for a, b in zip(pts, pts[1:]):
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        if acc + L < s0:
            acc += L
            continue
        if acc > s1:
            break
        u0 = max(0.0, (s0 - acc) / L) if L else 0
        u1 = min(1.0, (s1 - acc) / L) if L else 1
        pa = (a[0] + (b[0] - a[0]) * u0, a[1] + (b[1] - a[1]) * u0)
        pb = (a[0] + (b[0] - a[0]) * u1, a[1] + (b[1] - a[1]) * u1)
        if not out:
            out.append(pa)
        out.append(pb)
        acc += L
    return out


def _length(pts):
    return sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(pts, pts[1:]))


def dashed(name, pts, dash=3.0, gap=6.0, width=0.15, z=Z_MARK, color="white",
           offset=0.0, parent=None, phase=0.0):
    """Ligne discontinue (ex. axe : dash 3 / gap 10 ; rive : 3 / 3,5)."""
    total = _length(pts)
    verts, faces = [], []
    s = phase
    while s < total:
        sub = _sub_polyline(pts, s, min(total, s + dash))
        if len(sub) >= 2:
            _ribbon_geo(sub, width, z, offset, 0.0, verts, faces)
        s += dash + gap
    return mesh_obj(name, verts, faces, color, parent=parent, shadow=False)


def solid_line(name, pts, width=0.15, z=Z_MARK, color="white", offset=0.0, parent=None):
    return ribbon(name, pts, width, z, color, offset, parent=parent)


def sidewalk(name, pts, width=2.5, offset=0.0, height=0.14, parent=None, color="sidewalk"):
    """Trottoir surelevee ; offset = decalage lateral du centre de la bande."""
    return ribbon(name, pts, width, Z_ROAD, color, offset, height, parent, shadow=True)


def road(name, pts, width=8.0, center="dashed", edges=True, sidewalks=True,
         sidewalk_w=2.5, parent=None, color="asphalt"):
    """Route le long d'une polyligne. center : 'dashed' | 'solid' | 'double' | None."""
    root = group(name, parent=parent)
    ribbon(name + "_asphalt", pts, width, Z_ROAD, color, parent=root)
    if center == "dashed":
        dashed(name + "_axis", pts, 3.0, 10.0, 0.15, parent=root)
    elif center == "solid":
        solid_line(name + "_axis", pts, 0.15, parent=root)
    elif center == "double":
        for o in (-0.15, 0.15):
            solid_line(name + "_axis", pts, 0.12, offset=o, parent=root)
    if edges:
        for s in (-1, 1):
            dashed(name + "_edge", pts, 3.0, 3.5, 0.12, offset=s * (width / 2 - 0.3),
                   parent=root)
    if sidewalks:
        for s in (-1, 1):
            sidewalk(name + "_sw", pts, sidewalk_w, s * (width / 2 + sidewalk_w / 2),
                     parent=root)
    return root


def straight_road(p0, p1, **kw):
    n = max(2, int(_length([p0, p1]) // 4))
    pts = [(p0[0] + (p1[0] - p0[0]) * i / n, p0[1] + (p1[1] - p0[1]) * i / n)
           for i in range(n + 1)]
    return road(kw.pop("name", "road"), pts, **kw)


def curve_road(cx, cy, r, a0, a1, **kw):
    return road(kw.pop("name", "curve"), arc_points(cx, cy, r, a0, a1, 48), **kw)


def crosswalk(pos, angle=0.0, length=8.0, stripe_w=0.55, gap=0.55, depth=3.0, parent=None):
    """Passage pieton centre sur pos ; length = largeur de chaussee traversee,
    angle = cap de la route en degres (0 = route le long de +Y)."""
    root = group("crosswalk", (pos[0], pos[1], Z_MARK), (0, 0, angle), parent)
    n = int(length // (stripe_w + gap))
    x0 = -(n * (stripe_w + gap) - gap) / 2
    for i in range(n):
        box("stripe", (stripe_w, depth, 0.01), (x0 + stripe_w / 2 + i * (stripe_w + gap), 0, 0),
            color="white", parent=root)
    return root


def stop_line(pos, angle=0.0, length=4.0, parent=None):
    """Ligne STOP continue large (0,5 m) sur la voie de longueur `length`."""
    return box("stop_line", (length, 0.5, 0.01), (pos[0], pos[1], Z_MARK), (0, 0, angle),
               color="white", parent=parent)


def yield_line(pos, angle=0.0, length=4.0, parent=None):
    """Ligne de cedez-le-passage : triangles ('dents de requin') pointes vers l'usager.
    La pointe de chaque triangle regarde vers -Y local (vers le conducteur)."""
    n = int(length // 0.8)
    verts, faces = [], []
    x0 = -(n * 0.8) / 2
    for i in range(n):
        xa = x0 + i * 0.8
        b = len(verts)
        verts += [(xa + 0.05, 0.3, 0), (xa + 0.75, 0.3, 0), (xa + 0.4, -0.3, 0)]
        faces.append((b, b + 1, b + 2))
    return mesh_obj("yield_line", verts, [tuple(reversed(f)) for f in faces], "white",
                    parent=parent, loc=(pos[0], pos[1], Z_MARK), rot=(0, 0, angle),
                    shadow=False)


def intersection(center=(0, 0), width=8.0, arm=60.0, arms=(0, 90, 180, 270),
                 sidewalk_w=2.5, parent=None, crosswalks=True):
    """Carrefour. arms = angles des branches (degres, 0=+X, 90=+Y) :
    croix (0,90,180,270), T (ex. 0,90,180 -> branche 270 absente)."""
    cx, cy = center
    root = group("intersection", (0, 0, 0), parent=parent)
    half = width / 2
    box("junction", (width, width, 0.04), (cx, cy, Z_ROAD / 2), color="asphalt", parent=root)
    for a in arms:
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        p0 = (cx + ca * half, cy + sa * half)
        p1 = (cx + ca * arm, cy + sa * arm)
        pts = [(p0[0] + (p1[0] - p0[0]) * i / 10, p0[1] + (p1[1] - p0[1]) * i / 10)
               for i in range(11)]
        road("arm%d" % a, pts, width, "dashed", True, True, sidewalk_w, root)
        if crosswalks:
            crosswalk((cx + ca * (half + 2.2), cy + sa * (half + 2.2)), a - 90, width - 0.6,
                      parent=root)
    for k in range(4):  # cotes sans branche : trottoir continu (T)
        a = 90 * k
        if a not in [x % 360 for x in arms]:
            ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
            d = half + sidewalk_w / 2
            box("sw_cap", (sidewalk_w if a in (0, 180) else width + 2 * sidewalk_w,
                           sidewalk_w if a in (90, 270) else width + 2 * sidewalk_w, 0.14),
                (cx + ca * d, cy + sa * d, 0.07), color="sidewalk", parent=root)
    return root


def _annulus(name, cx, cy, r0, r1, z, color, seg=64, height=0.0, parent=None):
    verts, faces = [], []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for r in (r0, r1):
            verts.append((cx + r * math.cos(a), cy + r * math.sin(a), z + height))
    for i in range(seg):
        j = (i + 1) % seg
        faces.append((2 * i, 2 * i + 1, 2 * j + 1, 2 * j))
    return mesh_obj(name, verts, faces, color, parent=parent, shadow=height > 0)


def roundabout(center=(0, 0), island_r=7.0, ring_w=6.0, branches=4, angle0=-90.0,
               arm=70.0, branch_w=8.0, sidewalk_w=2.5, island_tree=True, parent=None):
    """Rond-point parametrable : rayon d'ilot, largeur d'anneau, nb de branches,
    angle de la 1re branche. Circulation sens anti-horaire (France). Retourne
    un dict utile aux scenes : ring_r (rayon de la file), outer_r, arms (angles)."""
    from .props import tree
    cx, cy = center
    root = group("roundabout", parent=parent)
    outer = island_r + ring_w
    ring_r = island_r + ring_w / 2
    _annulus("ring", cx, cy, island_r, outer, Z_ROAD, "asphalt", 96, parent=root)
    cyl("island_curb", island_r, 0.26, (cx, cy, 0.13), color="curb", seg=48, parent=root)
    cyl("island_top", island_r - 0.5, 0.3, (cx, cy, 0.14), color="green", seg=48, parent=root)
    if island_tree:
        tree((cx, cy, 0.3), scale=0.9, color="darkgreen", parent=root)
    angles = [angle0 + 360.0 * k / branches for k in range(branches)]
    half_gap = math.degrees(math.asin(min(0.99, (branch_w / 2 + sidewalk_w) / outer)))
    for a in angles:  # branche
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        p0 = (cx + ca * (outer - 0.6), cy + sa * (outer - 0.6))
        p1 = (cx + ca * arm, cy + sa * arm)
        pts = [(p0[0] + (p1[0] - p0[0]) * i / 14, p0[1] + (p1[1] - p0[1]) * i / 14)
               for i in range(15)]
        road("branch%d" % round(a), pts, branch_w, "solid", False, True, sidewalk_w, root)
        # cedez-le-passage a l'entree, sur la voie de droite de l'usager qui arrive
        px, py = -sa, ca  # normale gauche (cap vers l'exterieur)
        d = outer + 0.9
        lane = (cx + ca * d + px * branch_w / 4, cy + sa * d + py * branch_w / 4)
        yield_line(lane, a + 90, branch_w / 2 - 0.4, root)  # pointes vers l'exterieur->conducteur
    # trottoir circulaire entre les branches
    for k, a in enumerate(angles):
        nxt = angles[(k + 1) % len(angles)] + (360 if k == len(angles) - 1 else 0)
        pts = arc_points(cx, cy, outer + sidewalk_w / 2 + 0.05, a + half_gap, nxt - half_gap, 24)
        ribbon("ring_sw", pts, sidewalk_w, Z_ROAD, "sidewalk", 0, 0.14, root)
    return {"root": root, "ring_r": ring_r, "outer_r": outer, "island_r": island_r,
            "arms": angles, "center": center}
