# Geothermal Reactor Master Plan

- **Initialized:** 2026-12-27
- **Region:** [Therma Mesa](https://github.com/Colorado-Startups/therma-mesa) (live hub [`thermamesa.co`](https://thermamesa.co))
- **Project Board:** [Project #70 ("Geothermal Reactor")](https://github.com/orgs/Colorado-Startups/projects/70) (14 mini-plan cards)
- **Architecture:** Unified Modular `GeoCore` scaling across 3 form factors: **Pod** (`10 kW to 5 MW` + district heat), **Stack** (`5 to 50 MW` dispatchable + `6 to 24 h` Earth-Battery), and **Plant** (`50 MW to 1+ GW` firm baseload & Colorado Compute Campuses)
- **Bench demonstrator goal:** Open parametric single-borehole closed-loop thermal simulation and 3D cutaway assembly benchmarked against public DOE/NLR (formerly NREL) datasets (`NatLabRockies/GEOPHIRES-X@aa77e51`)
- **Licensing:** CC0 1.0 (content/CAD/3D) and CC0 1.0 OR 0BSD (code)
- **Spend cap:** `$0` (free tiers and open-source tools only; Meshy deferred per Brand ToS 2.6)

## Execution sequence (tracked on Project Board #70)

1. **Done (`P0`):** Foundation, complete plan, `01_vision/`, CC0 1.0 licensing, Bastion CI, `check_repo_integrity.py`, `cloud-test.yml` (`python: "3.12"`), `pages.yml`, active Ruleset `#30667285`, and 7 visual `wiki/` pages.
2. **Next (`P1`):** `02_challenges/CH-01..CH-10` grand challenges catalog.
3. **Next (`P1`):** `03_hardware/mechanical_cad/` (`build123d` GeoCore + Pod, Stack, Plant).
4. **Next (`P1`):** `03_hardware/thermodynamics/` (`CoolProp 8.1.0` sCO2 Brayton / hybrid ORC starter).
5. **Next (`P1`):** `03_hardware/subsurface/` (`NatLabRockies/GEOPHIRES-X@aa77e51` & `OpenGeoSys` starter).
6. **Next (`P1`):** `viewer/` (vendored MIT Three.js `0.170.0` interactive 3D explorer on GitHub Pages) and `05_3d_vision/` (procedural Blender cutaway scenes + `provenance.json`).
7. **Next (`P2`):** Deep-dive specs for induced seismicity/DFOS (`CH-04`), zero-water dry cooling and thermal bus (`CH-05`/`CH-09`), and geopressured Earth-Battery (`CH-06`).
8. **Ideas (`P2`/`P3`):** Directed-energy drilling (`CH-01`), AI/quantum supercritical alloys and `500 C` electronics (`CH-02`), AI prospecting & THMC digital twin (`CH-07`/`CH-08`), and tribal sovereignty & open telemetry (`CH-10`).