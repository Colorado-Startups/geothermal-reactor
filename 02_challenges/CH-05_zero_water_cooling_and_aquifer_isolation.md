# CH-05: Zero-Water Dry Cooling & Multi-String Aquifer Isolation

## Problem Statement
Arid Western watersheds cannot spare municipal drinking water for evaporative cooling towers, and shallow freshwater aquifers must stay physically isolated from deep brines, CO2, or binary working fluids for the full multi-decade life of a well.

## Current State
Clock 1 to 2 baseline (2026). Closed-loop dry air-cooled condensers eliminate consumptive cooling-water evaporation in modern binary geothermal stations at the cost of larger fin surface area, higher fan load, and summer ambient derate. Best-practice well construction (Clean Air Task Force, 2025) mandates nested multi-string steel casing cemented to surface across every freshwater interval, paired with pressure-integrity logging and annular monitoring. In this repository, dry closed-loop cooling targets `0` gallons of municipal drinking water consumed, aligning with `Colorado-Compute/colorado-compute-campuses` (`potable_water_gallons_used` max `0`).

## Target Goal
Clock 2 horizon goal: verified zero-potable-water dry-fin sizing envelopes across Colorado elevation and summer ambient swings (`-20 C` to `+38 C`), paired with an open multi-string casing and annular pressure-monitoring checklist for shallow aquifers.

## How to Contribute
- Add fin-bank face area, acoustic noise, and ambient derate curves to `03_hardware/thermodynamics/sco2_brayton_starter.py`.
- Model seasonal water-saving comparisons against wet-cooled plants without inventing unverified municipal rates.
- Contribute an open-source casing-cement integrity and stray-brine monitoring checklist referencing public state and federal rules.
