#!/usr/bin/env python3
"""Render every ASCII or binary STL of a directory as an overview grid; requires matplotlib/numpy.

Beispiele:
  python3 Design/Armor/RenderPreview.py --stl-dir Design/Armor/STL \
      --output Design/Armor/Preview.png --title "MJOLNIR / R\xdcSTUNGSSCHALEN"
  python3 Design/Armor/RenderPreview.py --stl-dir Design/Props/CortanaChip/STL \
      --output Design/Props/CortanaChip/Preview.png --title "CORTANA-CHIP" --columns 2
"""
import argparse
import math
from pathlib import Path

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

BACKGROUND, MUTED, TEXT, ACCENT = '#101923', '#96adbb', '#e7f0f4', '#edbb5f'
COLOR = np.array([.47, .58, .40])
ELEVATION, AZIMUTH = 24, -58


def load(path):
    data = path.read_bytes()
    count = int.from_bytes(data[80:84], 'little')
    if len(data) == 84 + 50 * count:
        # Each facet has a 12-byte normal, three vertices and a 2-byte attribute.
        faces = np.ndarray((count, 3, 3), dtype='<f4', buffer=data, offset=96,
                           strides=(50, 12, 4)).astype(float) if count else []
    else:
        vertices = [list(map(float, line.split()[1:])) for line in data.decode('ascii').splitlines()
                    if line.lstrip().startswith('vertex ')]
        faces = np.asarray(vertices).reshape((-1, 3, 3))
    if not len(faces):
        raise ValueError('Empty STL: ' + str(path))
    return faces


def render(faces, azimuth, size=560):
    """Orthographic view with a per-pixel depth test for thin, overlapping walls."""
    elevation, angle = np.deg2rad(ELEVATION), np.deg2rad(azimuth)
    view = np.array([np.cos(elevation)*np.cos(angle), np.cos(elevation)*np.sin(angle), np.sin(elevation)])
    right = np.array([-np.sin(angle), np.cos(angle), 0])
    up = np.cross(view, right)
    projected = faces @ np.column_stack((right, up, view))
    low, high = projected.min(axis=(0, 1)), projected.max(axis=(0, 1))
    projected -= (low+high)/2
    projected *= 0.94*size / max((high-low)[:2])
    projected[:, :, :2] += size/2
    normals = np.cross(faces[:, 1]-faces[:, 0], faces[:, 2]-faces[:, 0])
    light = view + 0.85*up - 0.6*right
    light /= np.linalg.norm(light)
    depth = np.full((size, size), -np.inf)
    pixels = np.zeros((size, size, 4))
    for (a, b, c), normal in zip(projected, normals):
        if normal @ view <= 0:
            continue
        lo = np.ceil(np.minimum(np.minimum(a, b), c)[:2]).astype(int)
        hi = np.floor(np.maximum(np.maximum(a, b), c)[:2]).astype(int) + 1
        if np.any(hi <= lo):
            continue
        region = np.s_[lo[1]:hi[1], lo[0]:hi[0]]
        y, x = np.ogrid[region]
        x, y = x-a[0], y-a[1]
        ab, ac = b-a, c-a
        det = ab[0]*ac[1] - ab[1]*ac[0]
        if det <= 1e-10:
            continue
        u = (x*ac[1] - y*ac[0])/det
        v = (y*ab[0] - x*ab[1])/det
        z = a[2] + u*ab[2] + v*ac[2]
        visible = (u >= -1e-8) & (v >= -1e-8) & (u+v <= 1+1e-8) & (z > depth[region])
        depth[region][visible] = z[visible]
        shade = 0.4 + 0.8*max(0, normal @ light / np.linalg.norm(normal))
        pixels[region][visible] = [*(shade*COLOR), 1]
    return pixels


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--stl-dir', required=True, type=Path)
    parser.add_argument('--output', required=True, type=Path)
    parser.add_argument('--title', default='MJOLNIR / R\xdcSTUNGSSCHALEN')
    parser.add_argument('--columns', type=int, default=6)
    args = parser.parse_args()
    files = sorted(args.stl_dir.glob('*.stl'))
    if not files:
        raise SystemExit('No STL files in ' + str(args.stl_dir))
    columns = max(1, min(args.columns, len(files)))
    rows = math.ceil(len(files) / columns)
    fig = plt.figure(figsize=(3.2 * columns, 3.6 * rows + 1.6), facecolor=BACKGROUND)
    head = 1.1 / fig.get_figheight()
    foot = .5 / fig.get_figheight()
    fig.text(.03, 1 - head * .5, args.title, color=TEXT, size=22, weight='bold', va='center')
    fig.text(.97, 1 - head * .5, 'KONSTRUKTIONSMODELL / KEINE PASSFREIGABE', color=ACCENT, size=9,
             ha='right', va='center')
    fig.text(.03, foot * .4, f'{len(files)} Teile aus {args.stl_dir.as_posix()}  |  '
             'Ansichten haben unterschiedliche Ma\xdfst\xe4be', color=MUTED, size=9)
    cell_w = .94 / columns
    cell_h = (1 - head - foot) / rows
    for index, path in enumerate(files):
        faces = load(path)
        angle = -AZIMUTH if path.name.startswith('armor-') and path.stem != 'armor-back' else AZIMUTH
        span = np.ptp(faces.reshape((-1, 3)), axis=0)
        row, col = divmod(index, columns)
        x = .03 + col * cell_w
        y = 1 - head - (row + 1) * cell_h
        ax = fig.add_axes([x, y + cell_h * .12, cell_w, cell_h * .76], facecolor=BACKGROUND)
        ax.imshow(render(faces, angle), origin='lower', interpolation='lanczos')
        ax.set_axis_off()
        fig.text(x + .008, y + cell_h * .92, f'{index + 1:02d}  {path.stem.upper()}', color=TEXT, size=9.5,
                 weight='bold')
        fig.text(x + .008, y + cell_h * .05, ' x '.join(f'{value:.0f}' for value in span) + ' mm',
                 color=MUTED, size=8)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(args.output, dpi=110, facecolor=BACKGROUND)
    plt.close(fig)


if __name__ == '__main__':
    main()
