# CH-08: Closed-Loop Conductive Heat-Transfer Intensification

## Problem Statement
Sealed closed-loop geothermal systems avoid hydraulic stimulation and brine-chemistry exposure, making them attractive near towns and aquifers. However, solid rock conducts heat slowly, so passive single-loop boreholes often experience steeper thermal drawdown or lower electrical output per dollar of drilling than advective EGS reservoirs.

## Current State
Clock 1 to 3 active testing (2026). Eavor Technologies brought its commercial closed-loop Geretsried, Germany plant onto the grid (Dec 2025 / Jan 2026). Early live electrical output was reported under `2 MWe` versus `8.2 MWe` planned (`64 MWth` heat), highlighting real conductive heat-transfer limits in rock (Power Magazine and EnergyNews, read `2026-12-27`). In parallel, LANL research has examined `sCO2` as a thermosiphon heat-transmission fluid to reduce parasitic pumping power.

## Target Goal
Clock 3 horizon goal: practical conductive-enhancement methods (multi-lateral finned loops, high-conductivity wellbore grouts, `sCO2` thermosiphon density drives, and rock-temperature pairing) that close the gap between sealed closed-loop safety and commercial `MWe` output.

## How to Contribute
- Run sensitivity sweeps in `03_hardware/subsurface/closed_loop_borehole_sim.py` varying rock thermal conductivity (`1.8 to 4.5 W/m-K`), casing diameter, lateral count, and mass flow rate.
- Compare working fluids (`water`, `sCO2`, binary blends) for buoyancy-driven thermosiphon head and pressure drop.
- Track Eavor Geretsried and other closed-loop field disclosures with verified read dates in `01_vision/research_atlas.md`.
