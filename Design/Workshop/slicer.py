"""Simulate one STL per plate with an extracted Bambu Studio AppImage. No printer connection."""

from pathlib import Path
import argparse
import csv
import hashlib
import json
import os
import subprocess
import tempfile


def flatten(profiles, group, name):
    config = json.loads((profiles / group / (name + ".json")).read_text())
    if "inherits" in config:
        base = flatten(profiles, group, config.pop("inherits"))
        return {**base, **config}
    return config


def simulate(app, scratch, model):
    with tempfile.TemporaryDirectory(dir=scratch) as work:
        cmd = [
            str(app / "AppRun"),
            "--datadir",
            work,
            "--debug",
            "2",
            "--load-settings",
            f"{scratch}/machine.json;{scratch}/process.json",
            "--load-filaments",
            str(scratch / "filament.json"),
            "--slice",
            "0",
            "--orient",
            "0",
            "--arrange",
            "1",
            "--outputdir",
            work,
            str(model),
        ]
        run = subprocess.run(
            cmd,
            cwd=work,
            env=dict(os.environ, HOME=work),
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            timeout=1500,
        )
        if run.returncode:
            raise RuntimeError(run.stdout.decode(errors="replace")[-1000:])
        data = json.loads((Path(work) / "result.json").read_text())
        (plate,) = data["sliced_plates"]
        (filament,) = plate["filaments"]
        with (Path(work) / "plate_1.gcode").open("rb") as f:
            start = f.read(500000).decode(errors="replace")
        for field in (
            "printer_model = Bambu Lab H2C",
            "curr_bed_type = Textured PEI Plate",
            "filament_type = PETG",
            "nozzle_diameter = 0.4,0.4",
            "layer_height = 0.2",
        ):
            if "; " + field + "\n" not in start:
                raise RuntimeError(field)
        if data["return_code"] or min(filament["total_used_g"], plate["total_predication"]) <= 0:
            raise ValueError(model)
        return {
            "PETG_g": round(filament["total_used_g"], 2),
            "Zeit_s": round(plate["total_predication"]),
            "Hinweis": plate["warning_message"],
        }


def run(app, folders, cache):
    profiles = app / "resources/profiles/BBL"
    cache.mkdir(exist_ok=True, parents=True)
    with tempfile.TemporaryDirectory() as tmp:
        scratch = Path(tmp)
        version = subprocess.run(
            [str(app / "AppRun"), "--help"],
            cwd=tmp,
            env=dict(os.environ, HOME=tmp),
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
        ).stdout.splitlines()[0]
        fingerprint = hashlib.sha256(version)
        for group, name in [
            ("machine", "Bambu Lab H2C 0.4 nozzle"),
            ("process", "0.20mm Standard @BBL H2C"),
            ("filament", "Generic PETG @BBL H2C 0.4 nozzle"),
        ]:
            config = flatten(profiles, group, name)
            if group == "process":
                config.update(
                    curr_bed_type="Textured PEI Plate",
                    enable_support="1",
                    support_type="tree(auto)",
                )
            blob = json.dumps(config, sort_keys=True).encode()
            (scratch / (group + ".json")).write_bytes(blob)
            fingerprint.update(blob)
        for folder in folders:
            rows = []
            for part in json.loads((folder / "Montage.json").read_text())["parts"]:
                model = folder / "STL" / (part["name"] + ".stl")
                digest = hashlib.sha256(model.read_bytes()).hexdigest()
                if digest != part["sha256"]:
                    raise ValueError(model)
                record = cache / (fingerprint.hexdigest() + "-" + digest + ".json")
                if not record.exists():
                    result = simulate(app, scratch, model)
                    record.write_text(json.dumps(result))
                result = json.loads(record.read_text())
                print(folder.name, model.name, *result.values(), flush=True)
                rows.append(
                    dict(
                        Datei=model.name,
                        **result,
                        SHA256=digest,
                        Studio=version.decode().strip(":"),
                    )
                )
            with (folder / "H2C.csv").open("w", newline="") as f:
                out = csv.DictWriter(f, fieldnames=rows[0], delimiter=";")
                out.writeheader()
                out.writerows(rows)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--app", type=Path, required=True)
    parser.add_argument("--cache", type=Path, required=True)
    parser.add_argument("folders", type=Path, nargs="+")
    opts = parser.parse_args()
    run(opts.app.resolve(), [d.resolve() for d in opts.folders], opts.cache.resolve())
