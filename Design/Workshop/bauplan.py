"""Resolve each kit's drawing sequence against the exported STL names."""

from collections import Counter
from fnmatch import fnmatchcase
from html import escape
import hashlib
import json
from pathlib import Path


def load_plans():
    result = {}
    for plan in json.loads(
        Path(__file__).with_name("Bauplaene.json").read_text(encoding="utf-8")
    ):
        overrides = plan.get("last", {})
        if not overrides.keys() <= set(plan["kits"]):
            raise ValueError("Unknown variant")
        for key in plan["kits"]:
            if key in result:
                raise ValueError("Duplicate plan: " + key)
            steps = plan["steps"].copy()
            if key in overrides:
                steps[-1] = overrides[key]
            result[key] = (plan["material"], plan["start"], steps)
    return result


PLANS = load_plans()


def resolve(info):
    key = info["key"]
    material, start, raw = PLANS[key]
    parts = [p["name"] for p in info["parts"]]
    steps = []
    used = Counter()
    for title, selectors, action, check, *view in raw:
        names = []
        for pattern in selectors.split():
            matches = [name for name in parts if fnmatchcase(name, pattern)]
            if not matches:
                raise ValueError(key + ": unknown part " + pattern)
            names.extend(matches)
        if not names or not title or not action or not check:
            raise ValueError(key + ": incomplete step")
        used.update(names)
        steps.append((title, names, action, check, view[0] if view else info["view"]))
    if used != Counter(parts):
        raise ValueError(key + ": check " + str([p for p in parts if used[p] != 1]))
    return material, start, steps


def signature(info, title):
    data = json.dumps([title, info, resolve(info)], sort_keys=True)
    return hashlib.sha256(data.encode("utf-8")).hexdigest()


def legend(key):
    if key.startswith(("chief-", "gebieter-", "spartan-")) or key == "schuhe":
        return "l = deine linke Seite, r = deine rechte Seite. v = vorn, h = hinten."
    return "Erst lose anlegen und jede Stufe pr\u00fcfen."


def html(plan, key):
    material, start, steps = plan
    items = "".join(
        f"<li><strong>{escape(title)}</strong><small>{', '.join(names)}</small>"
        f"<p>{escape(action)}</p><p><b>Probe</b> {escape(check)}</p></li>"
        for title, names, action, check, _ in steps
    )
    return (
        f"<p>{escape(start)}</p>"
        f'<details class="plan"><summary>Material und {len(steps)} Schritte</summary>'
        f"<p>{escape(material)}</p><p>Die Namen unter den Schritten findest du im Ordner "
        f"STL als .stl-Dateien. {legend(key)}</p><ol>{items}</ol></details>"
    )


def visible_parts(parts, names):
    # The tab hides the lids. Show the left stack exploded in its original order.
    if not names[0].startswith(("tasche_", "deckel_")):
        return parts
    detail = {}
    offsets = {
        "kappe_l": 0,
        "deckel_l0": 15,
        "tasche_l0": 30,
        "tasche_l1": 47,
        "deckel_l1": 62,
        "lasche_l": 77,
    }
    for name, shift in offsets.items():
        if name in parts:
            mesh, color = parts[name]
            detail[name] = (mesh.copy().apply_translation([0, 0, shift]), color)
    return detail


