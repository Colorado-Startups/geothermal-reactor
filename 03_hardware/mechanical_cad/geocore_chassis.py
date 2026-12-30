#!/usr/bin/env python3
"""Parametric mechanical CAD starter for Geothermal Reactor (build123d).

Defines the shared modular GeoCore skid and all three form factors:
- pod   (10 kW to 5 MW + district heat, single-borehole skid + dry-fin hood)
- stack (5 to 50 MW dispatchable, interlocking skids + Earth-Battery vessels)
- plant (50 MW to 1+ GW firm baseload, multi-bay power block + dry air-cooling banks)

All dimensions are millimeters and represent community v0.1 horizon design goals
(informed by SwRI/Sandia modular ~2.5 m x 8 m 10 MW sCO2 skid envelopes).

Run stdlib validation (CI default):
  python3 03_hardware/mechanical_cad/geocore_chassis.py --dry-run

Run STEP/STL export (cloud runner or local build123d >= 0.15.0, Python >= 3.12):
  python3 03_hardware/mechanical_cad/geocore_chassis.py --out build/
"""

from __future__ import annotations

import argparse
import importlib.metadata
import json
import sys
from dataclasses import asdict, dataclass
from pathlib import Path


@dataclass(frozen=True)
class SkidDims:
    name: str
    tier_rating: str
    width_mm: float
    depth_mm: float
    height_mm: float
    wall_mm: float
    skid_slots: int
    dry_fin_bays: int = 0
    earth_battery_vessels: int = 0
    thermal_bus_flanges: int = 2


GEOCORE_SKID = SkidDims(
    name="geocore_skid",
    tier_rating="shared modular interface",
    width_mm=2500.0,
    depth_mm=8000.0,
    height_mm=2600.0,
    wall_mm=80.0,
    skid_slots=1,
    dry_fin_bays=1,
    earth_battery_vessels=0,
    thermal_bus_flanges=2,
)

FORM_FACTORS: tuple[SkidDims, ...] = (
    SkidDims(
        name="pod",
        tier_rating="10 kW to 5 MW + 60-140 C district heat",
        width_mm=3200.0,
        depth_mm=8600.0,
        height_mm=3400.0,
        wall_mm=100.0,
        skid_slots=1,
        dry_fin_bays=2,
        earth_battery_vessels=0,
        thermal_bus_flanges=2,
    ),
    SkidDims(
        name="stack",
        tier_rating="5 to 50 MW dispatchable + 6-24 h Earth-Battery",
        width_mm=8400.0,
        depth_mm=9200.0,
        height_mm=4600.0,
        wall_mm=120.0,
        skid_slots=3,
        dry_fin_bays=6,
        earth_battery_vessels=2,
        thermal_bus_flanges=4,
    ),
    SkidDims(
        name="plant",
        tier_rating="50 MW to 1+ GW firm baseload + district heat",
        width_mm=22000.0,
        depth_mm=14000.0,
        height_mm=6200.0,
        wall_mm=180.0,
        skid_slots=8,
        dry_fin_bays=16,
        earth_battery_vessels=6,
        thermal_bus_flanges=8,
    ),
)


def validate_specs() -> list[str]:
    errs: list[str] = []
    if GEOCORE_SKID.width_mm <= 2 * GEOCORE_SKID.wall_mm:
        errs.append("GEOCORE_SKID width too thin for structural wall")
    if GEOCORE_SKID.depth_mm <= 2 * GEOCORE_SKID.wall_mm:
        errs.append("GEOCORE_SKID depth too thin for structural wall")
    if GEOCORE_SKID.height_mm <= 2 * GEOCORE_SKID.wall_mm:
        errs.append("GEOCORE_SKID height too thin for structural wall")

    for ff in FORM_FACTORS:
        if ff.wall_mm <= 0.0:
            errs.append(f"{ff.name}: wall_mm must be > 0")
            continue
        inner_w = ff.width_mm - 2 * ff.wall_mm
        inner_d = ff.depth_mm - ff.wall_mm
        inner_h = ff.height_mm - 2 * ff.wall_mm
        if inner_w < GEOCORE_SKID.width_mm:
            errs.append(f"{ff.name}: inner width {inner_w} mm smaller than GeoCore skid {GEOCORE_SKID.width_mm} mm")
        if inner_d < GEOCORE_SKID.depth_mm:
            errs.append(f"{ff.name}: inner depth {inner_d} mm smaller than GeoCore skid {GEOCORE_SKID.depth_mm} mm")
        if inner_h < GEOCORE_SKID.height_mm:
            errs.append(f"{ff.name}: inner height {inner_h} mm smaller than GeoCore skid {GEOCORE_SKID.height_mm} mm")
        if ff.skid_slots < 1:
            errs.append(f"{ff.name}: must hold at least 1 GeoCore skid")
        if ff.dry_fin_bays < 1:
            errs.append(f"{ff.name}: zero-water dry cooling requires >= 1 dry_fin_bay")
        if ff.name in ("stack", "plant") and ff.earth_battery_vessels < 2:
            errs.append(f"{ff.name}: dispatchable form factor requires >= 2 earth_battery_vessels")
    return errs


