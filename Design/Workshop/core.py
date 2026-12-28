"""Small B-rep building blocks. All dimensions in mm, Z up, X across the front."""

import csv
import hashlib
import json
import re
from math import cos, sin, radians
from pathlib import Path

import cadquery as cq
import numpy as np
import trimesh

HERE = Path(__file__).resolve().parent
LIMIT = np.array([290, 310, 310])
COLORS = dict(
    iron="38414d",
    graphite="222936",
    rubber="252935",
    slate="637080",
    alloy="a3b2c7",
    ivory="d6d5ca",
    gold="f7af47",
    olive="657246",
    moss="879260",
    teal="53ebf2",
    ice="b7fbff",
    blue="3577ba",
    purple="7449a2",
    violet="ab86d6",
    plum="493965",
    pink="fe5ea8",
    rose="ffb6df",
    silver="aeb8cb",
    steel="7989a9",
    copper="ce895d",
    dark="23202f",
    red="db5b41",
    white="eee9de",
)
X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)


def box(x, y, z, w, d, h, r=0):
    """Centre in XY, lower face at Z. Optional corner radius in XY."""
    q = cq.Workplane("XY").box(w, d, h, centered=(True, True, False))
    if r:
        q = q.edges("|Z").fillet(r)
    return q.val().translate((x, y, z))


def cyl(p, radius, length, axis=Z):
    return cq.Solid.makeCylinder(radius, length, p, axis)


def wire(points):
    return cq.Wire.makePolygon([cq.Vector(*p) for p in points], close=True)


def loft(sections):
    return cq.Solid.makeLoft([wire(s) for s in sections], ruled=True)


def poly(points, z, height, radius=0):
    q = cq.Workplane("XY").polyline(points).close().extrude(height)
    if radius:
        q = q.edges("|Z").fillet(radius)
    return q.val().translate((0, 0, z))


def prism(points, delta):
    return cq.Solid.extrudeLinear(wire(points), [], cq.Vector(*delta))


def profile(points, y, depth):
    return prism([(x, y, z) for x, z in points], (0, depth, 0))


def rot(s, axis, angle, pivot=(0, 0, 0)):
    return s.rotate(pivot, tuple(a + b for a, b in zip(pivot, axis)), angle)


def join(*shapes):
    return shapes[0].fuse(*shapes[1:]).clean() if len(shapes) > 1 else shapes[0]


def mirror(shape, sign, plane="YZ"):
    return shape if sign == 1 else shape.mirror(plane)


def octagon(x, y, w, d, bevel):
    a, b, t = w / 2, d / 2, bevel
    return [
        (x + u, y + v)
        for u, v in (
            (-a + t, -b),
            (a - t, -b),
            (a, -b + t),
            (a, b - t),
            (a - t, b),
            (-a + t, b),
            (-a, b - t),
            (-a, -b + t),
        )
    ]


def pad(x, y, z, w, d, h, bevel=2, inset=1):
    return loft(
        [
            [(u, v, z + k) for u, v in octagon(x, y, w - 2 * s, d - 2 * s, bevel)]
            for k, s in [(0, 0), (h, inset)]
        ]
    )


def radial(n):
    return [(cos(radians(i * 360 / n)), sin(radians(i * 360 / n))) for i in range(n)]


def mesh_of(solid, fine=False):
    if fine:
        # Absolute deflection is important for long, nonplanar ruled panels.
        from OCP.BRepMesh import BRepMesh_IncrementalMesh

        BRepMesh_IncrementalMesh(solid.wrapped, 0.055, False, 0.12, False)
    v, f = solid.tessellate(0.10, 0.16)
    mesh = trimesh.Trimesh(np.array([p.toTuple() for p in v], dtype="f4"), f)
    mesh.update_faces(mesh.nondegenerate_faces(height=1e-7))
    mesh.remove_unreferenced_vertices()
    return mesh


def check_mesh(mesh, name):
    if not mesh.is_volume or mesh.body_count != 1 or min(mesh.area_faces) <= 0:
        raise ValueError(
            f"{name}: STL ungueltig, Koerper {mesh.body_count}, "
            f"geschlossen {mesh.is_watertight}, normal {mesh.is_winding_consistent}"
        )


