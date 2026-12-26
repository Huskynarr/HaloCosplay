"""Surface pieces and analogue paint guides with their own flat bonding lands."""

from core import X, box, cyl, join, mirror, prism, profile


def breast(k, style, radius, depth, base, height):
    """Stop the wings short of the split and keep the closure accessible."""
    elite = style == "gebieter"
    vii = style == "spartan"

    def plate(points, offset, thick):
        return profile([(x * radius, base + z * height) for x, z in points], -depth - offset, thick)

    for sign, side in [(1, "l"), (-1, "r")]:
        if elite:
            outlines = [
                [
                    (0.355, 0.57),
                    (0.46, 0.79),
                    (0.62, 0.85),
                    (0.90, 0.90),
                    (0.87, 0.75),
                    (0.72, 0.63),
                    (0.45, 0.48),
                ],
                [
                    (0.35, 0.25),
                    (0.44, 0.41),
                    (0.68, 0.53),
                    (0.80, 0.51),
                    (0.75, 0.38),
                    (0.42, 0.16),
                ],
            ]
            accents = [
                [
                    (0.39, 0.62),
                    (0.56, 0.78),
                    (0.80, 0.84),
                    (0.63, 0.78),
                    (0.52, 0.71),
                    (0.40, 0.56),
                ],
                [(0.39, 0.29), (0.55, 0.41), (0.69, 0.46), (0.57, 0.38), (0.44, 0.25)],
            ]
        else:
            outlines = [
                [
                    (0.355, 0.645),
                    (0.355, 0.82),
                    (0.485, 0.96),
                    (0.705, 0.96),
                    (0.84, 0.80),
                    (0.785, 0.65),
                    (0.58, 0.56),
                    (0.45, 0.56),
                ],
                [
                    (0.35, 0.29),
                    (0.35, 0.47),
                    (0.47, 0.49),
                    (0.75, 0.33),
                    (0.70, 0.20),
                    (0.54, 0.18),
                ],
            ]
            accents = [
                [(0.39, 0.68), (0.42, 0.76), (0.75, 0.87), (0.716, 0.78)],
                [(0.43, 0.32), (0.43, 0.40), (0.67, 0.27), (0.63, 0.24)],
            ]
        for j, (outline, accent) in enumerate(zip(outlines, accents)):
            piece = join(plate(outline, 6, 6), plate(accent, 9, 3.2))
            if not elite and j == 0:
                piece = piece.cut(
                    *[
                        box(
                            (0.57 + 0.047 * i) * radius,
                            -depth - 3,
                            base + 0.805 * height,
                            4,
                            21,
                            0.11 * height,
                        )
                        for i in range(3)
                    ]
                )
            label = ("brust" if j == 0 else "rippe") + "_" + side
            color = (
                ("steel" if j else "silver")
                if elite
                else ("iron" if j else ("slate" if vii else "moss"))
            )
            k.add(
                label,
                mirror(piece, sign),
                color,
                "An der schmalen Innenkante buendig anlegen. Aussen ist Platz fuer einen EVA-Keil.",
                (-90, 0, 0),
            )
            k.patterns.append(
                (
                    label + " / Schnitt und Lackkante",
                    [
                        [(sign * x * radius, z * height) for x, z in line]
                        for line in (outline, accent)
                    ],
                )
            )
    if elite:
        # A recessed silver diamond surrounds a contrasting raised gem on the central plate.
        for sign, side in [(1, "l"), (-1, "r")]:
            detail = plate(
                [
                    (0.018, 0.85),
                    (0.29, 0.64),
                    (0.31, 0.41),
                    (0.07, 0.18),
                    (0.22, 0.44),
                    (0.22, 0.61),
                ],
                7.1,
                2.9,
            )
            # Clear the existing sculpted centre ridge.
            detail = detail.cut(
                *[item[0] for name, item in k.items.items() if name.startswith("chest_v")]
            )
            k.add(
                "ornament_" + side,
                mirror(detail, sign),
                "iron",
                "Dunkler Saum um den Bruststein.",
                (90, 0, 0),
            )


