"""Audit the published CAD kits on a runner without installing Open CASCADE."""

import json
import struct
import unittest
from zipfile import ZipFile

from Design.Workshop import pack
from tools.suit_assets import inspect_stl

FILES = pack.SITE / "dateien"
ITEMS = [item[0] for group in pack.GROUPS for item in group["items"]]


class WorkshopTest(unittest.TestCase):
    def test_catalog(self):
        self.assertEqual(len(set(ITEMS)), len(ITEMS))
        self.assertEqual(set(ITEMS), {p.stem for p in FILES.glob("*.zip")})
        self.assertEqual(
            json.loads((pack.HERE / "Demo.json").read_text()),
            json.loads(
                (pack.HERE.parent / "Parametric/Profiles/Demo.json").read_text()
            )["measurements_mm"],
        )
        self.assertEqual(
            pack.render(pack.SITE),
            (pack.SITE / "index.html").read_text(encoding="utf-8"),
        )

    def test_files(self):
        for key in ITEMS:
            with self.subTest(model=key), ZipFile(FILES / (key + ".zip")) as archive:
                model = json.loads(archive.read("Montage.json"))
                names = {p["name"] for p in model["parts"]}
                expected = {
                    "Bauplan.pdf",
                    "Liesmich.txt",
                    "Montage.json",
                    "Teile.csv",
                    "H2C.csv",
                    key + ".step",
                }
                expected.update("STL/" + name + ".stl" for name in names)
                if key not in ("probe", "ghost", "warthog"):
                    expected.add("Schablonen.pdf")
                    pdf = archive.read("Schablonen.pdf")
                    self.assertTrue(pdf.startswith(b"%PDF-"))
                    self.assertGreater(pdf.count(b"/MediaBox"), 0)
                    self.assertEqual(
                        pdf.count(b"/MediaBox"),
                        pdf.count(b"/MediaBox [ 0 0 595.2756 841.8898 "),
                    )
                self.assertCountEqual(expected, archive.namelist())
                step = archive.read(key + ".step")
                self.assertTrue(step.startswith(b"ISO-10303-21;"))
                self.assertTrue(step.rstrip().endswith(b"END-ISO-10303-21;"))
                self.assertEqual(step.count(b"MANIFOLD_SOLID_BREP("), len(names))
                image = (FILES / (key + ".png")).read_bytes()
                self.assertEqual(struct.unpack_from(">2I", image, 16), (1050, 700))
                glb = (FILES / (key + ".glb")).read_bytes()
                tag, v, size, length, kind = struct.unpack_from("<4sIII4s", glb)
                self.assertEqual((tag, v, size, kind), (b"glTF", 2, len(glb), b"JSON"))
                meta = json.loads(glb[20 : 20 + length])
                self.assertCountEqual(names, [m["name"] for m in meta["meshes"]])

    def test_plans_match_every_exported_part(self):
        self.assertCountEqual(pack.bauplan.PLANS, ITEMS)
        self.assertCountEqual(
            [p.name for p in FILES.glob("*-bauplan.pdf")],
            [key + "-bauplan.pdf" for key in ITEMS],
        )
        for key in ITEMS:
            with self.subTest(model=key), ZipFile(FILES / (key + ".zip")) as archive:
                model = json.loads(archive.read("Montage.json"))
                material, start, steps = pack.bauplan.resolve(model)
                names = [name for _, parts, *_ in steps for name in parts]
                self.assertCountEqual(names, [p["name"] for p in model["parts"]])
                guide = archive.read("Liesmich.txt").decode("utf-8")
                self.assertIn(material, guide)
                self.assertIn(start, guide)
                for heading, parts, action, check, _ in steps:
                    for text in (
                        heading,
                        action,
                        check,
                        *(name + ".stl" for name in parts),
                    ):
                        self.assertIn(text, guide)
                pdf = archive.read("Bauplan.pdf")
                self.assertEqual(pdf, (FILES / (key + "-bauplan.pdf")).read_bytes())
                self.assertTrue(pdf.startswith(b"%PDF-"))
                pages = (len(steps) + 1) // 2
                self.assertEqual(
                    pdf.count(b"/MediaBox [ 0 0 595.2756 841.8898 "), pages
                )
                self.assertEqual(pdf.count(b"/Subtype /Image"), len(steps))

    def test_plan_rejects_missing_or_unused_geometry(self):
        with ZipFile(FILES / "probe.zip") as archive:
            model = json.loads(archive.read("Montage.json"))
        for parts in (model["parts"][1:], model["parts"] + [{"name": "extra"}]):
            with self.assertRaises(ValueError):
                pack.bauplan.resolve({**model, "parts": parts})

    def test_reject_foreign_slicer_record(self):
        with ZipFile(FILES / "ghost.zip") as archive:
            rows = archive.read("H2C.csv")
            digest = json.loads(archive.read("Montage.json"))["parts"][0]["sha256"]
            wrong = rows.replace(digest.encode(), b"0" * 64)
            with self.assertRaises(ValueError):
                pack.evaluate(
                    lambda name: wrong if name == "H2C.csv" else archive.read(name),
                    "ghost",
                )

    def test_shared_limbs_once(self):
        totals = list(pack.suit_totals({key: (1, 1, 1) for key in ITEMS}))
        self.assertEqual([row[1:] for row in totals], [(5, 5, 5)] * 3)

    def test_stl(self):
        for key in ITEMS:
            with ZipFile(FILES / (key + ".zip")) as archive:
                for part in json.loads(archive.read("Montage.json"))["parts"]:
                    with self.subTest(model=key, part=part["name"]):
                        data = archive.read("STL/" + part["name"] + ".stl")
                        mesh = inspect_stl(data, 1)
                        self.assertTrue(mesh["edge_checks_complete"])
                        for got, expected in zip(mesh["size_mm"], part["size"]):
                            self.assertAlmostEqual(got, expected, delta=0.001)


if __name__ == "__main__":
    unittest.main()
