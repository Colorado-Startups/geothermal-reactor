# CH-04: Induced Seismicity & Autonomous DFOS Safety Shield

## Problem Statement
Injecting or circulating pressurized fluids into stressed crystalline rock can trigger felt earthquakes if pore pressure crosses local fault slip thresholds. Without transparent, automated real-time monitoring and hard pump-back limits, communities rightly oppose subsurface energy development.

## Current State
Clock 1 to 2 active engineering (2026). Lawrence Berkeley National Laboratory (`LBNL`) developed the U.S. federal induced-seismicity protocol used across EGS environmental reviews, while ETH Zurich's BedrettoLab (`BULGG`) tests fault mechanics and microseismicity inside a deep Alpine tunnel observatory. Los Alamos National Laboratory (`LANL`) demonstrated **fracture caging** concepts using boundary wells to constrain fluid loss and pressure spread, and Stanford SGW 2026 papers document distributed fiber-optic sensing (`DFOS`) for real-time downhole seismic and strain monitoring.

## Target Goal
Clock 2 horizon goal: an open, vendor-neutral green/amber/red/stop traffic-light state machine coupling surface seismometers and downhole DFOS strain/acoustic streams to automated wellhead pressure limits, plus public community-readable seismicity feeds.

## How to Contribute
- Define JSON event schemas compatible with `CH-10` public telemetry for peak ground velocity (`PGV`), local magnitude (`ML`), and pump curtailment timestamps.
- Document LBNL traffic-light threshold rationale and false-positive filtering for ambient surface noise.
- Draft test cases simulating rapid pressure-ramp transients before proposing any hardware interlock specification.
