"""Solid decorative shells. No bore, working mechanism, trigger or projectile path."""

from core import Kit, X, box, cyl, join, pad, poly


def halves(k, outline, voids, thickness, relief, cuts, color="slate", radius=5):
    """Split broad flat sides for an H2C, stagger transverse seams where possible."""
    k.patterns.append((k.title + " / Grundriss / 2x", [outline] + voids))
    base = poly(outline, 0, thickness, radius)
    for hole in voids:
        base = base.cut(poly(hole, -1, thickness + 2, 9))
    side = join(base, *relief)
    for face, solid, edges, angle in [
        ("a", side, cuts[0], 0),
        ("b", side.mirror("XY"), cuts[1], 180),
    ]:
        k.cut(
            "seite_" + face,
            solid,
            color,
            "Ebene Seite innen. Von links nach rechts an der Schablone ausrichten.",
            edges,
            angles=(angle, 0, 0),
            fork=k.key == "schwert",
        )
    return k


def sword():
    k = Kit("schwert", "Energieschwert", (-0.4, -1, 2.1), rigid=True)
    # Continuous open fork, curved inner edge and short counter-sweeps below the fist.
    limb = [
        (-165, 19),
        (-168, 49),
        (-124, 85),
        (-48, 117),
        (56, 141),
        (174, 144),
        (260, 136),
        (415, 111),
        (585, 73),
        (703, 36),
        (737, 20),
        (740, 10),
        (728, 6),
        (585, 25),
        (433, 41),
        (262, 53),
        (154, 55),
        (93, 49),
        (39, 22),
        (11, 19),
    ]
    outline = limb + [(x, -y) for x, y in reversed(limb)]
    ridge = [
        (-140, 47),
        (-100, 51),
        (-51, 81),
        (60, 110),
        (178, 122),
        (303, 113),
        (515, 80),
        (279, 128),
        (183, 136),
        (62, 132),
        (-60, 105),
        (-125, 77),
    ]
    inner = [(42, 39), (101, 62), (211, 65), (385, 56), (530, 41), (297, 79), (146, 86), (86, 72)]
    raised = []
    for side in (-1, 1):
        for points, h in [(ridge, 6), (inner, 4)]:
            raised.append(poly([(x, y * side) for x, y in points], 12, h, 1.8))
    # A horizontal hand opening running across the fork.
    # The rear perimeter of the hand opening must stay outside the grip.
    slot = [(-112, -53), (-73, -66), (-20, -62), (-20, 62), (-73, 66), (-112, 53)]
    raised.extend([box(-3, y, 12, 28, 5, 3, 1.5) for y in range(-48, 49, 12)])
    halves(k, outline, [slot], 12, raised, ([90, 310, 535], [45, 267, 504]), "teal", 4)
    for side in [-1, 1]:
        badge = poly([(-13, 70), (14, 57), (34, 71), (29, 85), (2, 85)], 12, 8, 4)
        badge = badge.cut(cyl((17, 75, 16), 8, 8))
        if side < 0:
            badge = badge.mirror("XZ")
        # Leave a clear landing between the two relief bands.
        k.add("joch_" + ("l" if side < 0 else "r"), badge, "plum", "Auf Seite A neben dem Griff.")
    return k


def needler():
    k = Kit("needler", "Needler", (-0.45, -1, 2), rigid=True)
    outline = [
        (-254, 15),
        (-225, 48),
        (-158, 74),
        (49, 74),
        (112, 66),
        (190, 34),
        (238, -3),
        (230, -32),
        (163, -45),
        (95, -38),
        (77, -82),
        (125, -104),
        (166, -130),
        (117, -146),
        (-87, -146),
        (-153, -131),
        (-100, -97),
        (-124, -24),
        (-184, -32),
        (-232, -18),
    ]
    hole = [(-76, -21), (57, -21), (38, -97), (-48, -110)]
    plates = [
        poly(
            [
                (-216, 19),
                (-159, 58),
                (51, 58),
                (108, 48),
                (190, 17),
                (106, 24),
                (17, 15),
                (-44, 2),
                (-140, -5),
            ],
            25,
            12,
            6,
        ),
        poly([(-85, -129), (106, -129), (87, -117), (-45, -119)], 25, 5, 2),
        poly([(93, -27), (208, -20), (221, -6), (144, 6), (97, 4)], 25, 6, 3),
    ]
    plates += [cyl((x, y, 37), 6, 2.8) for x, y in [(-125, 32), (-94, 33), (-63, 34)]]
    halves(k, outline, [hole], 25, plates, ([2], [-39]), "purple")
    # Solid decorative comb, each tooth has a rounded end and a flat root.
    comb = box(-54, 0, 0, 192, 32, 8, 3)
    teeth = []
    rings = []
    for i, h in enumerate([89, 112, 123, 128, 116, 94, 67]):
        x = -133 + 26 * i
        path = [
            (x - 10, 7),
            (x - 0.44 * h - 9, h - 7),
            (x - 0.44 * h - 3, h),
            (x - 0.44 * h + 6, h),
            (x - 0.44 * h + 10, h - 6),
            (x + 10, 7),
        ]
        from core import profile

        teeth.append(profile(path, -10, 20))
        rings.append([(a, b + 74) for a, b in path])
    k.add(
        "kristallreihe",
        join(comb, *teeth).rotate((0, 0, 0), X, -90).translate((0, 74, 0)),
        "pink",
        "Kamm auf die 207 mm lange Oberkante legen. Fuer Kostueme aus weichem EVA schneiden.",
        (90, 0, 0),
    )
    k.patterns.append(("Needler / Kristalle einzeln in weichem EVA", rings))
    return k