def crown(k, style, a, b, h):
    elite = style == "gebieter"
    # Follow the two sloped planes of the skull, including the break at 94%.
    # The narrowest top flat extends to 0.3536*a either side of the centre.
    width = a * (0.32 if elite else 0.35 if style == "chief" else 0.26)
    back = 1.09 if elite else 1.036
    strip = [
        (-0.96 * b, 0.80 * h),
        (-0.82 * b, 0.94 * h),
        (-0.52 * b, h),
        (-0.06 * b, h),
        (-0.06 * b, back * h),
        (-0.46 * b, (back - 0.012) * h),
        (-0.885 * b, 0.989 * h),
        (-b - 15, 0.837 * h),
        (-b - 15, 0.80 * h),
    ]
    plate = prism([(-width, y, z) for y, z in strip], (width * 2, 0, 0))
    if elite:
        # A shallow centre rib runs toward the rear crest.
        fin = [(-0.86, 0.97), (-0.58, 1.08), (-0.08, 1.13), (-0.08, 1.07), (-0.46, 1.05)]
        rib = prism([(-0.10 * a, y * b, z * h) for y, z in fin], (0.2 * a, 0, 0))
        k.add(
            "stirnkamm",
            join(plate, rib),
            "silver",
            "An beiden Knicken der Stirn anlegen. Die Trennfuge zum Heck bleibt frei.",
            (0, 90, 0),
        )
        for sign, side in [(1, "l"), (-1, "r")]:
            pts = [
                (0.20 * b, 0.67 * h),
                (0.64 * b, 0.66 * h),
                (1.51 * b, 1.055 * h),
                (1.41 * b, 1.07 * h),
                (0.58 * b, 0.91 * h),
                (0.20 * b, 0.75 * h),
            ]
            wing = prism([(a, y, z) for y, z in pts], (7, 0, 0))
            feather = prism(
                [
                    (a + 7, y * b, z * h)
                    for y, z in [(0.31, 0.715), (0.67, 0.723), (1.27, 0.99), (0.58, 0.78)]
                ],
                (4, 0, 0),
            )
            k.add(
                "schwinge_" + side,
                mirror(join(wing, feather), sign),
                "steel",
                "Ueber dem hinteren Ohrmodul, langer Auslauf nach hinten.",
                (0, -90 * sign, 0),
            )
    else:
        # Additional cheek trim below the sight line and illuminated ear insert placeholders.
        for sign, side in [(1, "l"), (-1, "r")]:
            strip = profile(
                [
                    (x * a, z * h)
                    for x, z in [(0.42, 0.32), (0.63, 0.29), (0.65, 0.39), (0.49, 0.39)]
                ],
                -b - 14,
                4,
            )
            # Seat on the outer face of the existing cheek.
            k.add(
                "rahmen_" + side,
                mirror(strip, sign),
                "iron",
                "Dunkle Zierkante aussen auf die Wange.",
                (90, 0, 0),
            )
            lens = cyl((a + 14, 0.43 * b, h * 0.49), 0.091 * b, 4, X)
            k.add(
                "linse_" + side,
                mirror(lens, sign),
                "teal",
                "Dekoscheibe im runden Ohrmodul.",
                (0, -90 * sign, 0),
            )
        # Narrow through slots in the raised crown.
        plate = plate.cut(
            *[box(i * width * 0.45, -b * 0.63, h * 0.90, 4, b * 0.28, h * 0.20) for i in (-1, 0, 1)]
        )
        k.add(
            "scheitel",
            plate,
            "moss" if style == "chief" else "slate",
            "Mittig zwischen Schirm und Scheitel. Hintere Trennfuge offen lassen.",
            (0, 90, 0),
        )
