"""Non-riding table models. Nose points towards negative X, wheel axes along Y."""

from math import sin, cos, radians
from core import Kit, X, Y, Z, box, cyl, join, loft, mirror, pad, poly, profile, rot


def ghost(width=250):
    k = Kit("ghost", "Covenant Type-32 Ghost", (-2.4, -1.7, 1.35), width / 250, True)
    k.add(
        "sockel",
        join(pad(7, 0, 0, 114, 106, 5, 16, 3), pad(7, 0, 5, 68, 46, 16, 9, 5)),
        "graphite",
        "Mitte bei X 7. Schmale Seite zur Nase.",
    )
    # The centre spine and the two wing roots meet on planar Y faces.
    hull = poly(
        [
            (-88, -8),
            (-60, -22),
            (-45, -26),
            (34, -26),
            (86, -12),
            (95, 0),
            (86, 12),
            (34, 26),
            (-45, 26),
            (-60, 22),
            (-88, 8),
        ],
        21,
        13,
        3,
    )
    spine = join(hull, pad(-19, 0, 34, 81, 46, 11, 8, 4))
    k.add("rumpf", spine, "plum", "Breites Ende vorn. Unterseite mittig auf den Sockel setzen.")
    # A saddle with a lowered seat, back rest and an arched nacelle ahead.
    k.add(
        "sattel",
        profile(
            [(23, 34), (68, 34), (78, 55), (69, 58), (60, 42), (36, 41), (28, 46), (23, 45)],
            -10,
            20,
        ),
        "iron",
        "Sitz zwischen Frontaufbau und Heckwulst.",
        (90, 0, 0),
    )
    cowling = loft(
        [
            [(x, y, z) for y, z in [(-d, 45), (-d, h - 5), (-b, h), (b, h), (d, h - 5), (d, 45)]]
            for x, d, b, h in [
                (-52, 10, 5, 52),
                (-35, 17, 9, 67),
                (-13, 18, 9, 72),
                (5, 14, 7, 67),
                (14, 8, 4, 56),
            ]
        ]
    )
    cowling = cowling.cut(*[box(x, 0, 63, 2.4, 46, 15) for x in (-19, -12, -5)])
    k.add("haube", cowling, "purple", "Drei Rippen vor dem Sattel. Basis auf Z 45.")
    for sign, side in [(-1, "a"), (1, "b")]:

        def part(name, solid, color, note, angles=(0, 0, 0)):
            k.add(name + "_" + side, mirror(solid, sign, "XZ"), color, note, angles)

        root = loft(
            [
                [(x, y, z) for x, z in [(a, 21), (b, 21), (b - 6, 34), (a + 7, 34)]]
                for y, a, b in [(26, -42, 30), (45, -47, 22), (68, -58, 17)]
            ]
        )
        part("holm", root, "iron", "A an -Y, B an +Y. Oberkante buendig mit Rumpfkante.")
        # Broad horizontal collar for the two stacked, swept-back fairings.
        wing = [
            (-126, 87),
            (-107, 75),
            (-69, 68),
            (28, 68),
            (67, 82),
            (59, 102),
            (36, 118),
            (4, 125),
            (-36, 123),
            (-90, 108),
            (-120, 98),
        ]
        lower = poly(wing, 13, 21, 5)
        for x in [-88, -78, -68]:
            lower = lower.cut(rot(box(0, 0, 27, 4, 38, 10, 1.4), Z, 27).translate((x, 98, 0)))
        part("kufe", lower, "plum", "Innenkante an den Holm. Unterkante 8 mm unter dem Holm.")
        dome = loft(
            [
                [
                    (x + (18 if x < -90 else 0) * t, y + (96 - y) * t, h)
                    for x, y in [
                        (-99, 78),
                        (-55, 70),
                        (21, 70),
                        (50, 84),
                        (34, 112),
                        (5, 121),
                        (-31, 119),
                        (-67, 109),
                        (-101, 94),
                    ]
                ]
                for h, t in [(34, 0), (45, 0.15), (55, 0.51), (58, 0.78)]
            ]
        )
        # Foreshorten the ends of the upper strip to accentuate the arch.
        dome = dome.cut(
            *[rot(box(0, 0, 41, 3, 80, 22), Z, 18).translate((x, 95, 0)) for x in (-37, 24)]
        )
        part("fluegel", dome, "purple", "Auf die Kufe. Hintere Spitze zeigt neben den Sattel.")
        rail = poly(
            [(-111, 86), (-98, 80), (-40, 76), (-16, 77), (-11, 83), (-32, 85), (-90, 91)], 10, 3, 2
        )
        part("licht", rail, "teal", "Tuerkiser Streifen unter der Kufe.")
        grip = profile(
            [(-9, 33), (10, 33), (26, 48), (36, 50), (36, 55), (21, 54), (-5, 42)], 26, 6
        )
        # One tab overlaps with the spar if left at Z33: trim at the shared face.
        grip = grip.intersect(box(0, 25, 34, 120, 40, 40))
        part("lenker", grip, "slate", "Auf den Holm, Griffe nach hinten.", (90, 0, 0))
        part(
            "bug",
            join(
                cyl((-106, 47, 27), 6, 48, X),
                cyl((-101, 47, 27), 8, 13, X),
                box(-56, 47, 21, 20, 12, 12, 2),
            ).cut(root),
            "steel",
            "Stumpfer Bugaufsatz an der Vorderseite des Holms.",
            (0, -90, 0),
        )
    return k


