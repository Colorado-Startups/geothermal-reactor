# CH-10: Tribal Sovereignty, Permitting & Public Telemetry Schema

## Problem Statement
Subsurface energy projects succeed or fail on civic trust, transparent safety data, clear permitting pathways, and strict respect for sovereign tribal nations. Proprietary black-box monitoring makes independent verification impossible for rural counties, regulators, and neighboring communities.

## Current State
Clock 1 to 3 ongoing guardrail (2026). In Southwest Colorado, the sovereign **Southern Ute Indian Tribe** (Ignacio) is a nationally recognized energy-sovereignty leader via the Southern Ute Indian Tribe Growth Fund and a May 2026 Tribal Energy Resource Agreement (Business Wire May 2026, read `2026-12-27`), and the sovereign **Ute Mountain Ute Tribe** governs its own lands and mineral estates. This open-source repository claims **zero** partnership, endorsement, or land/mineral rights on tribal lands. On the telemetry side, `Colorado-Compute/colorado-compute-campuses` defines `shared/public_telemetry_schema.json` including `potable_water_gallons_used` (max `0`), and Colorado Energy Office's GETCO cycle (`2026-11-01` to `2026-12-31`) is flagged for Q1 2027 re-verification (Issue `#7`).

## Target Goal
Clock 1 to 3 horizon goal: a CC0 public telemetry JSON schema reporting real-time power, thermal bus delivery, `potable_water_gallons_used` (`0` goal), annular aquifer pressure checks, and induced-seismicity traffic-light status, paired with plain-language permitting and sovereign-boundary review checklists.

## How to Contribute
- Propose JSON Schema definitions extending `potable_water_gallons_used` with `seismic_traffic_light_state`, `annular_pressure_kpa`, and `district_heat_mwth` fields.
- Keep all Southwest Colorado references grounded in deep crustal heat, Florida Mesa hydrothermal aquifers, and Pagosa Springs `~140 F` heat (never claiming an active shallow volcano beneath Durango).
- Suggest plain-English permitting explainers covering federal, Colorado state, county, and independent sovereign tribal jurisdiction boundaries.
