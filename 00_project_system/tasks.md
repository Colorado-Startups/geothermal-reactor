# Tasks

*Canonical work ledger for Geothermal Reactor. Features and improvements live as mini-plan cards on [Project Board #70 ("Geothermal Reactor")](https://github.com/orgs/Colorado-Startups/projects/70) (`Ideas`, `Next`, `Doing`, `Done` + `P0..P3`). Bounded bugs, fact verifications, and quick fixes live in [GitHub Issues](https://github.com/Colorado-Startups/geothermal-reactor/issues) (off-board). Lifecycle: [`task_protocol.md`](task_protocol.md).*

```mermaid
flowchart LR
  BOARD["Project Board #70<br/>14 mini-plan cards"] --> PR["Branch + Signed Commit<br/>CI + Pinned-SHA Review"]
  ISSUES["GitHub Issues (Off-Board)<br/>#5-#8, #11 bounded quick fixes"] --> PR
  PR --> DONE["Merged to main<br/>Wiki + Pages"]
```

## Active queue ([Project Board #70](https://github.com/orgs/Colorado-Startups/projects/70))

- **1 Done (`P0`):** Foundation bootstrap (`a867e77`), Complete Plan, Vision, CC0 1.0 Licensing, Bastion CI & Ruleset (`PR #12`, closes `#10`)
- **6 Next (`P1`):**
  - Author 10 Grand Engineering Challenges (`02_challenges/CH-01..CH-10`)
  - 3-Form-Factor Parametric CAD Pack (`build123d` `GeoCore` + Pod, Stack, Plant)
  - Supercritical CO2 Brayton & Hybrid ORC Simulator Starter (`CoolProp` + stdlib dry-run)
  - Subsurface Reservoir & Earth-Battery Starter (`GEOPHIRES-X@aa77e51` & `OpenGeoSys`)
  - Interactive 3D Browser Explorer (vendored MIT Three.js `0.170.0`, Pod/Stack/Plant, Brand Prism)
  - Blender Procedural 3D Cutaway Scenes & Asset Provenance Pipeline (`05_3d_vision/`)
- **3 Next (`P2`):** Induced Seismicity & DFOS Safety Shield (`CH-04`), Zero-Water Dry Cooling & Thermal Bus (`CH-05` & `CH-09`), Geopressured Earth-Battery Storage (`CH-06`)
- **4 Ideas (`P2`/`P3`):** Directed-Energy Drilling Benchmark (`CH-01`), AI & Quantum Supercritical Alloys (`CH-02`), AI Blind-Resource Prospecting & THMC Twin (`CH-07` & `CH-08`), Tribal Sovereignty & Public Telemetry (`CH-10`)

## Open bounded issues (off-board)

| Issue | Scope | Labels |
| --- | --- | --- |
| [#5](https://github.com/Colorado-Startups/geothermal-reactor/issues/5) | Cloud CI smoke test for `build123d` STEP/STL export (Python `3.12`) | `tooling`, `good first issue`, `P2` |
| [#6](https://github.com/Colorado-Startups/geothermal-reactor/issues/6) | Cloud CI smoke test for `CoolProp` & `GEOPHIRES-X@aa77e51` simulation starters | `tooling`, `good first issue`, `P2` |
| [#7](https://github.com/Colorado-Startups/geothermal-reactor/issues/7) | Re-verify Colorado GETCO status after `2026-12-31` deadline and Q1 2027 milestones | `fact-correction`, `good first issue`, `P2` |
| [#8](https://github.com/Colorado-Startups/geothermal-reactor/issues/8) | Automated WCAG 2.2 AA contrast & zero-console-error check in `pages.yml` once `viewer/` lands | `accessibility`, `tooling`, `P2` |
| [#11](https://github.com/Colorado-Startups/geothermal-reactor/issues/11) | Enable GitHub Pages (`Actions` source) once `viewer/` PR merges | `tooling` |

## Seeded GitHub Discussions

- [#1 Announcements](https://github.com/Colorado-Startups/geothermal-reactor/discussions/1): Welcome to Geothermal Reactor (Therma Mesa)
- [#2 Ideas](https://github.com/Colorado-Startups/geothermal-reactor/discussions/2): 5/10/20-year breakthroughs and scaling tiers for Geothermal Reactor
- [#3 Q&A](https://github.com/Colorado-Startups/geothermal-reactor/discussions/3): Physics constraints, guardrails, and getting started with Geothermal Reactor
- [#4 Show and tell](https://github.com/Colorado-Startups/geothermal-reactor/discussions/4): 3D renders, CAD, simulations, and bench prototypes for Geothermal Reactor

## Done ledger

| Date | Milestone | Outcome |
| --- | --- | --- |
| `2026-12-27` | Bootstrap & Ruleset (`a867e77`) | Public `Colorado-Startups/geothermal-reactor` initialized; Bastion CI + Ruleset `#30667285` (`ci / ci-ok`, `voice-check`, `secret scan`, `DCO`), Board `#70`, and Discussions `#1..#4` created |
| `2026-12-27` | Plan, Vision, Gates & Wiki (`PR #12`) | Upgraded to `GeoCore` + Pod/Stack/Plant plan, full `01_vision/` dossier, `check_repo_integrity.py` (closed `#10`), `cloud-test.yml` (`python: "3.12"`), `pages.yml`, templates, 7 visual `wiki/` pages mirrored live (`wiki.yml` run `52205908641`, closed `#9`), 14 Board `#70` cards, and open Issues `#5..#8, #11` |
| `2026-12-30` | Launch specs, hardware, 3D vision & viewer (`feat/launch-blockers-viewer-and-specs`) | Added `02_challenges/CH-01..CH-10`, `03_hardware/` (`mechanical_cad/`, `thermodynamics/`, `subsurface/`), `05_3d_vision/` (Blender cutaway script + `provenance.json`), zero-CDN Three.js `0.170.0` `viewer/`, hardened `pages.yml` (`test -s viewer/index.html`), updated `ci.yml`, `LICENSING.md`, and `README.md` (draft PR closing `#11`) |