def tire():
    # Build on the flat inner side, then stand upright for the assembly.
    wheel = cyl((0, 0, 0), 30, 27)
    blocks = []
    for i in range(20):
        for sign in (-1, 1):
            block = rot(box(0, 30, 0, 5.6, 6, 12), Y, sign * 12)
            blocks.append(rot(block.translate((0, 0, 7 + sign * 6.4)), Z, 18 * i))
    rubber = join(wheel, *blocks)
    rubber = rubber.cut(cyl((0, 0, 23), 19, 15))
    rim = join(
        cyl((0, 0, 23), 18.6, 3),
        cyl((0, 0, 26), 9, 4),
        *[
            cyl((c * 14, s * 14, 26), 1.75, 2)
            for c, s in [(cos(radians(i)), sin(radians(i))) for i in range(0, 360, 45)]
        ],
    )
    return rubber, rim


def warthog(length=250):
    k = Kit("warthog", "UNSC Warthog", (-2, -3, 1.45), length / 250, True)
    # Centre chassis is narrow between the fixed wheels. Each axle ends in a flat pad.
    chassis = join(box(0, 0, 22, 222, 70, 19, 6), *[cyl((x, -44, 33), 8, 88, Y) for x in (-80, 80)])
    k.add("rahmen", chassis, "iron", "Achsen quer. Vorderachse bei X -80.")
    rubber, rim = tire()
    for x, end in [(-80, "v"), (80, "h")]:
        for side, sign in [("a", -1), ("b", 1)]:
            for name, solid, color in [("rad", rubber, "rubber"), ("felge", rim, "alloy")]:
                placed = rot(solid, X, -90 * sign).translate((x, 44 * sign, 33))
                k.add(
                    f"{name}_{end}{side}",
                    placed,
                    color,
                    "Runde Flaeche zum Rahmen. A an -Y, B an +Y.",
                    (90 * sign, 0, 0),
                )
    tub = join(
        box(0, 0, 41, 218, 78, 8, 4),
        box(2, 0, 41, 71, 107, 5, 2),
        *[box(2, y, 41, 71, 8, 12, 3) for y in (-49, 49)],
    )
    k.add("wanne", tub, "olive", "Zwischen den vier Reifen. Breite Tritte seitlich.")
    hood = profile([(-117, 49), (-40, 49), (-40, 73), (-70, 73), (-107, 65), (-117, 58)], -39, 78)
    hood = hood.cut(*[box(x, 0, 62, 3, 39, 13, 1) for x in (-88, -81, -74, -67, -60)])
    k.add("haube", hood, "moss", "Fuenf Luftschlitze oben. Unterkante auf Wanne.")
    k.add(
        "stossfaenger",
        join(box(-118, 0, 31, 14, 84, 12, 3), box(-115, 0, 43, 12, 67, 6, 2)),
        "graphite",
        "Direkt vor den Rahmen. Schmale Stufe stuetzt die Haube.",
    )
    deck = join(
        box(76, 0, 49, 74, 78, 10, 3),
        box(116, 0, 49, 18, 74, 8, 3),
        *[box(76, y, 59, 71, 6, 10, 2) for y in (-34, 34)],
    )
    k.add("pritsche", deck, "olive", "Heck mit zwei Bordwaenden an die Wanne.")
    for sign, side in [(-1, "a"), (1, "b")]:

        def part(name, solid, color, note, angles=(0, 0, 0)):
            k.add(name + "_" + side, mirror(solid, sign, "XZ"), color, note, angles)

        for x, end in [(-80, "v"), (80, "h")]:
            outline = [
                (-40, 58),
                (-29, 69),
                (-14, 73),
                (18, 73),
                (37, 60),
                (37, 66),
                (21, 79),
                (-15, 79),
                (-30, 75),
                (-40, 65),
            ]
            fender = profile(
                [(x + u, z + (2 if x > 0 else 0)) for u, z in outline], 37 if x > 0 else 39, 33
            )
            part(
                "kotfluegel_" + end,
                fender,
                "olive",
                "Ueber dem Rad, Mitte bei X +/-80.",
                (90, 0, 0),
            )
        part(
            "sitz",
            profile([(-19, 49), (21, 49), (29, 84), (21, 84), (13, 58), (-16, 58)], 4, 25),
            "graphite",
            "An die Wanne. Lehne zeigt zur Pritsche.",
            (90, 0, 0),
        )
        part(
            "licht",
            box(-118.5, 24, 51, 3, 18, 6, 1),
            "gold",
            "Auf die senkrechte Nase.",
            (0, -90, 0),
        )
        frame = profile(
            [
                (-53, 73),
                (-46, 73),
                (-15, 101),
                (19, 101),
                (44, 69),
                (52, 69),
                (23, 108),
                (-18, 108),
            ],
            31,
            6,
        )
        part("buegel", frame, "iron", "Auf Haube und Bordwand. Lange Schraege vorn.", (90, 0, 0))
    k.add(
        "scheibe",
        profile([(-51, 73), (-47, 73), (-16, 101), (-20, 101)], -31, 62),
        "steel",
        "Zwischen die beiden Buegel. Schraege vorne.",
        (90, 0, 0),
    )
    k.add("steg", box(2, 0, 101, 28, 62, 7), "iron", "Dachsteg zwischen die Buegel setzen.")
    k.add(
        "sockel",
        join(cyl((77, 0, 59), 23, 7), cyl((77, 0, 66), 9, 36), cyl((77, 0, 102), 15, 5)),
        "graphite",
        "Mittig auf der Ladeflaeche, Scheibe unten.",
    )
    top = join(
        box(77, 0, 107, 42, 22, 15, 3),
        box(66, 0, 122, 16, 18, 5, 2),
        cyl((16, 0, 117), 5, 45, X),
        cyl((16, 0, 117), 6.5, 9, X),
    )
    k.add("aufbau", top, "slate", "Starrer Heckaufsatz, geschlossenes Ende zeigt nach vorne.")
    return k
