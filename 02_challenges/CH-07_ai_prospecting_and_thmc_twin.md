# CH-07: AI Blind-Resource Prospecting & Coupled THMC Digital Twin

## Problem Statement
Most high-grade geothermal heat sits hidden beneath caprock with zero surface hot springs or geysers ("blind" systems). Once drilled, rock permeability, fluid chemistry, and stress evolve simultaneously across coupled thermal, hydraulic, mechanical, and chemical (`THMC`) processes that are expensive to predict in advance.

## Current State
Clock 2 to 3 transition (2026). Zanskar announced its "Big Blind" geothermal discovery in Nevada (Dec 2025) using layered geophysical AI models, later raising `$115M` (April 2026). On the open simulation side, `OpenGeoSys` (`ogs 6.5.9`, `cp312` wheel available) models coupled THMC finite-element physics, and **NLR (formerly NREL)** maintains `NatLabRockies/GEOPHIRES-X@aa77e51` for rapid techno-economic screening. In Southwest Colorado, Florida Mesa hydrothermal aquifers (`SIMCOE LLC` exploration) and Pagosa Springs (`~140 F`) represent real deep crustal/hydrothermal targets, not an active shallow volcano beneath Durango.

## Target Goal
Clock 3 horizon goal: an open reproducible workflow fusing public gravity, magnetotelluric, heat-flow, and seismic datasets into uncertainty-quantified drilling targets, feeding a coupled `OpenGeoSys` / `GEOPHIRES-X` digital twin before spudding a well.

## How to Contribute
- Build example YAML/JSON input decks linking `03_hardware/subsurface/closed_loop_borehole_sim.py` to `GEOPHIRES-X@aa77e51` and `OpenGeoSys` (`ogs`) schemas.
- Catalog open USGS, Utah FORGE, and state geological survey datasets suitable for blind-resource benchmarking.
- Propose surrogate-model validation checks that compare AI predictions against held-out physics runs instead of trusting black-box outputs.