def unsc(model):
    short = model == "smg"
    modern = model == "ma40"
    k = Kit(
        model,
        {"ma40": "MA40", "ma5": "MA5", "smg": "SMG"}[model] + " Fotoattrappe",
        (-0.45, -1, 2.6),
        rigid=True,
    )
    if short:
        outline = [
            (-265, 13),
            (-260, 48),
            (-147, 38),
            (-134, 68),
            (-83, 68),
            (-75, 55),
            (102, 57),
            (127, 67),
            (159, 60),
            (164, 45),
            (198, 41),
            (198, 20),
            (245, 20),
            (245, -11),
            (196, -11),
            (184, -25),
            (136, -29),
            (117, -105),
            (79, -106),
            (87, -28),
            (36, -28),
            (19, -75),
            (-68, -75),
            (-83, -145),
            (-126, -145),
            (-107, -28),
            (-152, -17),
            (-252, -17),
            (-257, -47),
            (-270, -47),
        ]
        window = [(-81, -27), (18, -27), (7, -59), (-74, -59)]
        plates = [
            box(-8, 14, 18, 249, 56, 9, 6),
            pad(156, 16, 18, 45, 58, 8, 4, 4),
            box(-211, 11, 18, 69, 32, 6, 5),
        ]
        cuts = ([-12], [4])
        counter = (-83, 14)
        thickness = 18
    else:
        outline = [
            (-407, -74),
            (-403, 30),
            (-335, 69),
            (-154, 66),
            (-104, 58),
            (-73, 88),
            (-10, 90),
            (38, 70),
            (226, 67 if modern else 55),
            (292, 45),
            (329, 23),
            (357, 23),
            (357, 12),
            (412, 12),
            (412, -22),
            (343, -22),
            (337, -51),
            (254, -67),
            (171, -84),
            (70, -82),
            (10, -61),
            (-15, -95),
            (-123, -95),
            (-151, -174),
            (-199, -174),
            (-163, -52),
            (-220, -47),
            (-255, -123),
            (-329, -115),
            (-320, -53),
        ]
        window = [(-119, -45), (-15, -45), (-29, -78), (-129, -78)]
        plates = [
            poly(
                [
                    (-381, -37),
                    (-380, 18),
                    (-319, 52),
                    (-179, 51),
                    (-126, 19),
                    (-171, -23),
                    (-280, -22),
                ],
                24,
                9,
                6,
            ),
            poly(
                [
                    (-100, 31),
                    (-65, 76),
                    (-15, 76),
                    (42, 56),
                    (223, 51 if modern else 38),
                    (295, 18),
                    (228, 6),
                    (27, 7),
                    (-53, -8),
                    (-115, 1),
                ],
                24,
                11,
                4,
            ),
            poly([(39, -38), (91, -21), (297, -24), (262, -50), (190, -67), (81, -64)], 24, 9, 5),
        ]
        cuts = ([-210, 0, 225], [-218, 45, 262])
        counter = (-47, 42)
        thickness = 24
    x, y = counter
    d = thickness + (9 if short else 11)
    for i in range(6 if short else 9):
        plates.append(
            box(
                (1 if short else 65) + i * (14 if short else 16),
                y - (0 if short else 17),
                d,
                6,
                29 if short else 17,
                3.8,
                2,
            )
        )
    halves(k, outline, [window], thickness, plates, cuts, "iron" if short else "olive", 3)
    plaque = box(x, y, d, 52, 30, 4, 3)
    # Seven-segment decoration, no switch, internal opening or electronics.
    strokes = []
    for ix, digit in enumerate({"ma40": "36", "ma5": "60", "smg": "48"}[model]):
        for n in {"0": "012345", "3": "01236", "4": "1256", "6": "023456", "8": "0123456"}[digit]:
            u, v, dx, dy = [
                (0, 10, 9, 2),
                (5, 5, 2, 8),
                (5, -5, 2, 8),
                (0, -10, 9, 2),
                (-5, -5, 2, 8),
                (-5, 5, 2, 8),
                (0, 0, 9, 2),
            ][int(n)]
            strokes.append(box(x + ix * 19 - 9.5 + u, y + v, d + 4, dx, dy, 2))
    k.add("anzeige", join(plaque, *strokes), "teal", "Dekozahl auf Seite A. Lage nach STEP.")
    return k


def grapple():
    k = Kit("greifmodul", "Grappleshot Unterarmblende", (-1, -2, 2), rigid=True)
    outline = [
        (-94, -21),
        (-80, -37),
        (18, -38),
        (68, -25),
        (93, -7),
        (93, 7),
        (68, 25),
        (18, 38),
        (-80, 37),
        (-94, 21),
    ]
    base = poly(outline, 0, 7, 5)
    slots = []
    for x in (-48, 22):
        for y in (-30, 30):
            slots.append(box(x, y, -1, 22, 4, 12, 1))
    base = base.cut(*slots)
    k.add("traeger", base, "iron", "Zwei 20-mm-Baender durch die vier Schlitze.")
    k.add(
        "schale",
        join(pad(-14, 0, 7, 131, 53, 19, 7, 7), pad(55, 0, 7, 54, 30, 10, 4, 3)),
        "olive",
        "Mittig auf dem Traeger. Alle Schlitze frei lassen.",
    )
    k.add(
        "spule",
        join(cyl((-42, 0, 26), 18, 5), cyl((-42, 0, 31), 10, 3), box(-42, 0, 34, 11, 4, 2, 1)),
        "steel",
        "Starres Zierteil auf der Schale.",
    )
    k.patterns.append(("Unterarm / flache Zierplatte", [outline]))
    return k
