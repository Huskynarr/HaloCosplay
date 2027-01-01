"""Build the download page from completed workshop folders. Requires FFmpeg for small navigation thumbnails."""

import argparse
import csv
import hashlib
from html import escape
import io
import re
import json
from pathlib import Path
import shutil
import subprocess
from string import Template
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

if __package__:
    from . import bauplan
else:
    import bauplan

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1] / "web/modelle"
GROUPS = json.loads((HERE / "Katalog.json").read_text(encoding="utf-8"))


def digest(blob):
    return hashlib.sha256(blob).hexdigest()


def read_csv(blob):
    return list(csv.DictReader(io.StringIO(blob.decode("utf-8")), delimiter=";"))


def evaluate(get, key):
    """Match geometry, bill of parts and slicer results by file name and content."""
    info = json.loads(get("Montage.json"))
    rows = read_csv(get("H2C.csv"))
    stock = read_csv(get("Teile.csv"))
    parts = info["parts"]
    if (
        info["key"] != key
        or info["hardware_tested"] is not False
        or info["units"] != "mm"
        or len(parts) != len(rows)
        or len(stock) != len(rows)
        or not rows
        or len({p["name"] for p in parts}) != len(parts)
    ):
        raise ValueError(key)
    for part, result, bill in zip(parts, rows, stock):
        if not re.fullmatch(r"[a-z][a-z0-9_-]+", part["name"]):
            raise ValueError("Invalid component name")
        name = part["name"] + ".stl"
        mesh = get("STL/" + name)
        if not (
            result["Datei"] == name == bill["Datei"]
            and result["SHA256"] == part["sha256"] == bill["SHA256"] == digest(mesh)
            and len(mesh) == 84 + 50 * part["triangles"]
            and part["triangles"] == int.from_bytes(mesh[80:84], "little")
            and list(map(float, (bill[c + " mm"] for c in "XYZ"))) == part["size"]
            and all(
                0 < size <= limit for size, limit in zip(part["size"], (290, 310, 310))
            )
            and not result["Hinweis"]
            and result["Studio"].startswith("BambuStudio-")
            and int(result["Zeit_s"]) > 0
            and float(result["PETG_g"]) > 0
        ):
            raise ValueError(key + "/" + name)
    return (
        len(rows),
        round(sum(float(row["PETG_g"]) for row in rows), 2),
        sum(int(row["Zeit_s"]) for row in rows),
    )


def project_notes(key):
    """Include just the relevant fitting notes in each offline kit."""
    text = (HERE / "Montage.txt").read_text(encoding="utf-8").strip()
    common, details = text.split("\nMontage nach Bauteil\n")
    sections = {
        item.split(".", 1)[0]: item.strip() for item in details.split("\n* ")[1:]
    }
    if key.endswith("-helm"):
        section = "Helm"
    elif key in ("schuhe", "probe"):
        section = "Schuhe"
    elif key in ("ghost", "warthog"):
        section = "Fahrzeuge"
    elif key.endswith(("-arme", "-beine", "-torso")):
        section = "R\u00fcstung und Schuhe"
    else:
        section = "Requisiten"
    return sections[section], common.strip()


def instructions(group, title, first, info):
    material, start, steps = bauplan.resolve(info)
    notes, printing = project_notes(info["key"])
    lines = [
        title,
        "=" * len(title),
        "",
        "Bauplan.pdf zeigt die Reihenfolge. Orange Teile kommen neu hinzu.",
        "Die Zeichnungen im Bauplan sind nicht ma\u00dfstabsgerecht.",
        "Die Beispielmodelle sind digital gepr\u00fcft. Druck und Tragetest stehen aus.",
        "",
        "Bereitlegen",
        material,
        "",
        "Erste Probe",
        start,
        bauplan.legend(info["key"]),
    ]
    for n, (heading, names, action, check, _) in enumerate(steps, 1):
        lines += [
            "",
            f"{n}. {heading}",
            ", ".join(name + ".stl" for name in names),
            action,
            "Probe - " + check,
        ]
    lines += [
        "",
        "Hinweise zum Projekt",
        group["intro"],
        first,
        notes,
        "",
        printing,
        "",
        "Teile in Montagelage",
        "---------------------",
    ]
    for p in info["parts"]:
        lines.append(p["name"] + ".stl  " + p["note"])
    lines += ["", "Kontakt im CAD (auch Schnittkanten, keine Klebeanweisung)"]
    lines.extend(a + " / " + b for a, b in info["contacts"])
    lines += [
        "",
        "https://huskynarr.is-a.dev/HaloCosplay/web/anleitungen/"
        + group["guide"]
        + "/",
        "",
    ]
    return "\n".join(lines).encode("utf-8")


