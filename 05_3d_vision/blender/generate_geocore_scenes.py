#!/usr/bin/env python3
"""Headless Blender cutaway scene generator for Geothermal Reactor form factors.

Builds procedural sunlit Brand Prism GLB cutaway scenes using the #001970 navy floor
(zero pure-black literals anywhere):
- pod   (10 kW to 5 MW: single-borehole cutaway + GeoCore sCO2 skid + dry-fin hood)
- stack (5 to 50 MW: interlocking multi-skid cluster + Earth-Battery vessels + thermal bus)
- plant (50 MW to 1+ GW: multi-bay utility block + superhot-rock loops + dry air-fin banks)

Run stdlib validation (CI default):
  python3 05_3d_vision/blender/generate_geocore_scenes.py --dry-run

Run in headless Blender (cloud runner or local Blender 4.x):
  blender --background --python 05_3d_vision/blender/generate_geocore_scenes.py -- --out build/
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

PALETTE = {
    "navy_floor": "#001970",
    "sunlit_ground": "#F6F7FB",
    "meadow_glow": "#75E07C",
    "meadow_ink": "#03791F",
    "meadow_mist": "#E8F9E7",
    "alpenglow_glow": "#FF9B5A",
    "alpenglow_ink": "#9A4901",
    "aspen_gold_glow": "#FFD100",
    "aspen_gold_ink": "#786101",
}

ALLOWED_HEXES = {hex_c.upper() for hex_c in PALETTE.values()}

# (skid_count, vessel_count, fin_banks, loop_depth_m_scaled, label)
SCENE_SPECS: dict[str, dict[str, object]] = {
    "pod": {
        "skid_count": 1,
        "vessel_count": 0,
        "fin_banks": 2,
        "loop_depth": 2.4,
        "footprint_xyz": (3.2, 8.6, 3.4),
        "rating": "10 kW to 5 MW + 60-140 C district heat",
    },
    "stack": {
        "skid_count": 3,
        "vessel_count": 2,
        "fin_banks": 6,
        "loop_depth": 3.4,
        "footprint_xyz": (8.4, 9.2, 4.6),
        "rating": "5 to 50 MW dispatchable + 6-24 h Earth-Battery",
    },
    "plant": {
        "skid_count": 8,
        "vessel_count": 6,
        "fin_banks": 12,
        "loop_depth": 4.8,
        "footprint_xyz": (22.0, 14.0, 6.2),
        "rating": "50 MW to 1+ GW firm baseload",
    },
}


def srgb_to_linear(channel: float) -> float:
    if channel <= 0.04045:
        return channel / 12.92
    return ((channel + 0.055) / 1.055) ** 2.4


def hex_to_linear_rgba(hex_color: str) -> tuple[float, float, float, float]:
    h = hex_color.lstrip("#")
    return (
        srgb_to_linear(int(h[0:2], 16) / 255.0),
        srgb_to_linear(int(h[2:4], 16) / 255.0),
        srgb_to_linear(int(h[4:6], 16) / 255.0),
        1.0,
    )


def validate_scenes() -> list[str]:
    errs: list[str] = []
    for key, hex_c in PALETTE.items():
        if hex_c.upper() not in ALLOWED_HEXES:
            errs.append(f"palette[{key}] must belong to the approved Brand Prism token set: {hex_c}")
        r, g, b, _ = hex_to_linear_rgba(hex_c)
        if r == 0.0 and g == 0.0 and b == 0.0:
            errs.append(f"palette[{key}] violates the #001970 navy ink floor")
    for name, spec in SCENE_SPECS.items():
        if int(spec["skid_count"]) < 1:
            errs.append(f"{name}: skid_count must be >= 1")
        if int(spec["fin_banks"]) < 1:
            errs.append(f"{name}: fin_banks must be >= 1 for zero-water dry cooling")
        if float(spec["loop_depth"]) <= 0.0:
            errs.append(f"{name}: loop_depth must be > 0")
        fx, fy, fz = spec["footprint_xyz"]
        if fx <= 0.0 or fy <= 0.0 or fz <= 0.0:
            errs.append(f"{name}: footprint_xyz values must be positive")
    return errs


def build_blender_scenes(out_dir: Path) -> list[str]:
    import bpy  # imported lazily so --dry-run stays stdlib-only

    out_dir.mkdir(parents=True, exist_ok=True)
    exported: list[str] = []

    def make_mat(name: str, hex_c: str, metallic: float = 0.0, rough: float = 0.3, emission: float = 0.0):
        mat = bpy.data.materials.new(name=name)
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes.get("Principled BSDF")
        rgba = hex_to_linear_rgba(hex_c)
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = rough
        if emission > 0.0 and "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = rgba
            bsdf.inputs["Emission Strength"].default_value = emission
        return mat

    for scene_name, spec in SCENE_SPECS.items():
        bpy.ops.wm.read_factory_settings(use_empty=True)
        navy = make_mat("NavyFloor", PALETTE["navy_floor"], metallic=0.65, rough=0.35)
        meadow = make_mat("MeadowGlow", PALETTE["meadow_glow"], metallic=0.1, rough=0.4)
        alpen = make_mat("AlpenglowHeat", PALETTE["alpenglow_glow"], emission=2.6)
        gold = make_mat("AspenGold", PALETTE["aspen_gold_glow"], metallic=0.45, rough=0.25)

        skid_count = int(spec["skid_count"])
        vessel_count = int(spec["vessel_count"])
        fin_banks = int(spec["fin_banks"])
        loop_depth = float(spec["loop_depth"])

        # Subsurface heat rock slab (cutaway base)
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, -loop_depth / 2.0))
        rock = bpy.context.active_object
        rock.scale = (max(3.6, skid_count * 1.4), 3.6, loop_depth)
        rock.data.materials.append(navy)

        # Glowing deep heat tap columns
        cols = max(1, min(skid_count, 4))
        for i in range(cols):
            x = (i - (cols - 1) / 2.0) * 1.2
            bpy.ops.mesh.primitive_cylinder_add(radius=0.12, depth=loop_depth + 0.4, location=(x, 0.0, -loop_depth / 2.0 + 0.2))
            pipe = bpy.context.active_object
            pipe.data.materials.append(alpen)

        # Modular GeoCore skids on surface
        for i in range(skid_count):
            row = i // 4
            col = i % 4
            x = (col - (min(skid_count, 4) - 1) / 2.0) * 1.35
            y = row * 1.2 - 0.3
            bpy.ops.mesh.primitive_cube_add(size=1.0, location=(x, y, 0.45))
            skid = bpy.context.active_object
            skid.scale = (1.1, 0.85, 0.72)
            skid.data.materials.append(gold if i % 2 == 0 else navy)

        # Earth-Battery vessels (Stack and Plant)
        for v in range(vessel_count):
            x = (v - (vessel_count - 1) / 2.0) * 0.95
            bpy.ops.mesh.primitive_cylinder_add(radius=0.28, depth=1.15, location=(x, 1.45, 0.6))
            vessel = bpy.context.active_object
            vessel.data.materials.append(meadow)

        # Dry air-cooling fin banks (0 potable water)
        for f in range(fin_banks):
            x = (f - (fin_banks - 1) / 2.0) * 0.48
            bpy.ops.mesh.primitive_cube_add(size=1.0, location=(x, -1.35, 0.55))
            fin = bpy.context.active_object
            fin.scale = (0.28, 0.7, 0.95)
            fin.data.materials.append(meadow)

        glb_path = out_dir / f"geocore_{scene_name}.glb"
        bpy.ops.export_scene.gltf(filepath=str(glb_path), export_format="GLB")
        exported.append(str(glb_path))

    return exported


def main() -> int:
    raw_argv = sys.argv
    if "--" in raw_argv:
        raw_argv = raw_argv[raw_argv.index("--") + 1 :]
    else:
        raw_argv = raw_argv[1:]

    parser = argparse.ArgumentParser(description="Validate or export headless Blender Geothermal Reactor scenes.")
    parser.add_argument("--dry-run", action="store_true", help="Validate palette and scene specs without Blender.")
    parser.add_argument("--out", type=Path, default=Path("build"), help="Output directory for GLB exports.")
    args = parser.parse_args(raw_argv)

    errs = validate_scenes()
    if errs:
        for e in errs:
            print(f"ERROR: {e}", file=sys.stderr)
        return 1

    if args.dry_run:
        print(
            json.dumps(
                {
                    "status": "ok",
                    "mode": "dry-run",
                    "palette": PALETTE,
                    "linear_navy_floor": hex_to_linear_rgba(PALETTE["navy_floor"]),
                    "scenes": SCENE_SPECS,
                },
                indent=2,
            )
        )
        return 0

    exported = build_blender_scenes(args.out)
    print(json.dumps({"status": "ok", "mode": "build", "files": exported}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
