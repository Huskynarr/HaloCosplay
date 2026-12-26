"""Adjustable open armour panels. Front is -Y, the wearer's left is +X."""

from math import pi
from core import Kit, box, join, loft, profile


def shell(r, d, h, wall, kind, elite, back=False, flare=0):
    """Folded open shell with faceted returns, two strap stations and a raised panel."""

    def section(z, factor, length):
        w = r * factor
        a, b = 0.46 * w, 0.86 * w
        points = [
            (-w, -length),
            (-w, -d * 0.48),
            (-b, -d * 0.80),
            (-a, -d),
            (a, -d),
            (b, -d * 0.80),
            (w, -d * 0.48),
            (w, -length),
        ]
        inner = [
            (x - (wall if x > 0 else -wall) * f, y + t * wall)
            for (x, y), f, t in zip(
                points, [1, 1, 0.76, 0.22, 0.22, 0.76, 1, 1], [0, 0.28, 0.76, 1, 1, 0.76, 0.28, 0]
            )
        ]
        return [(x, y, z) for x, y in points + inner[::-1]]

    body = loft(
        [
            section(0, 0.84, 8),
            section(h * 0.23, 0.99, 5),
            section(h * 0.75, 1, 5),
            section(h, (0.86 if not flare else 1 + flare), 9),
        ]
    )
    # Slots go through both side returns. A short cuff has a single band.
    levels = (0.5,) if h < 112 else (0.265, 0.705)
    slots = [box(0, -d * 0.41, z * h - 10.5, 3 * r, 4, 21) for z in levels]
    body = body.cut(*slots)
    a = 0.34 * r
    if elite:
        border = [
            (0, 0.02),
            (0.58, 0.14),
            (1, 0.42),
            (0.91, 0.78),
            (0.42, 0.93),
            (0, 0.99),
            (-0.42, 0.93),
            (-0.91, 0.78),
            (-1, 0.42),
            (-0.58, 0.14),
        ]
    elif kind == "chest":
        border = [
            (-1, 0.40),
            (-0.66, 0.25),
            (-0.30, 0.22),
            (0, 0.30),
            (0.30, 0.22),
            (0.66, 0.25),
            (1, 0.40),
            (1, 0.80),
            (0.58, 0.90),
            (0, 0.80),
            (-0.58, 0.90),
            (-1, 0.80),
        ]
    else:
        border = [
            (-0.56, 0.045),
            (0.56, 0.045),
            (1, 0.25),
            (1, 0.79),
            (0.62, 0.95),
            (-0.62, 0.95),
            (-1, 0.79),
            (-1, 0.25),
        ]

    # Raised faces are solid at the strap line, with shallow recesses for paint.
    def face(points, offset, depth):
        return profile([(a * x, h * z) for x, z in points], -d - offset, depth)

    raised = face(border, 4.2, 5)
    if elite:
        center = face([(-0.17, 0.23), (0.17, 0.23), (0.50, 0.56), (0, 0.86), (-0.50, 0.56)], 8, 4.5)
        slot = face([(0, 0.40), (0.19, 0.57), (0, 0.77), (-0.19, 0.57)], 9, 3.8)
        body = join(body, raised, center).cut(slot)
    else:
        rib = face(
            [(-0.62, 0.38), (0.62, 0.38), (0.79, 0.48), (0.79, 0.71), (-0.79, 0.71), (-0.79, 0.48)],
            7,
            3.4,
        )
        body = join(body, raised, rib)
        if kind != "chest" or back:
            body = body.cut(
                *[
                    box(0, -d - 6, 0.48 * h + i * 0.067 * h, 1.0 * a, 3.5, min(5, 0.037 * h))
                    for i in range(3)
                ]
            )
    if kind in ("chest", "shoulder", "shin"):
        # Side gills in the angled panels, outside the strap path.
        vents = [
            box(s * 0.651 * r, -0.9 * d, h * (0.42 + 0.052 * j), 0.18 * r, 0.43 * d, 4)
            for s in (-1, 1)
            for j in range(3)
        ]
        body = body.cut(*vents)
    return body.mirror("XZ") if back else body


def plate_pair(k, m, opts, part, r, d, h, bottom, center, elite, both=True):
    for back in [False, True] if both else [False]:
        label = part + ("_h" if back else "_v")
        kind = part.split("_")[0]
        plate = shell(r, d, h, opts["wall"], kind, elite, back, 0.14 if kind == "shoulder" else 0)
        if back and kind == "shin" and elite:
            # Hollow trailing ridge gives the leg a reverse angle without elevating the foot.
            ridge = profile(
                [
                    (-12, 0),
                    (12, 0),
                    (20, h * 0.39),
                    (15, h * 0.66),
                    (10, h),
                    (-10, h),
                    (-15, h * 0.66),
                    (-20, h * 0.39),
                ],
                d + 7,
                2,
            )
            blade = loft(
                [
                    [(-w, y, z), (w, y, z), (w * 0.6, y + t, z), (-w * 0.6, y + t, z)]
                    for w, z, t, y in [
                        (9, 0, 9, d + 8),
                        (14, h * 0.39, 64, d + 8),
                        (10, h, 17, d + 8),
                    ]
                ]
            )
            blade = blade.cut(box(0, d + 40, h * 0.18, 36, 37, h * 0.23))
            plate = join(plate, ridge, blade)
        plate = plate.translate((center, 0, bottom))
        color = ("steel" if back else "silver") if elite else ("olive" if not back else "moss")
        note = ("Hinten" if back else "Vorne") + ". Von unten nach oben. Schlitze fuer 20-mm-Band."
        if kind in ("chest", "belt", "waist"):
            # Print upright on the bottom edge. A horizontal return would need extensive support.
            k.cut(
                label, plate, color, note + " Schnitt bei X 0. Teil 1 rechts am Koerper.", [center]
            )
        elif h > 277:
            k.cut(
                label,
                plate,
                color,
                note + " Querfuge auf der Innenseite mit Textil hinterlegen.",
                [bottom + h * 0.56],
                axis=2,
            )
        else:
            k.add(label, plate, color, note)


