"""Distance de securite sur autoroute a 130 km/h avec un repere fixe (poteau de balise) :
chrono en surimpression 1,0 s (trop court), puis le conducteur leve le pied et retablit
2,0 s (R412-12). Simplification : le ralentissement est accentue (130 -> 65 km/h) pour
mesurer 2,0 s en 7 s ; legendes = surimpression applicative."""
from kit import *
from kit.extra_lotb import *

DURATION = 7.0
POSTER = 2.9

VL = kmh(130)
T1, T2 = 1.6, 4.4  # l'arriere de la voiture blanche passe le poteau 1 / 2 ; le capot 1 s / 2 s plus tard
VEND = VL * (2 * (T2 - T1) / (T2 + 2 - (T1 + 1)) - 1)
CAM_V = [(0, VL), (T1 + 1, VL), (T2 + 2, VEND), (7.0, VEND)]
cam_s = speed_profile(CAM_V)
FRONT = 2.7  # capot : avant du vehicule par rapport a l'oeil
P1 = 150.0   # y du poteau 1
cam_y = lambda t: P1 - FRONT + (cam_s(t) - cam_s(T1 + 1))
lead_rear = lambda t: P1 + VL * (t - T1)
lead_y = lambda t: lead_rear(t) + 2.17
P2 = P1 + VL * (T2 - T1)
X = 1.75


def build(ctx):
    rig = driver_camera(ctx, loc=(X, cam_y(0), 0), fov=60, pitch=-4, shift_y=-0.05, bob=0.01, hood="blue")
    setup_environment(ctx, "day")
    y0, y1 = cam_y(0) - 100, P2 + 520
    main = [(0, y0), (0, y1)]
    ribbon("chaussee", main, 7.0, color="asphalt")
    ribbon("chaussee_g", [(-8.7, y0), (-8.7, y1)], 7.0, color="asphalt")
    ribbon("accot_d", main, 2.6, color="asphalt_dark", offset=5.0)
    ribbon("terre_plein", [(-4.35, y0), (-4.35, y1)], 1.2, color="#9aa07c")
    dashed("axe", main, 3.0, 10.0, 0.15)
    solid_line("rive_g", main, 0.18, offset=-3.3)
    solid_line("rive_d", main, 0.18, offset=3.3)
    guardrail(y0, y1, -4.35)
    guardrail(y0, y1, 8.6)
    for y in range(int(y0 // 50) * 50, int(y1), 50):
        if abs(y - P1) > 20 and abs(y - P2) > 20:
            balise((4.5, y, 0), 1.5)
    scatter_trees((10, 60, y0, y1), 40, seed=2)
    scatter_trees((-60, -14, y0, y1), 40, seed=3)
    for y in (P1 + 260, P1 + 520):
        sign("mandatory", (6.5, y, 0), 0, 2.0)

    # reperes : poteaux + portiques de mesure au sol
    for P in (P1, P2):
        balise((4.5, P, 0), 2.4)
        ground_gate(P, 0.2, 3.3)
    drive(rig, ctx, lambda t: X, cam_y)
    rear_mirror(rig)

    lead = car("devant", "white", lights=False)
    drive(lead, ctx, lambda t: X, lead_y)
    # deuxieme voiture sur la voie de gauche, un peu plus loin
    g = car("gauche", "red")
    drive(g, ctx, lambda t: -1.75, lambda t: cam_y(0) + 90 + kmh(128) * t)
    oc = car("inverse", "blue", rot_z=180)
    drive(oc, ctx, lambda t: -8.7 + 1.9, lambda t: P1 + 500 - kmh(120) * t)

    chrono_hud(rig, ctx, T1, 1.0, T1 + 2.4, step=0.1, color_end="red")
    chrono_hud(rig, ctx, T2, 2.0, DURATION, step=0.1, color_end="green")
