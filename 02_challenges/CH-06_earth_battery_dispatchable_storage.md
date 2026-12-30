# CH-06: Geopressured Earth-Battery `6 to 24 h` Dispatchable Storage

## Problem Statement
Wind and solar dominate low-cost daytime and seasonal generation in Colorado, yet grids and AI compute campuses need multi-hour firming (`6 to 24 h`) without relying on scarce lithium-ion minerals or massive above-ground water reservoirs.

## Current State
Clock 2 to 3 pilot frontier (2026). Sage Geosystems signed a land-use agreement with San Miguel Electric Cooperative (Texas) for a `3 MW` EarthStore geopressured geothermal energy-storage (`GGS`) facility targeting `6 to 10 h` duration, `70 to 75%` round-trip efficiency (`RTE`), and `<2%` working-fluid loss (read `2026-12-27`). In parallel, flexible geothermal generation studies by **NLR (formerly NREL)** and Fervo Energy investigate cycling subsurface flow rates to shift power output into evening peaks.

## Target Goal
Clock 3 horizon goal: modular `Stack` (`5 to 50 MW`) and `Plant` (`50 MW to 1+ GW`) geopressured Earth-Battery designs delivering `6 to 24 h` of dispatchable energy storage at `>=70%` round-trip efficiency goal with `0` potable water consumed during steady-state cycling.

## How to Contribute
- Extend `03_hardware/subsurface/closed_loop_borehole_sim.py` to model cyclic injection/rebound pressure, rock-elastic storage, and parasitic pump losses.
- Compare round-trip efficiency sensitivity to fracture compliance, wellbore friction, and surface turbine turn-down ratio.
- Benchmark Earth-Battery levelized storage cost concepts against public DOE/NLR datasets in Discussions `#2`.