def package(source, dest, group, item):
    key, title, first = item
    folder = source / key

    def read(name):
        return (folder / name).read_bytes()

    info = json.loads(read("Montage.json"))
    evaluate(read, key)
    files = ["Bauplan.pdf", "Montage.json", "Teile.csv", "H2C.csv", key + ".step"]
    files += ["STL/" + p["name"] + ".stl" for p in info["parts"]]
    shutil.copyfile(folder / "Bauplan.pdf", dest / (key + "-bauplan.pdf"))
    pdf = folder / "Schablonen.pdf"
    if pdf.exists():
        files.append(pdf.name)
        shutil.copyfile(pdf, dest / (key + ".pdf"))
    shutil.copyfile(folder / "Vorschau.png", dest / (key + ".png"))
    shutil.copyfile(folder / (key + ".glb"), dest / (key + ".glb"))
    with ZipFile(dest / (key + ".zip"), "w") as archive:

        def add(name, blob):
            entry = ZipInfo(name)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, blob, compress_type=ZIP_DEFLATED, compresslevel=9)

        add("Liesmich.txt", instructions(group, title, first, info))
        for name in files:
            add(name, read(name))


def part_list(parts, rows):
    items = []
    for part, result in zip(parts, rows):
        size = " &times; ".join(f"{n:.1f}".replace(".", ",") for n in part["size"])
        grams = result["PETG_g"].replace(".", ",")
        items.append(f"<li><b>{part['name']}</b> {grams} g<br>{size} mm</li>")
    return (
        "<details><summary>STL-Ma&szlig;e und PETG je Teil</summary><ul>"
        + "".join(items)
        + "</ul></details>"
    )


def card(dest, group, item):
    key, title, first = item
    path = dest / (key + ".zip")
    with ZipFile(path) as archive:
        count, grams, seconds = evaluate(archive.read, key)
        info = json.loads(archive.read("Montage.json"))
        parts = part_list(info["parts"], read_csv(archive.read("H2C.csv")))
        if archive.read("Liesmich.txt") != instructions(group, title, first, info):
            raise ValueError("Montagehinweise veraltet: " + key)
        drawing = archive.read("Bauplan.pdf")
        if (
            drawing != (dest / (key + "-bauplan.pdf")).read_bytes()
            or bauplan.signature(info, title).encode() not in drawing
        ):
            raise ValueError("Bauplan: " + key)
        pdf = "Schablonen.pdf" in archive.namelist()
        if (
            pdf
            and archive.read("Schablonen.pdf") != (dest / (key + ".pdf")).read_bytes()
        ):
            raise ValueError("Schablonen: " + key)
    url = "dateien/" + key
    title = escape(title)
    size = f"{path.stat().st_size / 1024:.0f} KiB"
    hours, minutes = divmod(round(seconds / 60), 60)
    paper = (
        f'<a href="{url}.pdf" aria-label="A4-Vorlage f&uuml;r {title}">A4-Vorlage</a>'
        if pdf
        else ""
    )
    return (
        (count, grams, seconds),
        f'''<article id="{key}">
<div class="frame"><img src="{url}.png" width="1050" height="700" loading="lazy" alt="{title} in Montagelage"></div>
<h3>{title}</h3>
{bauplan.html(bauplan.resolve(info), key)}
<p class="stats">{count} Teile &middot; ca. {grams:.0f} g PETG &middot; {hours} h {minutes:02} min</p>
{parts}
<div class="actions">
<a class="btn btn-accent" href="{url}-bauplan.pdf" aria-label="Bauplan f&uuml;r {title} (PDF)">Bauplan (PDF)</a>
<a href="{url}.zip" download aria-label="ZIP f&uuml;r {title}, {size}">ZIP &middot; {size}</a>
{paper}
<a href="{url}.glb" download aria-label="3D-Datei f&uuml;r {title}">GLB</a>
</div></article>''',
    )


