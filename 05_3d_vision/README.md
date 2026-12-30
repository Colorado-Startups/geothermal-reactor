# 3D Vision Pipeline & Provenance

This folder tracks procedural cutaway scenes, ray-traced Blender scripts, and provenance metadata for the **Geothermal Reactor** (`GeoCore`) **Pod**, **Stack**, and **Plant** form factors.

## Approved open-source community tools (`$0` spend)

| Tool | Purpose | License Compatibility |
| --- | --- | --- |
| **Blender** (`blender/generate_geocore_scenes.py`) | Procedural subsurface cutaway scenes, dry-fin banks, GLB exports | CC0 1.0 OR 0BSD outputs |
| **`build123d` / FreeCAD** (`03_hardware/mechanical_cad/`) | Parametric Git-diffable mechanical CAD (`STEP`/`STL`) | CC0 1.0 OR 0BSD outputs |
| **Three.js `0.170.0` (MIT)** (`viewer/`) | Zero-CDN interactive browser 3D explorer on GitHub Pages | Vendored with `LICENSES/MIT-threejs.txt` |

## Note on Meshy Pro (deferred)

Colorado Startups maintains a Meshy Pro subscription strictly for brand artwork. Per Meshy ToS 2.6 ("Brand art only") and pending training opt-out confirmation, this repository uses **100% open procedural tooling (`Blender`, `build123d`, `Three.js`)** for v1 (`$0` extra spend). Any future Meshy exploration waits for explicit ToS scope confirmation.

## Palette & provenance rule

- Official Brand Prism palette only (`#001970` navy floor, `#F6F7FB` ground, `#75E07C` meadow glow fill/3D only, `#03791F` meadow ink, `#E8F9E7` meadow mist, `#9A4901` alpenglow ink, `#FF9B5A` alpenglow glow, `#786101` aspen-gold ink, `#FFD100` aspen-gold glow). Pure-black and below-navy-floor hex values are blocked by CI.
- Every new 3D, CAD, or simulation starter asset must be logged in `05_3d_vision/provenance.json` with `asset`, `tool`, `license`, `ai_generated`, and `source_notes`. `04_tools/check_repo_integrity.py` validates this schema on every pull request.
