# CH-09: Standardized `60 to 140 C` Gives-Back District Thermal Bus

## Problem Statement
Even an advanced dry-cooled power cycle rejects roughly `60 to 85%` of extracted geothermal heat depending on resource temperature and ambient air conditions. Dumping all low-grade heat to the sky wastes usable warmth needed by rural schools, hospitals, greenhouses, municipal snowmelt, and food dryers.

## Current State
Clock 1 to 2 operating benchmark (2026). Pagosa Springs Geothermal Heating District (built 1979 to 1984 with U.S. DOE support, `OSTI 6223938`) has distributed `~140 F` (`~60 C`) geothermal heat to civic buildings, schools, and local businesses for decades. Modern European and North American district energy networks operate between `60 C` (low-temperature fourth/fifth-gen loops) and `140 C` (industrial process heat and absorption cooling).

## Target Goal
Clock 2 horizon goal: an open mechanical, thermal, and control interface specification for a `60 to 140 C` gives-back district thermal bus integrated directly into `GeoCore` **Pod** (`10 kW to 5 MW`), **Stack** (`5 to 50 MW`), and **Plant** (`50 MW to 1+ GW`) skids, maintaining `0` gallons of municipal drinking water consumed on the primary dry-cooling loop.

## How to Contribute
- Add seasonal heat-cascade load profiles (winter heating, spring/fall greenhouse demand, summer absorption cooling or dry-fin bypass) to `03_hardware/thermodynamics/sco2_brayton_starter.py`.
- Propose standard flanged isolation-loop interfaces, glycol/water safety barriers, and BTU-metering schemas.
- Document lessons learned from Pagosa Springs and similar moderate-temperature direct-use districts with verified `https` sources.