class Kit:
    def __init__(self, key, title, view=(-1, -3, 1.65), size=1, rigid=False):
        self.key, self.title, self.view = key, title, view
        self.size, self.rigid = size, rigid
        self.items, self.patterns = {}, []

    def add(self, name, shape, color, note, angles=(0, 0, 0)):
        if not re.fullmatch("[a-z][a-z0-9_-]+", name) or name in self.items:
            raise ValueError(name)
        if self.size != 1:
            shape = shape.scale(self.size)
        solids = shape.Solids()
        if len(solids) != 1 or not shape.isValid() or shape.Volume() <= 0.01:
            raise ValueError(f"{self.key}/{name}: {len(solids)} Koerper, gueltig {shape.isValid()}")
        self.items[name] = (solids[0], COLORS[color], note, angles)

    def cut(self, name, shape, color, note, cuts, axis=0, angles=(0, 0, 0), fork=False):
        """Divide one body on explicit joint planes. Reject lost or disconnected pieces."""
        planes = [-4000, *cuts, 4000]
        if sorted(planes) != planes:
            raise ValueError(name)
        total = 0
        for i, (start, end) in enumerate(zip(planes, planes[1:])):
            origin, sides = [-4000] * 3, [8000] * 3
            origin[axis], sides[axis] = start, end - start
            piece = shape.intersect(cq.Solid.makeBox(*sides, origin)).clean()
            total += piece.Volume()
            if fork and i:
                arms = sorted(piece.Solids(), key=lambda s: s.Center().y)
                if len(arms) != 2:
                    raise ValueError(f"{name}: zwei Gabelarme erwartet")
                for arm, suffix in zip(arms, ("u", "o")):
                    self.add(f"{name}_{i + 1}{suffix}", arm, color, note, angles)
            else:
                self.add(f"{name}_{i + 1}", piece, color, note, angles)
        if not np.isclose(total, shape.Volume(), rtol=1e-5):
            raise ValueError(f"{name}: Volumenverlust beim Teilen")

    def export(self, out):
        folder = out / self.key
        (folder / "STL").mkdir(parents=True, exist_ok=True)
        assembly = cq.Assembly(name=self.key)
        records, meshes = [], {}
        for name, (s, color, note, angles) in self.items.items():
            assembly.add(s, name=name, color=cq.Color(*(v / 255 for v in bytes.fromhex(color))))
            mesh = mesh_of(s, "-" in self.key)
            check_mesh(mesh, name)
            meshes[name] = mesh.copy()
            if abs(mesh.volume / s.Volume() - 1) > 0.012:
                raise ValueError(
                    f"{name}: STL-Volumen {mesh.volume} weicht mehr als 1,2 % vom CAD {s.Volume()} ab"
                )
            transform = trimesh.transformations.euler_matrix(*np.radians(angles))
            mesh.apply_transform(transform)
            transform[:3, 3] = -mesh.bounds[0]
            mesh.apply_translation(transform[:3, 3])
            if (mesh.extents > LIMIT + 1e-4).any():
                raise ValueError(f"{name} ueberschreitet H2C-Arbeitsmass {mesh.extents}")
            path = folder / "STL" / (name + ".stl")
            path.write_bytes(mesh.export(file_type="stl"))
            check_mesh(trimesh.load_mesh(path), name)
            records.append(
                dict(
                    name=name,
                    color=color,
                    note=note,
                    size=np.round(mesh.extents, 3).tolist(),
                    volume=round(mesh.volume / 1000, 3),
                    triangles=len(mesh.faces),
                    sha256=hashlib.sha256(path.read_bytes()).hexdigest(),
                    placement=np.linalg.inv(transform).round(8).tolist(),
                )
            )
        contacts = check_assembly(meshes, self.items, self.rigid)
        step = folder / (self.key + ".step")
        assembly.export(str(step), write_pcurves=False)
        rebuilt = cq.importers.importStep(str(step)).val()
        if len(rebuilt.Solids()) != len(records) or not rebuilt.isValid():
            raise ValueError(f"{self.key}: STEP-Reimport fehlgeschlagen")
        info = dict(
            key=self.key,
            title=self.title,
            view=self.view,
            parts=records,
            contacts=contacts,
            units="mm",
            hardware_tested=False,
        )
        (folder / "Montage.json").write_text(json.dumps(info, indent=2) + "\n")
        with (folder / "Teile.csv").open("w", newline="") as f:
            writer = csv.writer(f, delimiter=";")
            writer.writerow(["Datei", "X mm", "Y mm", "Z mm", "CAD cm3", "Montage", "SHA256"])
            for row in records:
                writer.writerow(
                    [row["name"] + ".stl", *row["size"], row["volume"], row["note"], row["sha256"]]
                )
        if self.patterns:
            from paper import templates

            templates(folder, self.patterns)
        elif self.key.endswith(("-arme", "-beine")):
            from paper import fit_checks

            fit_checks(folder)
        print(f"{self.key}: {len(records)} STL, {len(contacts)} Kontaktpaare", flush=True)


def check_assembly(meshes, items, rigid):
    """Check all box candidates on the original B-reps, including seams between cuts."""
    import networkx as nx

    graph = nx.Graph()
    errors = []
    graph.add_nodes_from(items)
    for i, (a, m) in enumerate(meshes.items()):
        for b, n in list(meshes.items())[:i]:
            overlap = np.minimum(m.bounds[1], n.bounds[1]) - np.maximum(m.bounds[0], n.bounds[0])
            if min(overlap) < -0.01:
                continue
            first, second = items[a][0], items[b][0]
            if min(overlap) > 0.001:
                volume = first.intersect(second).Volume()
                if volume > 0.01:
                    errors.append(f"{a} kollidiert mit {b}: {volume:.3f} mm3")
            if first.distance(second) < 1e-5:
                graph.add_edge(a, b)
    if errors:
        raise ValueError(errors)
    if rigid and not nx.is_connected(graph):
        raise ValueError(f"Unverbundene Gruppen: {list(nx.connected_components(graph))}")
    return list(graph.edges)
