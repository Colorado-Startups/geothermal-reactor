# Geothermal Reactor Architecture (`GeoCore`)

**One modular planetary-heat reactor core (`GeoCore`) scaling across 3 form factors: Pod (`10 kW to 5 MW`), Stack (`5 to 50 MW` dispatchable), and Plant (`50 MW to 1+ GW` firm baseload).**

This specification defines the community reference architecture for `Colorado-Startups/geothermal-reactor`, a joint effort of **Therma Mesa** ([`thermamesa.co`](https://thermamesa.co)) and **Colorado Compute**. Target numbers below are **horizon design goals** (Clock 3, 2031 to 2046) unless attributed to a published source in [`research_atlas.md`](research_atlas.md).

```mermaid
flowchart TB
  subgraph CORE["Unified Modular GeoCore (Shared Thermal-Pressure Interface)"]
    TAP["1. Pluggable Subsurface Heat Tap<br/>Clock 1/2: Sealed closed-loop or monitored EGS<br/>Clock 3: Directed-energy superhot rock (>374 C pure water)"]
    PCHE["2. Primary PCHE & Corrosion Shield<br/>Brine isolation · AI & quantum superalloys"]
    TURB["3. Compact sCO2 Brayton / Hybrid ORC Skid<br/>~10x smaller turbomachinery vs steam (Sandia/SwRI)"]
    COOL["4. Zero-Water Dry Cooling & Thermal Cascade<br/>0 potable water · 60 to 140 C gives-back district heat"]
    SAFE["5. Earth-Battery & AI/DFOS Safety Shield<br/>6 to 24 h storage · LBNL/Bedretto seismicity guard"]
    TAP --> PCHE --> TURB --> COOL
    SAFE <--> TAP
    SAFE <--> TURB
  end

  CORE --> POD["1. Pod (10 kW to 5 MW + heat)<br/>Homestead/remote microbore to zero-frac town & campus pod"]
  CORE --> STACK["2. Stack (5 to 50 MW dispatchable)<br/>Interlocking GeoCore skids + geopressured Earth-Battery"]
  CORE --> PLANT["3. Plant (50 MW to 1+ GW firm)<br/>Superhot-rock array for cities & Colorado Compute Campuses"]
```

## Five modular subsystems

Every form factor uses the same open mechanical, thermal, and pressure interface so community breakthroughs in drilling, alloys, turbines, cooling, or AI safety upgrade all three tiers together.

| Subsystem | Role | Clock 1/2 Baseline (2026) | Clock 3 Horizon Goal (2031 to 2046) | Challenges |
| --- | --- | --- | --- | --- |
| **1. Pluggable subsurface heat tap** | Extracts earth heat with minimal surface footprint | Sealed closed-loop thermosiphon (Eavor Geretsried) and monitored EGS (Fervo Cape Station, Mazama Newberry `331 C`) | Anywhere-on-Earth directed-energy superhot dry rock (`400 to 500 C` at 8 to 15 km; note saline brines shift critical point above `373.946 C / 22.064 MPa`) | `CH-01`, `CH-08` |
| **2. Primary PCHE & corrosion shield** | Separates subsurface fluid from power cycle and resists brine chemistry | Nickel/titanium plate or printed-circuit heat exchangers (`PCHE`) at moderate temperatures | AI and quantum-discovered refractory high-entropy alloys, self-healing cements, and `500 C` SiC/diamond downhole sensors | `CH-02` |
| **3. Compact power block** | Converts heat into 24/7 dispatchable electricity | Binary Organic Rankine Cycle (`ORC`) for `100 to 200 C`; steam turbines for high-T resources | Factory-modular recuperated `sCO2` Brayton skids (~`10x` higher turbine power density than steam, Sandia/SwRI) | `CH-03` |
| **4. Zero-water dry cooling & thermal bus** | Rejects waste heat without consuming municipal drinking water and returns useful warmth | Air-cooled condensers with seasonal ambient derate; Pagosa Springs `~140 F` municipal heating benchmark | Closed-loop dry cooling with `0` potable water plus standardized `60 to 140 C` gives-back district thermal bus | `CH-05`, `CH-09` |
| **5. Earth-Battery & AI/DFOS safety shield** | Firms solar/wind and protects communities from induced seismicity and aquifer risk | LBNL seismicity protocol, ETH Bedretto underground monitoring, Sage `3 MW` EarthStore TX pilot (`6 to 10 h`, `70-75%` RTE target) | Autonomous DFOS pump-back safety loop, LANL-inspired fracture caging, `6 to 24 h` geopressured storage (`>=70%` RTE goal) | `CH-04`, `CH-06`, `CH-07`, `CH-10` |

## Three modular form factors

All power, duration, and thermal ratings below are **community design goals**, not shipping products.

| Form Factor | Electric + Thermal Goal | Storage / Dispatch | Primary Use Case |
| --- | --- | --- | --- |
| **1. Pod** | `10 kW` to `5 MW` electric + `60 to 140 C` heat | Continuous baseload + optional small thermal buffer | Scales from Clock 3 off-grid homestead/remote microbore (`10 to 500 kW`) to Clock 1/2 zero-frac town, school, hospital, and greenhouse closed-loop pods (`1 to 5 MW`) |
| **2. Stack** | `5 MW` to `50 MW` electric | `6 to 24 h` geopressured Earth-Battery (`>=70%` RTE goal) | Interlocking modular `GeoCore` skids paired with subsurface pressure/thermal storage to firm variable renewable energy for rural co-ops, towns, and industrial loads |
| **3. Plant** | `50 MW` to `1+ GW` electric + district heat | 24/7 firm baseload with flexible ramping | Multi-well superhot-rock `GeoCore` arrays anchoring **Colorado Compute Campuses** (Rung 4 Planetary Computer) and gigawatt industrial, hydrogen, or municipal grids |

## Safety, water, and reliability architecture

Reliability and community protection are first-class engineering subsystems, not afterthoughts:

1. **Multi-string cemented aquifer barriers.** Every wellbore crossing freshwater aquifers uses nested steel casing cemented to surface to isolate working fluids and deep brines (Clean Air Task Force, 2025).
2. **Zero potable water consumption.** Dry closed-loop air cooling targets `0` gallons of municipal drinking water consumed, matching `Colorado-Compute/colorado-compute-campuses` `shared/public_telemetry_schema.json` (`potable_water_gallons_used` maximum `0`).
3. **Autonomous induced-seismicity traffic light.** Distributed fiber-optic sensing (`DFOS`) and surface seismometers enforce automated green/amber/red/stop injection limits grounded in LBNL protocols, ETH Zurich Bedretto experiments, and LANL fracture-caging research.
4. **Geological honesty for Therma Mesa.** Southwest Colorado leverages deep crustal heat and Florida Mesa hydrothermal aquifers (`SIMCOE LLC` EGS exploration) plus Pagosa Springs moderate-temperature geothermal heat (`~140 F`), **not** an active shallow volcano beneath Durango.
5. **Sovereign community boundaries.** Tribal lands and mineral estates belonging to the sovereign **Southern Ute Indian Tribe** (Ignacio) and **Ute Mountain Ute Tribe** are governed exclusively by those tribal nations. This open-source specification claims no partnership, endorsement, or land/mineral rights.

## Official Brand Prism palette (for 3D viewer and visuals)

Verified from `Colorado-Startups/brand` (`tokens/brand_tokens.yaml`, `v6.1.0`, Decisions 152 and 153). Pure black (`#000`, `#000000`, `rgb(0,0,0)`, `black`, `#131A33`) is forbidden.

| Token | Hex | Usage |
| --- | --- | --- |
| Navy floor | `#001970` | Primary text, darkest ink, headers, active buttons |
| Meadow glow | `#75E07C` | Fill only (pairs with `#001970` at 9.26:1 contrast) |
| Meadow ink | `#03791F` | WCAG AA green text on `#FFFFFF` / `#E8F9E7` |
| Meadow mist | `#E8F9E7` | Soft surface tint |
| Alpenglow ink | `#9A4901` | WCAG AA thermal accent text (6.31:1 on `#FFFFFF`) |
| Alpenglow glow | `#FF9B5A` | 3D thermal/magma cutaway highlights and flow pulses |
| Aspen gold ink | `#786101` | WCAG AA gold label text (5.98:1 on `#FFFFFF`) |
| Aspen gold glow | `#FFD100` | Secondary 3D accent / turbine highlights |
| Sunlit canvas | `#FFFFFF` / `#F2F4F8` | Page (`light`) and surface (`surface`) background |

## AI and quantum-computing horizon multiplier

Achieving an open-source geothermal reactor anyone on Earth can build does not stop at 2026 drilling and materials limits. Over the 5 to 20 year Clock 3 horizon, two compounding tools unlock step-changes:

- **AI:** Blind-resource geophysical data fusion (demonstrated by Zanskar's Dec 2025 "Big Blind" discovery in Nevada), real-time DFOS seismicity control, autonomous directional drilling optimization, and coupled THMC digital twins.
- **Quantum + AI materials discovery:** Screening ductile, high-strength, corrosion-resistant refractory high-entropy alloys (`npj Computational Materials`, 2026) and ultra-high-temperature cements/semiconductors suited for `>374 to 500 C` geothermal fluids.