def torso(m, opts, style):
    elite = style == "gebieter"
    k = Kit(style + "-torso", STYLE[style] + " / Torso", (0.85, -3, 0.82))
    pad_mm = opts["padding"] + opts["wall"]
    h = m["torso_length"]
    d = m["chest_depth"] / 2 + pad_mm
    plate_pair(k, m, opts, "chest", m["chest_width"] / 2 + pad_mm, d, 0.53 * h, 0.47 * h, 0, elite)
    plate_pair(
        k,
        m,
        opts,
        "waist",
        m["abdomen_width"] / 2 + pad_mm,
        m["abdomen_depth"] / 2 + pad_mm,
        h * 0.205,
        0.24 * h,
        0,
        elite,
    )
    plate_pair(
        k,
        m,
        opts,
        "belt",
        m["hip_width"] / 2 + pad_mm,
        m["hip_depth"] / 2 + pad_mm,
        h * 0.18,
        0.032 * h,
        0,
        elite,
    )
    # Accessory plates land on the large flat central face, bridging no seams.
    if not elite:
        height = min(h * 0.115, 54)
        center = 0.47 * h + 0.55 * 0.53 * h
        w = 0.22 * (m["chest_width"] / 2 + pad_mm)
        if style == "chief":
            for j in range(3):
                pts = [
                    (-0.36, 0.62),
                    (-0.36, 0.86),
                    (0.10, 1),
                    (0.34, 1),
                    (0.34, 0),
                    (0.01, 0),
                    (0.01, 0.74),
                ]
                if j == 2:
                    pts = [
                        (-0.45, 1),
                        (0.45, 1),
                        (0.45, 0.82),
                        (-0.04, 0),
                        (-0.4, 0),
                        (0.05, 0.79),
                        (-0.45, 0.79),
                    ]
                tag = profile(
                    [((0.5 + j + u) * w / 3, center + (v - 0.5) * height) for u, v in pts],
                    -d - 9,
                    2,
                )
                k.add(
                    f"kennung_{j + 1}",
                    tag,
                    "ivory",
                    "Ziffern 117 auf die linke Brust. Auch als Schablone nutzbar.",
                    (90, 0, 0),
                )
        else:
            badge = profile(
                [
                    (5, center + height * 0.4),
                    (w, center + height * 0.4),
                    (w * 0.57, center - height * 0.4),
                ],
                -d - 10,
                3,
            )
            k.add("abzeichen", badge, "gold", "Eigenes Emblem links vorn.", (90, 0, 0))
    from details import breast

    breast(k, style, m["chest_width"] / 2 + pad_mm, d, 0.47 * h, 0.53 * h)
    return k


STYLE = {"gebieter": "Gebieter", "chief": "Mark VI GEN3", "spartan": "Spartan Mark VII"}


def limbs(m, opts, style, arms):
    elite = style == "gebieter"
    key = style + ("-arme" if arms else "-beine")
    k = Kit(key, STYLE[style] + (" / Arme" if arms else " / Beine"), (0.88, -3, 0.68))
    for sign, side in [(1, "l"), (-1, "r")]:

        def val(key):
            return m[key + "_" + side]

        def radius(segment):
            return val(segment + "_circumference") / (2 * pi) + opts["padding"] + opts["wall"]

        def plates(key, r, depth, h, z, both=True):
            plate_pair(k, m, opts, key + "_" + side, r, depth, h, z, center, elite, both)

        if arms:
            fore = val("forearm_length")
            upper = val("upperarm_length")
            a, b = radius("forearm"), radius("upperarm")
            center = sign * max(m["shoulder_width"] / 2, b * 1.6)
            plates("hand", a * 0.84, a * 0.75, 84, 0, False)
            plates("arm", a, a, 0.81 * fore, 110)
            plates("oberarm", b, b, 0.54 * upper, 110 + fore)
            plates("shoulder", b * 1.31, b * 1.33, 0.40 * upper, 110 + fore + 0.59 * upper)
        else:
            shin = val("shin_length")
            thigh = val("thigh_length")
            a, b = radius("calf"), radius("thigh")
            center = sign * max(m["hip_width"] * 0.32, b * 1.12)
            plates("shin", a, a, 0.755 * shin, 0)
            plates("knee", max(a, b * 0.78), b * 0.92, 0.28 * shin, 0.79 * shin, False)
            plates("thigh", b, b, 0.82 * thigh, 1.11 * shin)
    return k