def illustrate(window, folder, title, output):
    """Make an A4 assembly guide from the actual parts in assembly coordinates."""
    from io import BytesIO
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle
    from reportlab.lib.utils import ImageReader
    from reportlab.pdfgen.canvas import Canvas
    from reportlab.platypus import Paragraph

    from preview import draw, read_assembly

    info, meshes = read_assembly(folder)
    material, start, steps = resolve(info)
    pdf = Canvas(str(output), pagesize=A4, invariant=True, lang="de")
    pdf.setTitle(title + " | Halo-Cosplay Bauplan")
    pdf.setSubject(signature(info, title))
    pdf.setAuthor("Halo-Cosplay")
    ink, teal, amber = "#192f40", "#006058", "#924310"

    def label(x, y, text, size, color, bold=True):
        pdf.setFillColor(color)
        pdf.setFont("Helvetica-Bold" if bold else "Helvetica", size)
        pdf.drawString(x, y, text)

    def paragraph(x, y, width, text, size=11.5, color=ink):
        style = ParagraphStyle(
            "body",
            fontName="Helvetica",
            fontSize=size,
            leading=size * 1.29,
            textColor=color,
        )
        block = Paragraph(text, style)
        _, height = block.wrap(width, 800)
        block.drawOn(pdf, x, y - height)
        return y - height

    seen = {}
    pages = (len(steps) + 1) // 2
    for page in range(pages):
        label(
            34,
            796,
            "HALO  /  COSPLAY      +      BAUPLAN     /     " + info["key"],
            10,
            teal,
        )
        label(502, 796, f"Blatt {page + 1} / {pages}", 10, teal)
        label(34, 760, title, 21, ink)
        label(
            34,
            737,
            "Orange = neu     /     Grau = bisherige Teile     /     Abbildungen ohne Ma\u00dfstab",
            10.5,
            amber,
        )
        top = 718
        if not page:
            top = paragraph(
                34, top, 525, "<b>Bereitlegen</b> &nbsp;" + escape(material)
            )
            top = (
                paragraph(34, top - 7, 525, "<b>Zuerst</b> &nbsp;" + escape(start)) - 12
            )
        for index in range(page * 2, min(len(steps), page * 2 + 2)):
            heading, names, action, check, view = steps[index]
            bottom = 79 if index % 2 or index == len(steps) - 1 else (top + 79) / 2
            pdf.setStrokeColor("#a8b7bb")
            pdf.line(34, top, 561, top)
            label(34, top - 27, str(index + 1).zfill(2), 16, teal)
            label(67, top - 27, heading, 16, ink)
            y = paragraph(
                34,
                top - 37,
                525,
                "<b>STL</b> &nbsp; " + " &middot; ".join(names),
                10,
                teal,
            )
            current = {name: (meshes[name][0], "e47c15") for name in names}
            parts = visible_parts({**seen, **current}, names)
            image = draw(window, folder, {"view": view}, parts, diagram=True)
            seen.update({name: (meshes[name][0], "aabad0") for name in names})
            pdf.drawImage(ImageReader(BytesIO(image)), 31, y - 166, 244, 162.67)
            y = paragraph(281, y - 10, 280, escape(action))
            y = paragraph(
                281, y - 9, 280, "<b>Probe</b> &nbsp;" + escape(check), color=teal
            )
            if y < bottom + 6:
                raise ValueError(
                    f"{info['key']} {heading}: text exceeds step by {bottom + 6 - y}"
                )
            top = bottom
        if page == pages - 1 and len(steps) % 2:
            label(34, 388, "Meine Probe", 16, teal)
            for i, prompt in enumerate(
                [
                    "Welches Teil habe ich ausprobiert?",
                    "Was hat geklemmt oder gewackelt?",
                    "Was habe ich beim zweiten Versuch ge\u00e4ndert?",
                ]
            ):
                label(34, 350 - 90 * i, prompt, 11.5, ink)
                for offset in (32, 63):
                    pdf.line(34, 350 - 90 * i - offset, 561, 350 - 90 * i - offset)
        pdf.line(34, 75, 561, 75)
        label(
            34,
            56,
            "Im Ordner STL steht hinter jedem Namen .stl. " + legend(info["key"]),
            10,
            ink,
            False,
        )
        label(
            34,
            40,
            "Beispielma\u00dfe. Druck und Anprobe stehen aus. Keine Schutzfunktion.",
            10,
            ink,
        )
        pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    import sys
    import vtk

    groups = json.loads(
        Path(__file__).with_name("Katalog.json").read_text(encoding="utf-8")
    )
    titles = {key: title for group in groups for key, title, _ in group["items"]}
    window = vtk.vtkRenderWindow()
    window.SetOffScreenRendering(1)
    window.SetSize(1050, 700)
    window.SetMultiSamples(0)
    try:
        for folder in map(Path, sys.argv[1:]):
            print(folder, flush=True)
            illustrate(window, folder, titles[folder.name], folder / "Bauplan.pdf")
    finally:
        window.Finalize()
