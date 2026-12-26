"""Generate individual B-rep kits and verified print parts in a fresh directory."""

import argparse
import json
import math
from pathlib import Path
import tempfile

from armor import torso, limbs
from boots import boots, coupon
from core import HERE
from props import grapple, needler, sword, unsc
from vehicles import warthog, ghost


def build(name, m, o):
    if name.endswith("-helm"):
        from helmets import helmet

        return helmet(m, o, name.split("-")[0])
    if name.endswith("-torso"):
        return torso(m, o, name.split("-")[0])
    if name.endswith(("-arme", "-beine")):
        return limbs(m, o, name.split("-")[0], name.endswith("-arme"))
    if name in ("ma5", "ma40", "smg"):
        return unsc(name)
    return {
        "ghost": lambda: ghost(o["ghost_width"]),
        "warthog": lambda: warthog(o["warthog_length"]),
        "schuhe": lambda: boots(m, o),
        "probe": lambda: coupon(o),
        "schwert": sword,
        "needler": needler,
        "greifmodul": grapple,
    }[name]()


PROJECTS = (
    "probe",
    "schuhe",
    "ghost",
    "warthog",
    "schwert",
    "needler",
    "smg",
    "ma5",
    "ma40",
    "greifmodul",
    "gebieter-helm",
    "gebieter-torso",
    "gebieter-arme",
    "gebieter-beine",
    "chief-helm",
    "chief-torso",
    "chief-arme",
    "chief-beine",
    "spartan-helm",
    "spartan-torso",
)


def read_values(path, template):
    raw = json.loads(path.read_text())
    if not isinstance(raw, dict):
        raise ValueError("JSON-Objekt erwartet")
    if template == "Demo.json" and "measurements_mm" in raw:
        raw = raw["measurements_mm"]
    if not isinstance(raw, dict) or set(raw) != set(json.loads((HERE / template).read_text())):
        raise ValueError(f"Bitte alle Felder wie in {template} angeben.")
    for field, v in raw.items():
        if (
            isinstance(v, bool)
            or not isinstance(v, (float, int))
            or not math.isfinite(v)
            or not 0 < v < 3000
        ):
            raise ValueError(field + ": positives Mass in mm erforderlich")
    return raw


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--measurements", type=Path, default=HERE / "Demo.json")
    parser.add_argument("--options", type=Path, default=HERE / "Optionen.json")
    parser.add_argument("kit", nargs="+", choices=(*PROJECTS, "all"))
    args = parser.parse_args()
    m = read_values(args.measurements, "Demo.json")
    o = read_values(args.options, "Optionen.json")
    for key, lo, hi in [
        ("ghost_width", 200, 270),
        ("warthog_length", 200, 270),
        ("wall", 2.4, 4),
        ("shoe_gap", 5, 14),
        ("magnet_d", 8, 12),
        ("magnet_h", 2, 4),
        ("padding", 10, 24),
        ("toe_height_l", 65, 110),
        ("toe_height_r", 65, 110),
    ]:
        if not lo <= o[key] <= hi:
            raise ValueError(f"{key}: {lo} bis {hi} mm")
    names = PROJECTS if "all" in args.kit else args.kit
    if args.out.exists():
        raise FileExistsError("Neuen Ausgabeordner waehlen")
    args.out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=args.out.parent) as temp:
        for name in names:
            print("CAD", name, flush=True)
            kit = build(name, m, o)
            if kit.key != name:
                raise ValueError(kit.key)
            kit.export(Path(temp))
        Path(temp).rename(args.out)


if __name__ == "__main__":
    main()
