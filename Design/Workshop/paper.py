"""Tile 1:1 silhouette templates on A4 with rulers and 10 mm overlap."""

from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from math import ceil


def templates(folder, patterns):
    pdf = Canvas(str(folder / "Schablonen.pdf"), pagesize=(210 * mm, 297 * mm), invariant=True)
    pdf.setTitle("1:1 Schablonen / " + folder.name)
    for label, rings in patterns:
        xs = [x for path in rings for x, y in path]
        ys = [y for path in rings for x, y in path]
        cols = max(1, ceil((max(xs) - min(xs) + 4 - 10) / 170))
        rows = max(1, ceil((max(ys) - min(ys) + 4 - 10) / 235))
        for row in reversed(range(rows)):
            for col in range(cols):
                pdf.scale(mm, mm)
                pdf.setLineWidth(0.25)
                pdf.setFont("Helvetica-Bold", 4)
                pdf.drawString(15, 281, label)
                pdf.setFont("Helvetica", 3.2)
                pdf.drawString(
                    15,
                    274,
                    f"100 % / Reihe {rows - row} von {rows}, Spalte {col + 1} von {cols} / 10 mm Ueberlappung",
                )
                pdf.rect(15, 25, 180, 245)
                pdf.saveState()
                p = pdf.beginPath()
                p.rect(15, 25, 180, 245)
                pdf.clipPath(p, stroke=0)
                pdf.setStrokeGray(0.67)
                pdf.setDash(2, 2)
                for x in (25, 185):
                    pdf.line(x, 25, x, 270)
                for y in (35, 260):
                    pdf.line(15, y, 195, y)
                pdf.setDash()
                pdf.setStrokeGray(0)
                pdf.translate(17 - min(xs) - 170 * col, 27 - min(ys) - 235 * row)
                for path in rings:
                    p = pdf.beginPath()
                    p.moveTo(*path[0])
                    for xy in path[1:]:
                        p.lineTo(*xy)
                    p.close()
                    pdf.drawPath(p)
                pdf.restoreState()
                pdf.line(15, 16, 115, 16)
                for x in (15, 115):
                    pdf.line(x, 14, x, 18)
                pdf.drawString(120, 15, "Kontrolle 100 mm")
                pdf.showPage()
    pdf.save()


def fit_checks(folder):
    """Trace both mating shells at the same Z from the actual print meshes."""
    import json
    import trimesh

    info = json.loads((folder / "Montage.json").read_text())
    meshes = {}
    for part in info["parts"]:
        name = part["name"]
        mesh = trimesh.load_mesh(folder / "STL" / (name + ".stl"))
        mesh.apply_transform(part["placement"])
        meshes[name] = mesh
    patterns = []
    regions = (
        [("arm", "Unterarm"), ("oberarm", "Oberarm")]
        if info["key"].endswith("-arme")
        else [("shin", "Schienbein"), ("thigh", "Oberschenkel")]
    )
    for area, title in regions:
        for code, side in [("l", "links"), ("r", "rechts")]:
            pair = [
                mesh for name, mesh in meshes.items() if name.startswith(area + "_" + code + "_")
            ]
            bottom = min(m.bounds[0, 2] for m in pair)
            rings = []
            for mesh in pair:
                section = mesh.section([0, 0, 1], [0, 0, bottom + 10])
                if section is None:
                    continue
                for path in section.discrete:
                    if abs(path[0] - path[-1]).max() > 0.001:
                        raise ValueError("Offener Querschnitt " + title)
                    rings.append(path[:-1, :2])
            if len(rings) < 2:
                raise ValueError("Fehlende Querschnitte " + title)
            label = f"{title} {side} / 10 mm ab Unterkante / Blick von oben, vorn unten"
            patterns.append((label, rings))
    templates(folder, patterns)


if __name__ == "__main__":
    from pathlib import Path
    import sys

    for name in sys.argv[1:]:
        fit_checks(Path(name))