def suit_totals(records):
    for kind, title in [
        ("chief", "Master Chief"),
        ("spartan", "Spartan Mark VII"),
        ("gebieter", "Gebieter"),
    ]:
        limbs = "gebieter" if kind == "gebieter" else "chief"
        keys = [
            kind + "-helm",
            kind + "-torso",
            limbs + "-arme",
            limbs + "-beine",
            "schuhe",
        ]
        count, grams, seconds = (
            sum(column) for column in zip(*(records[key] for key in keys))
        )
        yield title, count, grams, seconds


def materials(records):
    buffer = io.StringIO()
    writer = csv.writer(buffer, delimiter=";", lineterminator="\n")
    writer.writerow(["Bausatz", "STL", "PETG inkl. Stuetzen (g)", "Druckzeit (s)"])
    for key, (count, grams, seconds) in records.items():
        writer.writerow([key, count, f"{grams:.2f}".replace(".", ","), seconds])
    return buffer.getvalue()


def render(site, write_csv=False):
    if bauplan.PLANS.keys() != {item[0] for group in GROUPS for item in group["items"]}:
        raise ValueError("Bauplaene und Katalog stimmen nicht ueberein")
    sections, links = [], []
    records = {}
    for group in GROUPS:
        key, title = group["id"], escape(group["title"])
        links.append(
            f'<a href="#{key}"><img width="360" height="240" alt="" '
            f'src="dateien/{group["thumb"]}.webp">{escape(group["label"])}</a>'
        )
        cards = []
        for item in group["items"]:
            records[item[0]], html = card(site / "dateien", group, item)
            cards.append(html)
        sections.append(f'''<section id="{key}" aria-labelledby="titel-{key}">
<h2 id="titel-{key}">{title}</h2>
<p>{escape(group["intro"])}</p>
<a href="../anleitungen/{group["guide"]}/">Bauanleitung &middot; {title}</a>
<div class="grid">{chr(10).join(cards)}</div>
</section>''')
    suits = []
    for title, count, grams, seconds in suit_totals(records):
        kg = f"{grams / 1000:.2f}".replace(".", ",")
        suits.append(
            f"<li>{title} &middot; {count} Teile &middot; ca. {kg} kg PETG und {round(seconds / 3600)} h</li>"
        )
    summary = site / "dateien/Material.csv"
    if write_csv:
        summary.write_text(materials(records), encoding="utf-8")
    elif summary.read_text(encoding="utf-8") != materials(records):
        raise ValueError("Material.csv ist veraltet.")
    return Template((HERE / "site.html").read_text(encoding="utf-8")).substitute(
        count=sum(r[0] for r in records.values()),
        kits=len(records),
        suits="".join(suits),
        links="".join(links),
        sections="\n".join(sections),
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--site", type=Path, default=SITE)
    args = parser.parse_args()
    target = args.site / "dateien"
    target.mkdir(parents=True, exist_ok=True)
    for group in GROUPS:
        for item in group["items"]:
            package(args.source, target, group, item)
        thumb = group["thumb"]
        subprocess.run(
            [
                "ffmpeg",
                "-v",
                "error",
                "-y",
                "-threads",
                "1",
                "-i",
                str(target / (thumb + ".png")),
                "-vf",
                "scale=360:240",
                "-quality",
                "83",
                str(target / (thumb + ".webp")),
            ],
            check=True,
        )
    (args.site / "index.html").write_text(
        render(args.site, write_csv=True), encoding="utf-8"
    )
