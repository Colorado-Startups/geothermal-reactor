# Thermodynamics Starters (`sCO2` Brayton & Hybrid ORC)

Standard-library first-principles thermodynamic screening for the **Geothermal Reactor** (`GeoCore`) power block, zero-potable-water dry air-fin cooling, and standardized `60 to 140 C` gives-back district thermal bus.

## What `sco2_brayton_starter.py` models

| Feature | Detail |
| --- | --- |
| **Carnot & practical cycle efficiency** | Compares ideal Carnot upper bound against recuperated `sCO2` Brayton (high-T) or hybrid ORC (moderate-T) utilization factor |
| **Zero-water dry cooling** | Computes dry air mass flow and nominal fin-bank face area at `potable_water_gallons_used = 0` |
| **District thermal bus (`60 to 140 C`)** | Splits rejected heat between usable community heat (`MWth`) and dry air-cooled rejection |
| **Saline brine & critical point guard** | Flags pure-water critical point (`373.946 C / 22.064 MPa`, shorthand `>374 C`) and notes saline brine shift upward |
| **Optional `CoolProp` bridge** | `CoolProp 8.1.0` (`cp312` manylinux wheel) can be loaded lazily when installed in cloud CI for real-fluid `CO2` / `Water` / ORC lookups |

```bash
python3 03_hardware/thermodynamics/sco2_brayton_starter.py --dry-run
python3 03_hardware/thermodynamics/sco2_brayton_starter.py --self-test
```

All outputs are **preliminary screening estimates**, not vendor guarantees or ASME-stamped design calculations.
