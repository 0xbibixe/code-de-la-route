"""Materiaux flat (Principled BSDF, rugueux, sans speculaire) + palette DA."""
import bpy

# Palette Duolingo + complements pour la route (hex sRGB).
PALETTE = {
    "green": "#58cc02", "blue": "#1cb0f6", "red": "#ff4b4b", "gold": "#ffc800",
    "grey": "#e5e5e5", "white": "#ffffff", "black": "#2b2f33",
    "orange": "#ff9600", "purple": "#ce82ff", "pink": "#ff86d0",
    "darkgreen": "#46a302", "darkblue": "#1899d6", "darkred": "#ea2b2b",
    "asphalt": "#5b6168", "asphalt_dark": "#4a4f55", "sidewalk": "#cfc8bb",
    "curb": "#b3aca0", "glass": "#2f4858", "wall": "#f4ead8", "wall2": "#ffd7a8",
    "wall3": "#bfe6ff", "roof": "#e0674f", "skin": "#ffcf9f", "trunk": "#a0692f",
    "sky_top": "#7fd0ff", "sky_hor": "#e4f6ff", "lamp_off": "#555b61",
}

_cache = {}


def hex_to_linear(h):
    """'#rrggbb' (sRGB) -> (r, g, b) lineaire."""
    h = PALETTE.get(h, h).lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255.0
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return tuple(out)


def _set(node, name, value):
    if name in node.inputs:
        node.inputs[name].default_value = value


def mat(color="white", roughness=0.85, emit=0.0, unique=None):
    """Materiau flat mis en cache. `color` = cle de PALETTE ou '#hex'.
    emit>0 : emissif (feux, phares). `unique` force une copie dediee (animation)."""
    key = (color, roughness, emit, unique)
    if key in _cache and _cache[key].name in bpy.data.materials:
        return _cache[key]
    name = "m_%s%s" % (color, "" if unique is None else "_%s" % unique)
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n = m.node_tree.nodes["Principled BSDF"]
    r, g, b = hex_to_linear(color)
    n.inputs["Base Color"].default_value = (r, g, b, 1)
    _set(n, "Roughness", roughness)
    _set(n, "Specular IOR Level", 0.1)
    _set(n, "Specular", 0.1)
    if emit > 0:
        _set(n, "Emission Color", (r, g, b, 1))
        _set(n, "Emission Strength", emit)
    m.diffuse_color = (r, g, b, 1)
    _cache[key] = m
    return m


def reset_cache():
    _cache.clear()
