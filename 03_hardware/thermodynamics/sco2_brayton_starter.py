#!/usr/bin/env python3
"""Stdlib-only sCO2 Brayton / hybrid ORC thermodynamic screening starter.

Estimates:
1. Carnot upper bound and realistic recuperated sCO2 Brayton / hybrid ORC net efficiency.
2. Zero-potable-water dry air-fin cooling rejection (potable_water_gallons_used = 0).
3. Standardized 60 to 140 C gives-back district thermal bus energy balance.
4. Supercritical water / saline-brine flag (pure water critical point: 373.946 C / 22.064 MPa).

Optional lazy CoolProp bridge:
  When CoolProp (8.1.0 cp312 wheel) is installed in cloud CI, pass --use-coolprop
  to query real-fluid CO2 density at compressor inlet conditions.

Usage:
  python3 03_hardware/thermodynamics/sco2_brayton_starter.py --dry-run
  python3 03_hardware/thermodynamics/sco2_brayton_starter.py --self-test
"""

from __future__ import annotations

import argparse
import json
import sys
from dataclasses import asdict, dataclass

PURE_WATER_TC_C = 373.946
PURE_WATER_PC_MPA = 22.064
AIR_CP_KJ_KG_K = 1.006
AIR_DENSITY_COLORADO_KG_M3 = 0.96  # ~2,000 m elevation approximation (Durango / Therma Mesa)
DEFAULT_AIR_DELTA_T_C = 14.0
DEFAULT_AIR_FACE_VEL_M_S = 2.8


@dataclass(frozen=True)
class CycleCase:
    name: str
    cycle_type: str
    t_hot_c: float
    t_ambient_c: float
    q_in_mwth: float
    utilization_of_carnot: float
    district_bus_fraction: float
    district_supply_c: float
    salinity_wt_pct: float = 0.0


DEFAULT_CASES: tuple[CycleCase, ...] = (
    CycleCase(
        name="pod_moderate_orc",
        cycle_type="hybrid_orc",
        t_hot_c=145.0,
        t_ambient_c=25.0,
        q_in_mwth=12.0,
        utilization_of_carnot=0.42,
        district_bus_fraction=0.55,
        district_supply_c=65.0,
        salinity_wt_pct=0.5,
    ),
    CycleCase(
        name="stack_egs_sco2",
        cycle_type="sco2_brayton_hybrid",
        t_hot_c=240.0,
        t_ambient_c=30.0,
        q_in_mwth=100.0,
        utilization_of_carnot=0.50,
        district_bus_fraction=0.30,
        district_supply_c=95.0,
        salinity_wt_pct=1.0,
    ),
    CycleCase(
        name="plant_superhot_sco2",
        cycle_type="recuperated_sco2_brayton",
        t_hot_c=420.0,
        t_ambient_c=32.0,
        q_in_mwth=500.0,
        utilization_of_carnot=0.58,
        district_bus_fraction=0.18,
        district_supply_c=125.0,
        salinity_wt_pct=2.0,
    ),
)


def evaluate_case(case: CycleCase, coolprop_co2_rho: float | None = None) -> dict[str, object]:
    if case.t_hot_c <= case.t_ambient_c:
        raise ValueError(f"{case.name}: t_hot_c must exceed t_ambient_c")
    if not (60.0 <= case.district_supply_c <= 140.0):
        raise ValueError(f"{case.name}: district_supply_c must be within 60 to 140 C bus spec")
    if not (0.0 <= case.district_bus_fraction <= 1.0):
        raise ValueError(f"{case.name}: district_bus_fraction must be within [0, 1]")
    if not (0.0 < case.utilization_of_carnot < 1.0):
        raise ValueError(f"{case.name}: utilization_of_carnot must be within (0, 1)")
    if case.q_in_mwth <= 0.0:
        raise ValueError(f"{case.name}: q_in_mwth must be > 0")

    t_hot_k = case.t_hot_c + 273.15
    t_sink_k = case.t_ambient_c + 12.0 + 273.15  # 12 C dry-cooling approach margin
    if t_sink_k >= t_hot_k:
        raise ValueError(f"{case.name}: dry-cooling sink temperature exceeds source temperature")

    carnot_eff = 1.0 - (t_sink_k / t_hot_k)
    net_eff = carnot_eff * case.utilization_of_carnot
    power_mwe = case.q_in_mwth * net_eff
    rejected_total_mwth = case.q_in_mwth - power_mwe

    district_mwth = rejected_total_mwth * case.district_bus_fraction
    dry_air_mwth = rejected_total_mwth - district_mwth

    # Dry closed-loop air mass flow and nominal fin-bank face area (0 potable water).
    air_mass_kg_s = (dry_air_mwth * 1000.0) / (AIR_CP_KJ_KG_K * DEFAULT_AIR_DELTA_T_C)
    air_vol_m3_s = air_mass_kg_s / AIR_DENSITY_COLORADO_KG_M3
    fin_face_area_m2 = air_vol_m3_s / DEFAULT_AIR_FACE_VEL_M_S

    # Linear order-of-magnitude reminder: saline brines push critical point above 373.946 C.
    est_brine_tc_c = PURE_WATER_TC_C + case.salinity_wt_pct * 8.5
    above_pure_water_crit = case.t_hot_c > PURE_WATER_TC_C
    total_utilization = (power_mwe + district_mwth) / case.q_in_mwth

    result: dict[str, object] = {
        "name": case.name,
        "cycle_type": case.cycle_type,
        "t_hot_c": case.t_hot_c,
        "t_ambient_c": case.t_ambient_c,
        "q_in_mwth": round(case.q_in_mwth, 3),
        "carnot_eff": round(carnot_eff, 4),
        "net_electric_eff": round(net_eff, 4),
        "mwe_net": round(power_mwe, 3),
        "mwth_district_bus": round(district_mwth, 3),
        "district_supply_c": case.district_supply_c,
        "mwth_dry_rejected": round(dry_air_mwth, 3),
        "energy_balance_error_mwth": round(abs(case.q_in_mwth - (power_mwe + district_mwth + dry_air_mwth)), 9),
        "overall_utilization_eff": round(total_utilization, 4),
        "dry_air_mass_kg_s": round(air_mass_kg_s, 1),
        "dry_fin_face_area_m2_est": round(fin_face_area_m2, 1),
        "potable_water_gallons_used": 0,
        "pure_water_critical_point_c": PURE_WATER_TC_C,
        "pure_water_critical_point_mpa": PURE_WATER_PC_MPA,
        "above_pure_water_critical_t": above_pure_water_crit,
        "salinity_wt_pct": case.salinity_wt_pct,
        "saline_brine_tc_shift_note_c": round(est_brine_tc_c, 2),
    }
    if coolprop_co2_rho is not None:
        result["coolprop_co2_inlet_rho_kg_m3"] = round(coolprop_co2_rho, 2)
    return result


