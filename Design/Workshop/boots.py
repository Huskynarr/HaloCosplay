"""Open soles, separate toe and heel, removable decorative tab. No load-bearing magnets."""

from core import Kit, X, box, cyl, join, loft, octagon, pad, poly, rot


def pocket(diameter, thickness):
    # The unperforated floor is the contact side. The lid faces away from the mate.
    w, d = diameter + 20, diameter + 11
    h = thickness + 1.6
    base = box(0, 0, 0, w, d, h, 4).cut(cyl((0, 0, 1.3), diameter / 2 + 0.24, h))
    lid = box(0, 0, h, w, d, 1.6, 4)
    stitch = [
        cyl((sx * (w / 2 - 4), sy * (d / 2 - 4), -1), 1.3, h + 4)
        for sx in (-1, 1)
        for sy in (-1, 1)
    ]
    return base.cut(*stitch), lid.cut(*stitch), h + 1.6


def boots(m, options):
    k = Kit("schuhe", "Schuhabdeckungen und Zierlaschen", (0.7, -3, 2.4))
    body, lid, h = pocket(options["magnet_d"], options["magnet_h"])
    gap = options["shoe_gap"]
    for side, sign in [("l", 1), ("r", -1)]:
        w = m["boot_width_" + side] + 2 * gap
        length = m["boot_length_" + side]
        center = sign * (w / 2 + 47)
        height = options["toe_height_" + side]
        front = -length / 2 - gap - 3
        depth = length * 0.245

        # The curved top does not span the flex zone at the ball.
        def section(y, half, top, z, chamfer):
            return [
                (x, y, v)
                for x, v in [
                    (-half, z),
                    (-half, top - chamfer),
                    (-half + chamfer, top),
                    (half - chamfer, top),
                    (half, top - chamfer),
                    (half, z),
                ]
            ]

        a = w / 2 + 3
        toe = loft(
            [section(front, a - 8, height, 18, 17), section(front + depth, a, height, 18, 17)]
        )
        inner = loft(
            [
                section(front + 3, a - 10, height - 3, 12, 15.5),
                section(front + depth + 1, a - 3, height - 3, 12, 15.5),
            ]
        )
        toe = toe.cut(inner)
        strap_y = front + depth - 17
        toe = toe.cut(box(0, strap_y, 29, 2 * w, 21, 4))
        toe = join(toe, pad(0, front + 12, height, w * 0.54, 16, 5, 3, 2))
        k.add(
            "kappe_" + side,
            toe.translate((center, 0, 0)),
            "olive",
            "Kante mit Steg nach vorn. Seitenschlitze fuer einen 20-mm-Riemen ueber dem Schuh.",
            (90, 0, 0),
        )
        # Open U at the heel, with strap slots for attachment above the sole.
        y = length / 2 + gap
        shell = poly(
            [
                (-a, y - 60),
                (-a, y - 13),
                (-a + 16, y + 3),
                (a - 16, y + 3),
                (a, y - 13),
                (a, y - 60),
                (a - 3, y - 60),
                (a - 3, y - 14),
                (a - 17, y),
                (-a + 17, y),
                (-a + 3, y - 14),
                (-a + 3, y - 60),
            ],
            18,
            68,
        )
        shell = shell.cut(box(0, y - 48, 39, 2 * w, 4, 22))
        shell = join(shell, *[box(0, y + 4, 29 + j * 17, w * 0.60, 4, 9, 1) for j in range(3)])
        k.add(
            "ferse_" + side,
            shell.translate((center, 0, 0)),
            "iron",
            "Drei Rippen nach hinten. Textile Schlaufen zum Schnuerbereich.",
        )
        # Two sealed inserts meet above the cap. A fabric hinge retains the tab independently.
        tab_y = front + depth - 23
        for code, shape, finish in [("tasche", body, "slate"), ("deckel", lid, "steel")]:
            for n in [0, 1]:
                placed = shape if n else rot(shape, X, 180)
                k.add(
                    f"{code}_{side}{n}",
                    placed.translate((center, tab_y, height + h + n * 0.6)),
                    finish,
                    "0 auf der Kappe, 1 unter der Lasche. Deckel nach aussen. Erst auf Stoff sichern.",
                    (0, 0, 0) if n else (180, 0, 0),
                )
        tab = poly(octagon(0, 0, w * 0.66, 34, 8), 0, 3)
        tab = join(tab, pad(0, 0, 3, w * 0.43, 24, 4, 5, 2))
        tab = tab.cut(*[box(s * (w * 0.33 - 8), 0, -1, 4, 17, 8, 1) for s in (-1, 1)])
        k.add(
            "lasche_" + side,
            tab.translate((center, tab_y, height + 2 * h + 0.6)),
            "moss",
            "In der Mitte ueber den Taschen. Mit 15-mm-Textilband dauerhaft an einer Seite sichern.",
        )
        k.patterns.extend(
            [
                (
                    "Schuh " + side + " / Lasche und Schlitze",
                    [octagon(0, 0, w * 0.66, 34, 8)]
                    + [octagon(s * (w * 0.33 - 8), 0, 4, 17, 0.5) for s in (-1, 1)],
                ),
                (
                    "Schuh " + side + " / Draufsicht, Freiraum zwischen Kappe und Ferse",
                    [
                        [(-a + 8, front), (a - 8, front), (a, front + depth), (-a, front + depth)],
                        [
                            (-a, y - 60),
                            (-a, y - 13),
                            (-a + 16, y + 3),
                            (a - 16, y + 3),
                            (a, y - 13),
                            (a, y - 60),
                        ],
                    ],
                ),
            ]
        )
    return k


def coupon(options):
    k = Kit("probe", "Magnettasche und Gurtprobe", (-1, -2, 2))
    base, lid, h = pocket(options["magnet_d"], options["magnet_h"])
    k.add("probe_tasche", base, "iron", "Lochbild am Stoff markieren. Boden 1,3 mm.")
    k.add(
        "probe_deckel",
        lid.translate((0, 0, 8)),
        "steel",
        "Trocken auflegen. Vier Nahtloecher fluchten.",
    )
    strip = box(0, 36, 0, 90, 30, 3, 5).cut(
        *[box(x, 36, -1, 4, n, 6, 1) for x, n in [(-30, 16), (0, 21), (30, 26)]]
    )
    k.add("probe_gurt", strip, "moss", "Bandbreiten 15, 20 und 25 mm von links nach rechts.")
    return k
