import json
from pathlib import Path
import struct
import tempfile
import unittest

from tools import suit_clamshell, suit_fit, suit_h2c as h2c


def tetrahedron(x=1):
    a, b, c, d = (0, 0, 0), (x, 0, 0), (0, 1, 0), (0, 0, 1)
    triangles = [(a, c, b), (a, b, d), (a, d, c), (b, c, d)]
    return bytes(80) + struct.pack("<I", 4) + b"".join(
        struct.pack("<12fH", 0, 0, 0, *u, *v, *w, 0) for u, v, w in triangles)


class H2CTests(unittest.TestCase):
    def test_exact_axis_limit_and_mesh_integrity(self):
        self.assertAlmostEqual(h2c.check_mesh(tetrahedron(290))["volume_mm3"], 290 / 6)
        for data in (tetrahedron(291), tetrahedron(-1), tetrahedron(0),
                     bytes(80) + struct.pack("<I", 3) + tetrahedron()[84:-50]):
            with self.assertRaises(ValueError):
                h2c.check_mesh(data)

    def test_volume_comparison_rejects_missing_or_duplicated_half(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            (folder / "armor-chest.stl").write_bytes(tetrahedron(6))
            row = ["sample", 1, 1, 1, 4, 0.5, "test.scad", '{"part":"chest"}']
            h2c.verify_armor([row, row], folder)
            for rows in ([], [row], [row] * 3):
                with self.assertRaises(ValueError):
                    h2c.verify_armor(rows, folder)

    def test_armor_coverage(self):
        plan = list(h2c.armor_jobs())
        self.assertEqual(len(plan), 44)
        self.assertEqual(len(set(key for key, _, _ in plan)), len(plan))
        refs = {p.stem[6:] for p in (h2c.ARMOR.parent / "STL").glob("armor-*.stl")}
        self.assertEqual({args["part"] for _, _, args in plan}, refs)
        for side in "lr":
            for limb in ("thigh", "shin"):
                cuts = {(a["cut_y"], a["cut_z"]) for _, _, a in plan if a["part"] == f"{limb}_{side}"}
                self.assertEqual(cuts, {(-1, -1), (-1, 1), (1, -1), (1, 1)})

    def test_clamshell_demo_splits_between_barrels(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp) / "demo"
            suit_clamshell.export(suit_fit.DEMO_PROFILE, folder, concept=True)
            plan = list(h2c.clamshell_jobs(folder))
            values = json.loads((folder / "Manifest.json").read_text())["parameters"]
            self.assertTrue(all(source.exists() for _, source, _ in plan))
        jobs = {key: args for key, _, args in plan}
        self.assertEqual(len(jobs), len(plan))
        self.assertEqual(len(jobs), 46)
        for side in "lr":
            for section in ("toe", "heel"):
                self.assertEqual(jobs[f"shoe_cover_{side}_{section}"]["shoe_section"], section)
            for name in (f"thigh_{side}_front", f"thigh_{side}_rear", f"shin_{side}_front",
                         f"door_{side}", f"rear_wing_{side}"):
                args = jobs[name + "_lower"]
                cut = args["split_z_mm"]
                self.assertEqual(jobs[name + "_upper"]["split_z_mm"], cut)
                if "segment" in args:
                    thigh = args["segment"] == "thigh"
                    length = values["limbs_mm"][4 if thigh else 6][1]
                    span = length - values["knee_relief_mm"]
                    low = length - span if thigh else 0
                    pitch = values["hinge_knuckle_mm"]
                else:
                    span, low, pitch = values["torso_mm"][2], 0, 2 * values["hinge_knuckle_mm"]
                position = (cut - low) * int(span / pitch) / span
                self.assertAlmostEqual(position, round(position), places=4)