def try_coolprop_co2_density(t_c: float = 35.0, p_mpa: float = 8.0) -> float | None:
    try:
        from CoolProp.CoolProp import PropsSI  # optional lazy bridge
    except ImportError:
        return None
    return float(PropsSI("D", "T", t_c + 273.15, "P", p_mpa * 1e6, "CO2"))


def self_test() -> int:
    failures: list[str] = []
    for case in DEFAULT_CASES:
        res = evaluate_case(case)
        if res["potable_water_gallons_used"] != 0:
            failures.append(f"{case.name}: potable_water_gallons_used must be 0")
        if float(res["energy_balance_error_mwth"]) > 1e-6:
            failures.append(f"{case.name}: energy balance error {res['energy_balance_error_mwth']}")
        if not (0.0 < float(res["net_electric_eff"]) < float(res["carnot_eff"]) < 1.0):
            failures.append(f"{case.name}: efficiency bounds violated")
        if float(res["dry_fin_face_area_m2_est"]) <= 0.0:
            failures.append(f"{case.name}: dry_fin_face_area_m2_est must be positive")

    # Verify saline brine note & supercritical flag on plant case
    plant_res = evaluate_case(DEFAULT_CASES[2])
    if plant_res["above_pure_water_critical_t"] is not True:
        failures.append("plant_superhot_sco2 should flag above_pure_water_critical_t=True")
    if float(plant_res["saline_brine_tc_shift_note_c"]) <= PURE_WATER_TC_C:
        failures.append("saline brine critical temperature note must exceed pure water Tc")

    # Verify invalid district temperature rejected
    bad_case = CycleCase("bad", "hybrid_orc", 150.0, 25.0, 10.0, 0.4, 0.3, 45.0)
    try:
        evaluate_case(bad_case)
        failures.append("expected ValueError for district_supply_c < 60 C")
    except ValueError:
        pass

    if failures:
        for f in failures:
            print(f"self-test: FAIL: {f}", file=sys.stderr)
        return 1
    print("self-test: PASS (sco2_brayton_starter: energy balance, zero potable water, critical point, bus bounds)")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Dry-cooled sCO2 Brayton / hybrid ORC thermodynamic starter.")
    parser.add_argument("--dry-run", action="store_true", help="Run stdlib screening cases and print JSON.")
    parser.add_argument("--self-test", action="store_true", help="Run built-in physics and boundary checks.")
    parser.add_argument("--use-coolprop", action="store_true", help="Optionally query CoolProp CO2 density if installed.")
    args = parser.parse_args()

    if args.self_test:
        return self_test()

    rho = try_coolprop_co2_density() if args.use_coolprop else None
    results = [evaluate_case(c, coolprop_co2_rho=rho) for c in DEFAULT_CASES]
    payload = {
        "status": "ok",
        "mode": "dry-run" if args.dry_run else "run",
        "coolprop_bridge": "active" if rho is not None else "stdlib-only (CoolProp optional)",
        "cases": results,
    }
    print(json.dumps(payload, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