def build_cad(out_dir: Path) -> dict[str, object]:
    import build123d as bd  # imported lazily so --dry-run stays stdlib-only

    bd_version = importlib.metadata.version("build123d")
    out_dir.mkdir(parents=True, exist_ok=True)
    exported: list[str] = []
    solids: list[dict[str, object]] = []

    def _validate_and_export(name: str, part: object) -> None:
        if not bool(getattr(part, "is_valid", False)):
            raise RuntimeError(f"{name}: exported B-Rep solid is invalid")
        vol = float(getattr(part, "volume", 0.0))
        if vol <= 0.0:
            raise RuntimeError(f"{name}: exported B-Rep solid has non-positive volume ({vol})")
        step_path = out_dir / f"{name}.step"
        stl_path = out_dir / f"{name}.stl"
        bd.export_step(part, str(step_path))
        bd.export_stl(part, str(stl_path))
        if step_path.stat().st_size <= 0 or stl_path.stat().st_size <= 0:
            raise RuntimeError(f"{name}: exported STEP or STL file is empty")
        exported.extend([str(step_path), str(stl_path)])
        solids.append(
            {
                "name": name,
                "is_valid": True,
                "volume_mm3": round(vol, 1),
                "step_bytes": step_path.stat().st_size,
                "stl_bytes": stl_path.stat().st_size,
            }
        )

    # Shared GeoCore skid: steel frame + PCHE/turbine recess + dual thermal bus collars.
    with bd.BuildPart() as skid:
        bd.Box(GEOCORE_SKID.width_mm, GEOCORE_SKID.depth_mm, GEOCORE_SKID.height_mm)
        with bd.Locations((0.0, 0.0, 120.0)):
            bd.Box(
                GEOCORE_SKID.width_mm - 2 * GEOCORE_SKID.wall_mm,
                GEOCORE_SKID.depth_mm - 2 * GEOCORE_SKID.wall_mm,
                GEOCORE_SKID.height_mm - 2 * GEOCORE_SKID.wall_mm,
                mode=bd.Mode.SUBTRACT,
            )
        # Dual 60-140 C district thermal bus flange collars on rear face
        for sx in (-650.0, 650.0):
            with bd.Locations((sx, GEOCORE_SKID.depth_mm / 2.0 + 90.0, -400.0)):
                bd.Cylinder(radius=160.0, height=180.0, rotation=(90.0, 0.0, 0.0))
    _validate_and_export(GEOCORE_SKID.name, skid.part)

    for ff in FORM_FACTORS:
        with bd.BuildPart() as shell:
            bd.Box(ff.width_mm, ff.depth_mm, ff.height_mm)
            with bd.Locations((0.0, -ff.wall_mm, 0.0)):
                bd.Box(
                    ff.width_mm - 2 * ff.wall_mm,
                    ff.depth_mm,
                    ff.height_mm - 2 * ff.wall_mm,
                    mode=bd.Mode.SUBTRACT,
                )
            if ff.earth_battery_vessels:
                spacing = min(1400.0, (ff.width_mm - 1200.0) / max(ff.earth_battery_vessels, 1))
                start_x = -0.5 * spacing * (ff.earth_battery_vessels - 1)
                for idx in range(ff.earth_battery_vessels):
                    with bd.Locations((start_x + idx * spacing, ff.depth_mm / 2.0 + 550.0, 0.0)):
                        bd.Cylinder(radius=420.0, height=ff.height_mm * 0.72)
        _validate_and_export(ff.name, shell.part)

    return {"build123d_version": bd_version, "files": exported, "solids": solids}


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate or export parametric Geothermal Reactor CAD.")
    parser.add_argument("--dry-run", action="store_true", help="Validate dimensions without build123d.")
    parser.add_argument("--out", type=Path, default=Path("build"), help="Output directory for STEP/STL.")
    args = parser.parse_args()

    errs = validate_specs()
    if errs:
        for e in errs:
            print(f"ERROR: {e}", file=sys.stderr)
        return 1

    if args.dry_run:
        payload = {
            "status": "ok",
            "mode": "dry-run",
            "potable_water_gallons_goal": 0,
            "geocore_skid": asdict(GEOCORE_SKID),
            "form_factors": [asdict(ff) for ff in FORM_FACTORS],
        }
        print(json.dumps(payload, indent=2))
        return 0

    result = build_cad(args.out)
    print(json.dumps({"status": "ok", "mode": "build", **result}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
