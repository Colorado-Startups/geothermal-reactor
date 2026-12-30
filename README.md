# Geothermal Reactor

**Therma Mesa's open-source community project designing a universal planetary-heat power and earth-battery reactor across Pod, Stack, and Plant form factors.**

Geothermal Reactor invites geologists, drilling engineers, thermodynamicists, CAD builders, 3D artists, AI/quantum materials researchers, and curious peers to design a modular `GeoCore` that taps deep dry rock and supercritical earth heat anywhere on Earth: 24/7 firm clean power, zero municipal drinking water waste, and dispatchable earth-battery storage.

Home region: **[Therma Mesa](https://github.com/Colorado-Startups/therma-mesa)** ([`thermamesa.co`](https://thermamesa.co)).

```mermaid
flowchart TB
  CORE["Unified Modular GeoCore (Shared Open Spec)<br/>Pluggable Heat Tap | PCHE & Quantum Alloys | sCO2/ORC Skid | Zero-Water Dry Cooling | Earth-Battery & DFOS Shield"]
  CORE --> POD["1. Pod (10 kW to 5 MW + heat)<br/>Homestead/remote microbore to zero-frac town & campus pod"]
  CORE --> STACK["2. Stack (5 to 50 MW dispatchable)<br/>Interlocking GeoCore skids + 6 to 24 h Earth-Battery"]
  CORE --> PLANT["3. Plant (50 MW to 1+ GW firm)<br/>Superhot-rock array for cities & Colorado Compute Campuses"]
```

## Live surfaces

| Surface | Link | What lives there |
| --- | --- | --- |
| **Interactive 3D Explorer** | [GitHub Pages Viewer](https://colorado-startups.github.io/geothermal-reactor/) | Zero-CDN vendored Three.js `0.170.0` cutaway explorer (`viewer/`) across **Pod**, **Stack**, and **Plant** |
| **Engineering Challenges** | [`02_challenges/`](02_challenges/README.md) | 10 open grand challenge specs (`CH-01` to `CH-10`) |
| **Hardware & Sim Starters** | [`03_hardware/`](03_hardware/mechanical_cad/README.md) | `build123d` CAD (`mechanical_cad/`), `sCO2`/ORC dry-cooling (`thermodynamics/`), and closed-loop borehole starter (`subsurface/`) |
| **3D Vision & Provenance** | [`05_3d_vision/`](05_3d_vision/README.md) | Procedural Blender cutaway generator (`blender/`) and validated `provenance.json` |
| **Project Board** | [Project #70 ("Geothermal Reactor")](https://github.com/orgs/Colorado-Startups/projects/70) | 14 session-sized mini-plan cards (`Ideas`, `Next`, `Doing`, `Done` + `P0` to `P3`) |
| **GitHub Discussions** | [Discussions (#1 to #4)](https://github.com/Colorado-Startups/geothermal-reactor/discussions) | Announcements, architecture ideas, research Q&A, and CAD/3D showcases |
| **GitHub Issues** | [Issues (#5 to #8, #11)](https://github.com/Colorado-Startups/geothermal-reactor/issues) | Off-board bounded bugs, fact verifications, and tooling fixes |
| **Wiki** | [Wiki](https://github.com/Colorado-Startups/geothermal-reactor/wiki) | Mirrored live from [`wiki/`](wiki/Home.md) via `.github/workflows/wiki.yml` |
| **Master Plan & Tasks** | [`00_project_system/tasks.md`](00_project_system/tasks.md) | Canonical ledger linking Board #70, Discussions, and Issues |
| **Parent Region** | [Colorado-Startups/therma-mesa](https://github.com/Colorado-Startups/therma-mesa) | Durango, Bayfield, Ignacio, Florida Mesa, and Pagosa Springs |

## Three clocks (honesty first)

We keep what runs today strictly separate from what is piloting now and what lives on the 5 to 20 year horizon. See [`01_vision/three_clock_roadmap.md`](01_vision/three_clock_roadmap.md) and [`01_vision/research_atlas.md`](01_vision/research_atlas.md).

| Clock | Status | Verified Examples (`Read 2026-12-27`) |
| --- | --- | --- |
| **Clock 1: Operating today (2026)** | Running or open now | Pagosa Springs Geothermal Heating District (`~140 F`, DOE OSTI), Utah FORGE, ETH Zurich BedrettoLab, LBNL seismicity protocol, `NatLabRockies/GEOPHIRES-X` (NLR, formerly NREL), `OpenGeoSys`, `CoolProp`, `build123d`, Blender, Three.js |
| **Clock 2: Piloting or standing up (2026 to 2028)** | Early field hardware & pilots | Fervo Cape Station First Power (Sept 2026), Eavor Geretsried closed-loop grid debut (Dec 2025 / Jan 2026), Mazama Newberry `331 C` connected wells (Oct 2025), Zanskar "Big Blind" AI discovery (Dec 2025), Sage EarthStore `3 MW` TX pilot, Quaise `118 m` granite MMW bore (July 2025), TerraWave `1 m` laser bore (Dec 2026), Florida Mesa EGS (`SIMCOE LLC`) |
| **Clock 3: Horizon vision (2031 to 2046)** | Open physics & engineering goals | Directed-energy drilling to `8 to 15 km` superhot rock (`>374 C` pure water, higher in saline brines), compact dry-cooled `sCO2` Brayton skids, quantum/AI-discovered corrosion-resistant alloys, `500 C` electronics, **Pod / Stack / Plant** open blueprints |

## Non-negotiable honesty and sovereignty guardrails

- **Geological honesty.** Southwest Colorado relies on deep crustal heat, Florida Mesa hydrothermal aquifers (`SIMCOE LLC` exploration), and Pagosa Springs moderate-temperature geothermal heat (`~140 F`), **not** an active shallow volcano beneath Durango.
- **Tribal sovereignty.** We respectfully acknowledge the sovereign **Southern Ute Indian Tribe** (Ignacio) and **Ute Mountain Ute Tribe**. Tribal lands and mineral estates are governed exclusively by sovereign tribal nations; this project claims zero partnership, endorsement, or resource rights.
- **Zero drinking-water waste.** Dry closed-loop cooling targets `0` gallons of municipal drinking water consumed, aligned with `Colorado-Compute/colorado-compute-campuses`.
- **Colorado GETCO status.** Colorado Energy Office's GETCO cycle (`2026-11-01` to `2026-12-31`) is tracked for Q1 2027 re-verification in [Issue #7](https://github.com/Colorado-Startups/geothermal-reactor/issues/7); never assume closed GEGP grant rounds.

## How to join in

| Your craft | Start here |
| --- | --- |
| **Geologists, reservoir & safety engineers** | [`01_vision/research_atlas.md`](01_vision/research_atlas.md) and Board #70 (`CH-04`, `CH-07`, `CH-08`) |
| **Thermal, turbine & materials engineers** | [`01_vision/architecture.md`](01_vision/architecture.md) and Board #70 (`CH-02`, `CH-03`, `CH-05`, `CH-06`, `CH-09`) |
| **CAD & 3D builders (`$0` open tools)** | Board #70 `build123d` CAD Pack, Blender Cutaway Scenes, and Three.js Explorer cards |
| **AI & quantum computing researchers** | [`01_vision/research_atlas.md`](01_vision/research_atlas.md) (`CH-02`, `CH-07`) and Discussion #2 |
| **Sci-fi & systems thinkers** | [`01_vision/scifi_inspirations.md`](01_vision/scifi_inspirations.md) and [Discussion #4](https://github.com/Colorado-Startups/geothermal-reactor/discussions/4) |

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) before your first pull request.

## Licensing

Everything owned by Colorado Startups in this repository is dedicated to the public domain under **CC0 1.0** (`LICENSE`), and code is dual-licensed **CC0 1.0 OR 0BSD**. Third-party exceptions (`voice_lint.py` under Apache-2.0, `CODE_OF_CONDUCT.md` under CC BY-SA 4.0, and `LICENSES/MIT-threejs.txt` staged for vendored Three.js `0.170.0`) are listed in [LICENSING.md](LICENSING.md).

---

a Colorado Startups project
A joint effort with Colorado Compute