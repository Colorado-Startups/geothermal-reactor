# CH-03: Compact Dry-Cooled `sCO2` Brayton & Hybrid ORC Skids

## Problem Statement
Geothermal reservoirs span `60 C` district heat up to `500 C` superhot rock, while high-altitude Western grids like Colorado experience wide diurnal and seasonal air-temperature swings. Oversized steam turbines require large footprints and make-up water; conventional binary Organic Rankine Cycle (`ORC`) units lose output during hot summer afternoons when electric demand peaks.

## Current State
Clock 1 to 3 transition (2026). Binary ORC turbines operate commercially for `100 to 200 C` resources, and flash/dry steam plants serve higher temperatures. Sandia National Laboratories and SwRI report over 15 years of supercritical CO2 (`sCO2`) Brayton and printed-circuit heat exchanger (`PCHE`) development showing `~10x` higher turbine power density than steam (a factory-modular `10 MW` skid fits roughly `2.5 m x 8 m`, read `2026-12-27`). Dry cooling works today with seasonal ambient derate and targets `0` gallons of municipal drinking water consumed.

## Target Goal
Clock 3 horizon goal: one standardized, skid-mounted `GeoCore` power block interface spanning `Pod` (`10 kW to 5 MW`), `Stack` (`5 to 50 MW`), and `Plant` (`50 MW to 1+ GW`), pairing recuperated `sCO2` Brayton (high-T) or hybrid ORC (moderate-T) with dry air-fin heat rejection and `60 to 140 C` heat recovery.

## How to Contribute
- Expand `03_hardware/thermodynamics/sco2_brayton_starter.py` with recuperator effectiveness, pressure-drop losses, and `CoolProp 8.1.0` real-fluid lookup hooks.
- Benchmark air-fin fan parasitic load across Durango/Therma Mesa summer peak vs winter ambient temperatures.
- Model modular skid weights and piping flanges in `03_hardware/mechanical_cad/geocore_chassis.py`.
