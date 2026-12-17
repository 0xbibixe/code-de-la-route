# Clips Blender "code de la route"

Kit Python (bpy, primitives uniquement, aucun asset externe) pour produire des clips
vue conducteur, style low-poly flat Duolingo, lisibles sur mobile. Independant de l'app :
sorties dans `public/clips/<id>.mp4` + `<id>.jpg` (poster).

## Commandes (Blender 5.3 headless, Windows)

```bash
B="C:/Program Files/Blender Foundation/Blender 5.3/blender.exe"
"$B" -b -P blender/render.py -- --scene rond-point-priorite --out public/clips/rond-point-priorite.mp4
"$B" -b -P blender/render.py -- --scene rond-point-priorite --preview      # 320x568, 12 fps, 4 samples -> blender/_out/
"$B" -b -P blender/render.py -- --scene rond-point-priorite --stills 4     # 4 PNG pleine def -> blender/_out/<id>/
python blender/render_all.py            # tout rendre, saute les clips a jour (hash scene+kit+render.py)
python blender/render_all.py --force    # ou id precis : python blender/render_all.py rond-point-priorite
```

Options de `render.py` : `--seconds S`, `--samples N`, `--crf MEDIUM|HIGH|...`, `--poster-frame S`.
Les scenes dont le nom commence par `_` (ex. `_kit-demo`, catalogue du kit) sont ignorees par `render_all.py`.
`render-hashes.json` memorise le hash des derniers rendus (a committer avec les clips).

## Ajouter une scene

Creer `blender/scenes/<id>.py` :

```python
from kit import *
DURATION = 6.0      # secondes (5-8)
POSTER = 0.4        # seconde du poster JPG

def build(ctx):     # ctx.t(sec) -> frame ; ctx.frames ; ctx.fps ; ctx.seconds
    rig = driver_camera(ctx, loc=(2, -40, 0), fov=56, bob=0.012, hood="blue")
    setup_environment(ctx, "day")            # day | dusk | night | rain | fog
    rb = roundabout(center=(0, 0), island_r=6, ring_w=5.5, branches=4, angle0=-90)
    sign("yield", (5, -14.5, 0), scale=1.9)
    other = car("voiture", "red")
    follow(other, arc_points(0, 0, rb["ring_r"], 128, 345, 60), 1, ctx.frames)
    follow(rig, [(2, -40), (2, -21.5)], 1, ctx.frames, ease="out", z=0)
```

Toujours exprimer les temps via `ctx.t(secondes)` (le mode preview change le fps).
Le kit (voir `kit/__init__.py`) : `road / straight_road / curve_road / intersection (croix, T) /
roundabout`, marquages (`dashed`, `solid_line`, `crosswalk`, `stop_line`, `yield_line`), `sidewalk`,
`car / truck / bus / motorbike / bicycle / pedestrian`, `tree / building / building_row /
scatter_trees / street_light / bollard / fence_row`, `traffic_light` (+ `traffic_light_sequence`
pour changer d'etat), `sign` (yield, stop, danger, forbidden, mandatory, priority),
`setup_environment` (ciel/soleil/nuages, pluie, brouillard, nuit), `driver_camera`,
animation `move(obj, [(frame, loc, rot_deg)])`, `follow(obj, polyline, f0, f1, ease=...)`.
Voir `scenes/_kit-demo.py` pour un exemple de chaque element
(`KIT_MODE=night|rain|fog` change l'ambiance).

## Conventions

- Unites : metres, Z haut. Route principale le long de +Y ; **avant d'un vehicule/pieton = +Y**
  (rot_z = 0) ; `follow` calcule le cap tout seul ; angles en degres.
- France : on roule a droite (voie du conducteur a x>0 quand il va vers +Y), giratoire sens anti-horaire.
- Palette (`kit/materials.py: PALETTE`) : vert #58cc02, bleu #1cb0f6, rouge #ff4b4b, or #ffc800, gris #e5e5e5 ;
  tout est plat (Principled, rugosite haute) ; `mat("#hex"|cle)` met en cache.
- Camera : rig au sol (animer le rig), yeux a 1,25 m, FOV horizontal 70 deg par defaut
  (cadre portrait => ~102 deg vertical, beaucoup de ciel ; 56-64 deg conseille pour les
  scenes d'approche), capot flottant optionnel, `bob` = tangage de route.
- Lisibilite mobile : panneaux grossis (`scale` 1,7-2,1), peu d'elements, grandes surfaces unies.
- Ne jamais animer de valeurs de shader (recompilation EEVEE a chaque frame) : animer la
  visibilite (`hide_render`) ou des transformations.
- Moteur : `BLENDER_EEVEE` (5.x, ex-EEVEE Next), sans raytracing, 24 samples, couleurs "Standard".
  Brouillard = passe Mist + compositing (le volume monde sort noir/gris en headless).
  Sortie MP4 H.264 (CRF MEDIUM, yuv420p, GOP 2 s), 540x960 24 fps.

## Mesures (Blender 5.3, EEVEE, machine de dev)

| Clip | Resolution | Rendu | Taille |
|---|---|---|---|
| rond-point-priorite (6 s, 144 images) | 540x960, 24 samples | ~65 s machine au repos (0,45 s/img) ; jusqu'a 10 min si d'autres rendus tournent | 0,5 Mo |
| meme scene, `--preview` | 320x568, 12 fps | ~30 s | 0,2 Mo |

La premiere image inclut la compilation des shaders (~3 s). Les temps varient fortement quand
plusieurs processus se partagent le GPU/CPU.
