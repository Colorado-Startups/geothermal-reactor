# Subsurface Reservoir & Earth-Battery Starters

Standard-library closed-loop borehole thermal drawdown and geopressured Earth-Battery storage starter benchmarked to open public schemas from **NLR (formerly NREL)** (`NatLabRockies/GEOPHIRES-X@aa77e51`) and `OpenGeoSys` (`ogs 6.5.9`).

## What `closed_loop_borehole_sim.py` models

| Feature | Detail |
| --- | --- |
| **Single-borehole conductive drawdown** | Analytical cylindrical-conduction approximation tracking outlet temperature decay across a 20-year operating horizon |
| **Earth-Battery storage block** | Checks `6 to 24 h` dispatchable charge/discharge cycle with `>=70%` RTE goal and `potable_water_gallons_used = 0` |
| **`GEOPHIRES-X` & `OpenGeoSys` schema alignment** | Emits deterministic parameter dictionaries mapped to `NatLabRockies/GEOPHIRES-X@aa77e51bdbd921046855f99ed0ed7f21efbc88b5` and `OpenGeoSys` (`THMC`) input concepts |
| **Honesty guardrails** | Flags pure water critical point (`373.946 C / 22.064 MPa`) and notes saline brine upward shift; Southwest Colorado cases assume deep crustal heat / Florida Mesa hydrothermal aquifers / Pagosa Springs `~140 F`, not a shallow volcano beneath Durango |

```bash
python3 03_hardware/subsurface/closed_loop_borehole_sim.py --dry-run
```

This stdlib starter is a **screening model** only. Full coupled finite-element THMC runs belong in cloud CI (`OpenGeoSys`) and `GEOPHIRES-X`.
