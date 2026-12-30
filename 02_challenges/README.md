# Engineering Challenges (`CH-01` to `CH-10`)

Ten open physics, geology, materials, thermal, and governance walls separating today's pilot geothermal hardware from our 5, 10, and 20 year **Geothermal Reactor** (`GeoCore`) vision. Each file defines the problem, verified 2026 baseline, horizon goal, and how anyone can contribute.

```mermaid
flowchart LR
  CH07["CH-07<br/>AI Prospecting & THMC"] --> CH01["CH-01<br/>Directed-Energy Drilling"]
  CH01 --> CH02["CH-02<br/>Supercritical Alloys & 500 C"]
  CH08["CH-08<br/>Closed-Loop Heat Transfer"] --> CH03["CH-03<br/>Dry-Cooled sCO2 & ORC"]
  CH02 --> CH03
  CH04["CH-04<br/>Seismicity & DFOS Shield"] --> CH06["CH-06<br/>Earth-Battery Storage"]
  CH05["CH-05<br/>Zero-Water & Aquifers"] --> CH03
  CH05 --> CH09["CH-09<br/>District Thermal Bus"]
  CH03 --> CH09
  CH10["CH-10<br/>Tribal Sovereignty & Telemetry"] --> CH04
  CH10 --> CH05
```

| ID | Challenge | Clock | Board Priority |
| --- | --- | --- | --- |
| [`CH-01`](CH-01_directed_energy_drilling.md) | Directed-energy ultra-deep drilling (MMW, laser, hybrid) | Clock 2 to 3 | `P2` (`Ideas`) |
| [`CH-02`](CH-02_supercritical_alloys_and_electronics.md) | Supercritical alloys, cements & `500 C` downhole electronics | Clock 3 | `P2` (`Ideas`) |
| [`CH-03`](CH-03_dry_cooled_sco2_and_orc.md) | Compact dry-cooled `sCO2` Brayton & hybrid ORC skids | Clock 1 to 3 | `P1` (`Next`) |
| [`CH-04`](CH-04_induced_seismicity_and_dfos_shield.md) | Induced seismicity & autonomous DFOS safety shield | Clock 1 to 2 | `P2` (`Next`) |
| [`CH-05`](CH-05_zero_water_cooling_and_aquifer_isolation.md) | Zero-water dry cooling & multi-string aquifer isolation | Clock 1 to 2 | `P2` (`Next`) |
| [`CH-06`](CH-06_earth_battery_dispatchable_storage.md) | Geopressured Earth-Battery `6 to 24 h` dispatchable storage | Clock 2 to 3 | `P2` (`Next`) |
| [`CH-07`](CH-07_ai_prospecting_and_thmc_twin.md) | AI blind-resource prospecting & coupled THMC digital twin | Clock 2 to 3 | `P3` (`Ideas`) |
| [`CH-08`](CH-08_closed_loop_heat_transfer.md) | Closed-loop conductive heat-transfer intensification | Clock 1 to 3 | `P3` (`Ideas`) |
| [`CH-09`](CH-09_district_thermal_bus.md) | Standardized `60 to 140 C` gives-back district thermal bus | Clock 1 to 2 | `P2` (`Next`) |
| [`CH-10`](CH-10_tribal_sovereignty_and_telemetry.md) | Tribal sovereignty, permitting & public telemetry schema | Clock 1 to 3 | `P2` (`Ideas`) |

Notes on honesty and boundaries:

- Southwest Colorado relies on deep crustal heat, Florida Mesa hydrothermal aquifers (`SIMCOE LLC` exploration), and Pagosa Springs moderate-temperature geothermal heat (`~140 F`), **not** an active shallow volcano beneath Durango.
- Sovereign tribal lands and mineral estates belonging to the **Southern Ute Indian Tribe** (Ignacio) and **Ute Mountain Ute Tribe** are governed solely by those tribal nations; this open project claims zero partnership, endorsement, or resource rights.
- Pure water's critical point is `373.946 C / 22.064 MPa` (`>374 C` shorthand); saline geothermal brines shift it higher.
- Systems analysis and subsurface benchmarks reference **NLR (formerly NREL)** (`NatLabRockies/GEOPHIRES-X@aa77e51`) alongside `OpenGeoSys` and `CoolProp`.
