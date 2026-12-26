#!/usr/bin/env python3
"""Export and check unsized cosplay samples for the H2C, 0.4 mm nozzle, PETG."""
import argparse
import csv
import json
import math
import os
import struct
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess
import tempfile

try:
    from . import suit_assets, suit_clamshell
except ImportError:
    import suit_assets
    import suit_clamshell

ROOT = Path(__file__).resolve().parents[1]
ARMOR = ROOT / "Design/Armor/MasterChiefArmor.scad"
WORK_MM = (290, 310, 310)  # 5 mm per XY edge inside the common volume, 10 mm Z reserve


def armor_jobs():
    for part in ("helmet", "visor"):
        yield part, ARMOR, dict(part=part)
    for sx, side in ((-1, "l"), (1, "r")):
        for sz, level in ((-1, "lower"), (1, "upper")):
            for part in ("chest", "back"):
                yield f"{part}_{side}_{level}", ARMOR, dict(part=part, cut_x=sx, cut_z=sz)
        shoulder = "shoulder_" + side
        yield shoulder, ARMOR, dict(part=shoulder, bed_orientation=True)
        for sy, half in ((-1, "rear"), (1, "front")):
            boot = "boot_" + side
            yield f"{boot}_{half}", ARMOR, dict(part=boot, cut_y=sy, bed_orientation=True)
            for name in ("upperarm", "forearm", "gauntlet", "thigh", "shin"):
                part = f"{name}_{side}"
                key = f"{part}_{half}"
                if name in ("thigh", "shin"):
                    for sz, level in ((-1, "lower"), (1, "upper")):
                        yield f"{key}_{level}", ARMOR, dict(part=part, cut_y=sy, cut_z=sz)
                else:
                    yield key, ARMOR, dict(part=part, cut_y=sy)


def clamshell_jobs(folder):
    values = json.loads((folder / "Manifest.json").read_text())["parameters"]
    for row in suit_clamshell.print_plan(values, WORK_MM):
        key = row["id"]
        name, *tail = key.split("_")
        args = {}
        if name in suit_clamshell.PARTS:
            source = "LegModule" if name in ("thigh", "shin") else "ArmModule"
            args.update(segment=name, side=tail[0], piece=tail[1])
        elif name in ("shoe", "kneepad"):
            source = "LegModule"
            args.update(segment=name, side=tail[-1])
        elif name == "helmet":
            source = "HelmetModule"
            args.update(piece=tail[0])
        else:
            source = "TorsoModule"
            args.update(side=tail[-1], piece="belt_" + tail[0] if name == "belt" else name)
        file = folder / (source + ".scad")
        if row["fits_build_volume"]:
            yield key, file, args
        elif row["suggested_split_z_mm"] is not None:
            for keep in ("lower", "upper"):
                yield key + "_" + keep, file, dict(args, split_z_mm=row["suggested_split_z_mm"], split_keep=keep)
        elif name == "shoe":
            for section in ("toe", "heel"):
                yield key + "_" + section, file, dict(args, shoe_section=section)
        else:
            raise ValueError(f"{key} braucht eine eigene Teilung")


def binary_volume(data):
    """Signed volume of a binary STL in mm\xb3. Call after the edge check."""
    terms = []
    for _, _, _, ax, ay, az, bx, by, bz, cx, cy, cz, _ in struct.iter_unpack("<12fH", data[84:]):
        terms.append(ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx))
    return math.fsum(terms) / 6


def verify_armor(rows, reference_dir):
    """A plane cut must conserve the volume of each complete reference shell."""
    totals = {}
    for row in rows:
        part = json.loads(row[-1])["part"]
        totals[part] = totals.get(part, 0) + row[5]
    references = {p.stem[6:]: p for p in reference_dir.glob("armor-*.stl")}
    if not totals or totals.keys() != references.keys():
        raise ValueError("Referenzteile und Druckplan stimmen nicht \xfcberein")
    for part, file in references.items():
        data = file.read_bytes()
        if not suit_assets.inspect_stl(data, 1)["edge_checks_complete"]:
            raise ValueError(f"{part} hat offene oder inkonsistente Kanten")
        if not math.isclose(totals[part], binary_volume(data), rel_tol=1e-5, abs_tol=0.1):
            raise ValueError(f"{part} hat ein abweichendes Gesamtvolumen")


def check_mesh(data):
    info = suit_assets.inspect_stl(data, 1)
    if not info["edge_checks_complete"]:
        raise ValueError("Offene oder inkonsistente Kanten")
    info["volume_mm3"] = binary_volume(data)
    if info["volume_mm3"] <= 0:
        raise ValueError("Kein positives Volumen")
    size = info["size_mm"]
    if any(n > maximum + 0.001 for n, maximum in zip(size, WORK_MM)):
        raise ValueError(f"Arbeitsma\xdf {WORK_MM} \xfcberschritten, {size}")
    return info


def render(job, folder, openscad):
    key, source, args = job
    target = folder / (key + ".stl")
    cmd = [openscad, "--hardwarnings", "--export-format", "binstl", "-o", str(target)]
    for name, value in args.items():
        cmd.extend(["-D", name + "=" + json.dumps(value)])
    proc = subprocess.run(cmd + [str(source)], capture_output=True, text=True,
                          env={**os.environ, "QT_QPA_PLATFORM": "offscreen"})
    if proc.returncode or "ERROR:" in proc.stderr or "WARNING:" in proc.stderr:
        raise ValueError(f"{key} OpenSCAD\n{proc.stderr}")
    try:
        info = check_mesh(target.read_bytes())
    except ValueError as exc:
        raise ValueError(f"{key} {exc}") from exc
    print(key, *[round(v, 2) for v in info["size_mm"]], flush=True)
    return [target.name, *(round(v, 3) for v in info["size_mm"]), info["triangles"],
            info["volume_mm3"], source.name, json.dumps(args, sort_keys=True)]


def export(jobs, folder, openscad, workers, reference_dir=None):
    folder.parent.mkdir(parents=True, exist_ok=True)
    if folder.exists():
        raise ValueError(f"Bitte neues Ziel w\xe4hlen. {folder} existiert bereits.")
    with tempfile.TemporaryDirectory(dir=folder.parent) as temp:
        stage = Path(temp) / folder.name
        stage.mkdir()
        with ThreadPoolExecutor(workers) as pool:
            rows = list(pool.map(lambda job: render(job, stage, openscad), jobs))
        if reference_dir is not None:
            verify_armor(rows, reference_dir)
        with (stage / "Teile.csv").open("w", encoding="utf-8", newline="") as file:
            writer = csv.writer(file)
            writer.writerow(["Datei", "X_mm", "Y_mm", "Z_mm", "Dreiecke", "Volumen_mm3", "Quelle", "Parameter"])
            writer.writerows(rows)
        stage.rename(folder)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--openscad", default="openscad")
    parser.add_argument("--jobs", type=int, default=2)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--check-references", type=Path, help="Referenzordner f\xfcr den Volumenvergleich der R\xfcstung")
    mode.add_argument("--clamshell", type=Path, help="Projektordner mit Manifest.json und SCAD-Dateien")
    args = parser.parse_args()
    jobs = clamshell_jobs(args.clamshell) if args.clamshell else armor_jobs()
    export(jobs, args.out, args.openscad, args.jobs, args.check_references)


if __name__ == "__main__":
    main()
