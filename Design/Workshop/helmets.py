"""Two open helmet halves plus removable light-detail patterns, not protective equipment."""

from core import Kit, X, Z, box, cyl, join, loft, mirror, octagon, poly, profile, rot
from armor import STYLE


def helmet(m, opts, style):
    elite = style == "gebieter"
    vii = style == "spartan"
    k = Kit(style + "-helm", STYLE[style] + " / Kopf", (0.95, -2, 0.6), rigid=True)
    t = opts["wall"]
    a = m["head_width"] / 2 + opts["padding"] + t
    b = m["head_depth"] / 2 + opts["padding"] + t
    h = m["head_height"] + opts["padding"] + t
    ch = 0.32 * a

    # The upper crown closes at z=h. The lower edge remains open.
    def ring(inset, z, taper):
        width = a * taper - inset
        return [
            (x, y, z)
            for x, y in octagon(0, 0, width * 2, (b * taper - inset) * 2, ch * taper - inset * 0.58)
        ]

    outer = loft(
        [
            ring(0, 0, 0.91),
            ring(0, 0.15 * h, 1),
            ring(0, 0.76 * h, 1),
            ring(0, 0.94 * h, 0.82),
            ring(0, h, 0.52),
        ]
    )
    inner = loft(
        [
            ring(t, -1, 0.91),
            ring(t, 0.15 * h, 1),
            ring(t, 0.76 * h - t * 0.42, 1),
            ring(t, 0.94 * h - t * 0.77, 0.82),
            ring(t, h - t, 0.52),
        ]
    )
    skull = outer.cut(inner)
    if elite:
        visor = [
            (-1.06, 0.53),
            (-0.58, 0.44),
            (-0.25, 0.44),
            (0, 0.48),
            (0.25, 0.44),
            (0.58, 0.44),
            (1.06, 0.53),
            (1.06, 0.69),
            (0.49, 0.65),
            (0, 0.60),
            (-0.49, 0.65),
            (-1.06, 0.69),
        ]
    elif vii:
        visor = [
            (-1.04, 0.55),
            (-0.76, 0.55),
            (-0.48, 0.41),
            (0.48, 0.41),
            (0.76, 0.55),
            (1.04, 0.55),
            (1.04, 0.68),
            (0.52, 0.72),
            (-0.52, 0.72),
            (-1.04, 0.68),
        ]
    else:
        visor = [
            (-1.05, 0.48),
            (-0.68, 0.48),
            (-0.42, 0.395),
            (0.42, 0.395),
            (0.68, 0.48),
            (1.05, 0.48),
            (1.05, 0.66),
            (0.66, 0.72),
            (-0.66, 0.72),
            (-1.05, 0.66),
        ]
    opening = [(x * a, z * h) for x, z in visor]
    skull = skull.cut(profile(opening, -b - 5, 0.61 * b))
    k.patterns.append((k.title + " / Sichtausschnitt, Projektion von vorn", [opening]))
    for z in (0.19, 0.58):
        skull = skull.cut(*[box(0, y, z * h, a * 3, 4, 21) for y in (-16, 16)])
    if elite:
        slit = [
            (-0.25 * a, -1),
            (0.25 * a, -1),
            (0.27 * a, h * 0.36),
            (0, h * 0.395),
            (-0.27 * a, h * 0.36),
        ]
        skull = skull.cut(profile(slit, -b - 4, b * 0.55))
    else:
        for i in range(-2, 3):
            skull = skull.cut(box(i * 9, -b, h * 0.18, 4, 32, h * 0.096))
    # The long longitudinal saw cut allows the two halves to open independently.
    for sign, side in [(-1, "vorne"), (1, "hinten")]:
        half = skull.intersect(box(0, sign * b, -1, a * 3, 2 * b, h + 2)).clean()
        k.add(
            "helm_" + side,
            half,
            "steel" if elite else "olive",
            "Schnitt an der Ohrlinie. Schlaufen getrennt durch die Schlitze ziehen.",
            (-90 * sign, 0, 0),
        )
    if elite:
        # Three faceted vanes build the swept crest, supported on the rear crown only.
        ridge = profile(
            [
                (-2, h),
                (b * 0.47, h),
                (b * 0.91, h + 42),
                (b * 1.24, h + 61),
                (b * 1.19, h + 67),
                (b * 0.45, h + 59),
                (0, h + 19),
            ],
            -15,
            30,
        )
        ridge = rot(ridge, Z, 90).translate((0, 2, 0))
        k.add(
            "kamm", ridge, "silver", "Nur auf der hinteren Haelfte. Spitze nach hinten.", (0, 90, 0)
        )
        for sign, side in [(-1, "r"), (1, "l")]:
            # Four separate blunt mandibles, deliberately outside the mouth window.
            for upper in [True, False]:
                code = "oben" if upper else "unten"
                stations = (
                    [
                        (0, 0.49, 0.365, 0.13, 0.06),
                        (35, 0.72, 0.36, 0.15, 0.058),
                        (74, 0.55, 0.31, 0.11, 0.047),
                        (108, 0.21, 0.286, 0.055, 0.022),
                    ]
                    if upper
                    else [
                        (0, 0.46, 0.209, 0.13, 0.054),
                        (35, 0.48, 0.166, 0.14, 0.062),
                        (80, 0.38, 0.14, 0.09, 0.049),
                        (109, 0.11, 0.208, 0.056, 0.019),
                    ]
                )
                jaw = loft(
                    [
                        [
                            (x, -b - forward, z)
                            for x, z in octagon(cx * a, cz * h, 2 * rx * a, 2 * rz * h, 3)
                        ]
                        for forward, cx, cz, rx, rz in stations
                    ]
                )
                k.add(
                    f"kiefer_{code}_{side}",
                    mirror(jaw, sign),
                    "silver" if upper else "steel",
                    "Breite Wurzel auf die Front. Am getragenen Kopf erst leichte EVA-Muster verwenden.",
                    (-90, 0, 0),
                )
        brow = profile(
            [
                (-0.63 * a, 0.75 * h),
                (-0.61 * a, 0.69 * h),
                (0, 0.615 * h),
                (0.61 * a, 0.69 * h),
                (0.63 * a, 0.75 * h),
                (0, 0.775 * h),
            ],
            -b - 12,
            12,
        )
        k.add("stirn", brow, "silver", "Oberhalb der Augen auf die Stirn legen.", (90, 0, 0))
    else:
        # Deep peaked brim, raised centre piece and recessed breathing slots.
        brim = poly(
            [
                (-0.68 * a, -b),
                (0.68 * a, -b),
                (0.76 * a, -b - 13),
                (0.44 * a, -b - 27),
                (-0.44 * a, -b - 27),
                (-0.76 * a, -b - 13),
            ],
            h * 0.727,
            9,
            2,
        )
        k.add("schirm", brim, "moss", "Gerade Kante auf die Stirn. Augenlinie mit Papier pruefen.")
        mouth = profile(
            [
                (-0.31 * a, h * 0.15),
                (-0.43 * a, 0.28 * h),
                (-0.28 * a, 0.36 * h),
                (0.28 * a, 0.36 * h),
                (0.43 * a, 0.28 * h),
                (0.31 * a, 0.15 * h),
            ],
            -b - 20,
            20,
        )
        mouth = mouth.cut(*[box(i * 9, -b - 10, 0.18 * h, 4, 30, 0.096 * h) for i in range(-2, 3)])
        k.add("kinn", mouth, "graphite", "Schlitze mit der Front zur Deckung bringen.", (90, 0, 0))
        for sign, side in [(-1, "r"), (1, "l")]:
            cheek = profile(
                [
                    (0.48 * a, 0.17 * h),
                    (0.64 * a, 0.22 * h),
                    (0.85 * a, 0.37 * h),
                    (0.77 * a, 0.43 * h),
                    (0.52 * a, 0.36 * h),
                ],
                -b - 10,
                10,
            )
            k.add(
                "wange_" + side,
                mirror(cheek, sign),
                "moss",
                "Neben das Kinn, breite Kante oben.",
                (90, 0, 0),
            )
    # Rear ear housings do not straddle the separation seam.
    for sign, side in [(-1, "r"), (1, "l")]:
        ear = join(
            box(a + 6, 0.43 * b, h * 0.35, 12, 0.46 * b, 0.29 * h, 4),
            cyl((a + 12, 0.43 * b, h * 0.49), 0.17 * b, 5, X),
        )
        ear = ear.cut(cyl((a + 14, 0.43 * b, h * 0.49), 0.11 * b, 6, X))
        k.add(
            "schlaefe_" + side,
            mirror(ear, sign),
            "slate" if not elite else "silver",
            "Seitlich hinten, ringfoermige Vertiefung aussen.",
            (0, -90 * sign, 0),
        )
    from details import crown

    crown(k, style, a, b, h)
    return k
