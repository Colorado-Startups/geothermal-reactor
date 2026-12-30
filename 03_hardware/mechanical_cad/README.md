# Mechanical CAD Starters (`build123d`)

Parametric Python CAD definitions for the shared modular **`GeoCore` skid** and all three scaling form factors (community `v0.1` envelope goals in millimeters, inspired by the SwRI/Sandia modular `10 MW` `sCO2` skid footprint of roughly `2.5 m x 8 m`).

| Assembly | Envelope (`W x D x H mm`) | Skid Slots (Goal) | Rating / Key Feature |
| --- | --- | --- | --- |
| `geocore_skid` | `2500 x 8000 x 2600` | 1 | Shared PCHE, turbomachinery, dry-cooling flange & `60 to 140 C` bus bay |
| `pod` | `3200 x 8600 x 3400` | 1 | `10 kW to 5 MW` + district heat; compact single-borehole head & dry-fin hood |
| `stack` | `8400 x 9200 x 4600` | 3 | `5 to 50 MW` dispatchable; interlocking multi-skid bay + Earth-Battery vessel frame |
| `plant` | `22000 x 14000 x 6200` | 8 | `50 MW to 1+ GW` firm baseload; multi-bay utility power block & dry air-fin banks |

All dimensions are **horizon design goals** (not certified fabrication drawings). Heavy `build123d` (`0.15.0`, Python `>=3.12`) STEP/STL exports run on cloud CI rather than local laptops (`$0` spend).

```bash
python3 03_hardware/mechanical_cad/geocore_chassis.py --dry-run
python3 03_hardware/mechanical_cad/geocore_chassis.py --out build/
```
