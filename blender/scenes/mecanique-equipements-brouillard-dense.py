"""Brouillard tres dense (visibilite ~40 m), route de campagne, 50 km/h, feux de
croisement : on devine les feux arriere d'un vehicule a 40 m ; le feu arriere de
brouillard s'allume (picto HUD a t=2 s) ; la distance de 40 m est maintenue."""
from kit import *
from kit.extra_misc import *

DURATION = 7.0
POSTER = 5.0
V = 50 / 3.6     # 13,9 m/s
GAP0 = 40.0


def build(ctx):
    rig = driver_camera(ctx, loc=(1.6, 0, 0), fov=58, pitch=-7, shift_y=-0.05, bob=0.012,
                        hood="blue")
    setup_environment(ctx, "fog")
    fog_lights(38.0, "#d5dce0")   # tout est blanc a ~38-40 m
    pts = [(0, -20 + 6 * i) for i in range(60)]
    r = road("route", pts, 6.0, "dashed", False, False)
    for s in (-1, 1):
        solid_line("rive", pts, 0.15, offset=s * 2.7, parent=r)
    for y in range(8, 200, 8):
        for sx in (-1, 1):
            bollard((sx * 3.6, y, 0), "white")
    scatter_trees((-14, -4.5, -10, 260), 16, seed=61, kind="cone")
    scatter_trees((4.5, 14, -10, 260), 16, seed=62, kind="cone")
    lead = car("devant", "darkblue", (1.5, GAP0, 0), lights=True)
    stop_lights(lead, -2.17, ctx=ctx, windows=[(0, DURATION)], emit=7.0)
    path_move(lead, ctx, lambda t: 1.5, lambda t: GAP0 + V * t, -0.3, DURATION + 0.3)
    path_move(rig, ctx, lambda t: 1.5, lambda t: V * t, -0.3, DURATION + 0.3)
    # repere "40 m" colle a la voiture : bande doree jusqu'au vehicule precedent
    band = ground_band(0.9, 2.1, 3.0, GAP0 - 2.4, z=0.07, color="gold", emit=1.0, parent=rig)
    band_ticks(band, 0.9, 2.1, GAP0 - 5.4, step=GAP0 - 5.4, w=0.3)
    set_visible(band, ctx, [(4.0, DURATION)])

    hud = hud_root()
    hud_pill(hud, "Visibilité : 40 m", 0, 0.86, size=0.07, windows=[(0.2, 2.0)], ctx=ctx)
    hud_pill(hud, "Croisement + feu AR de brouillard", 0, 0.86, size=0.047, bg="#ffc800",
             color="#2b2f33", windows=[(2.0, 4.0)], ctx=ctx)
    hud_pill(hud, "Distance maintenue : 40 m", 0, 0.86, size=0.056, bg="#58cc02", color="#ffffff",
             windows=[(4.0, DURATION)], ctx=ctx)
    hud_pill(hud, "Croisement", -0.5, -0.5, size=0.055, bg="#58cc02", color="#ffffff",
             windows=[(0.0, DURATION)], ctx=ctx)
    hud_pill(hud, "Brouillard AR", 0.5, -0.5, size=0.055, bg="#ff9600", color="#ffffff",
             windows=[(2.0, DURATION)], ctx=ctx)
    hud_pill(hud, "50 km/h", 0, -0.7, size=0.09, bg="#2b2f33", color="#ffffff", width=0.5,
             windows=[(0.0, DURATION)], ctx=ctx)
