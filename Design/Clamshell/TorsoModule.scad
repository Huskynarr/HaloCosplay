// Torso module: back carrier with four T rails, two sliding rear wings, two hinged front
// doors, belt band and the hang points for arm and leg modules. Concept geometry only:
// nothing is sized for load, printed or fitted; no purchased latch is integrated.
include <Parameters.scad>

side = "l";
open_fraction = 0;
piece = "assembly";   // assembly, rear, door, belt_rear, belt_door, carrier, rail
// Print split for rear wing or door: height of the lap joint above the lower edge (0 = off)
// and which piece to keep.
split_z_mm = 0;
split_keep = "all";
$fn = 48;

assert(side == "l" || side == "r", "side must be l or r");
assert(piece == "assembly" || piece == "rear" || piece == "door" || piece == "belt_rear" || piece == "belt_door" ||
       piece == "carrier" || piece == "rail", "piece must be assembly, rear, door, belt_rear, belt_door, carrier or rail");
assert(is_num(hinge_pin_d_mm) && hinge_pin_d_mm > 0 && is_num(hinge_knuckle_mm) && hinge_knuckle_mm >= 8, "invalid hinge");
assert(is_num(carrier_t_mm) && carrier_t_mm > 0 && len(rail_mm) == 3 && rail_mm[0] > rail_mm[1], "invalid carrier or rail");
assert(is_num(open_fraction) && open_fraction >= 0 && open_fraction <= 1, "open_fraction must be 0..1");
assert(is_num(wall_mm) && wall_mm > 0, "positive wall required");
assert(is_num(seam_gap_mm) && seam_gap_mm > 0, "positive seam gap required");
assert(is_num(opening_deg) && opening_deg > 0 && opening_deg <= 150, "opening angle must be 0..150 degrees");
assert(len(torso_mm) == 3 && len(hip_mm) == 2, "torso needs [width, depth, height], hip [width, depth]");
assert(is_num(entry_slide_mm) && entry_slide_mm >= 0, "nonnegative entry slide required");
assert(is_num(belt_height_mm) && belt_height_mm > 0 && is_num(belt_gap_mm) && belt_gap_mm > 0, "invalid belt band");
assert(is_num(strap_width_mm) && strap_width_mm > 0, "positive strap width required");
assert(len(latch_pad_mm) == 3, "latch pad needs [length, width, thickness]");
assert(is_num(latch_hole_d_mm) && latch_hole_d_mm >= 0, "nonnegative latch hole diameter required");
// Hole lists: [across, along] per hole. across = distance from the seam centre line on the
// land, along = offset along the seam from the middle of the land. Empty lists leave it blank.
function holes_fit(holes) = len([for (h = holes) if (!(len(h) == 2 && latch_hole_d_mm > 0 &&
    h[0] - latch_hole_d_mm / 2 >= seam_gap_mm / 2 && h[0] + latch_hole_d_mm / 2 <= seam_gap_mm / 2 + latch_pad_mm[1] &&
    abs(h[1]) + latch_hole_d_mm / 2 <= latch_pad_mm[0] / 2)) 1]) == 0;
assert(is_list(latch_holes_mm) && holes_fit(latch_holes_mm), "latch holes need a diameter and must lie on the land");
assert(is_list(keeper_holes_mm) && holes_fit(keeper_holes_mm), "keeper holes need a diameter and must lie on the land");

assert(is_num(split_lap_mm) && split_lap_mm > 0, "positive split lap required");
assert(is_num(split_z_mm) && split_z_mm >= 0, "split_z_mm must be 0 (off) or a height above the lower edge");
assert(split_keep == "all" || split_keep == "lower" || split_keep == "upper", "split_keep must be all, lower or upper");
chamfer = 18;
lug_margin = 6;
slot_height = 4;
lug_width = strap_width_mm + 2 * lug_margin;
lug_height = 2 * lug_margin + slot_height;
torso_z = belt_height_mm + belt_gap_mm;
assert(torso_mm[0] > 4 * chamfer && torso_mm[1] > 4 * chamfer && torso_mm[2] > 3 * latch_pad_mm[0], "torso too small");
assert(hip_mm[0] > 4 * chamfer && hip_mm[1] > 4 * chamfer, "hip too small");

// The motion follows the entry concept: wings slide apart first, then the doors swing out.
slide = entry_slide_mm * min(1, open_fraction * 4);
swing = opening_deg * max(0, (open_fraction - 0.25) / 0.75);

// Model axes: X to the wearer's right (side l is negative X), negative Y front, Z up.
module outline(w, d) {
    polygon([[-w / 2 + chamfer, -d / 2], [w / 2 - chamfer, -d / 2], [w / 2, -d / 2 + chamfer],
             [w / 2, d / 2 - chamfer], [w / 2 - chamfer, d / 2], [-w / 2 + chamfer, d / 2],
             [-w / 2, d / 2 - chamfer], [-w / 2, -d / 2 + chamfer]]);
}

module quadrant(w, d, h, sign, front) {
    intersection() {
        linear_extrude(height = h) difference() {
            outline(w, d);
            offset(delta = -wall_mm) outline(w, d);
        }
        translate([sign > 0 ? seam_gap_mm / 2 : -w, front ? -d : seam_gap_mm / 2, -1])
            cube([w - seam_gap_mm / 2, d - seam_gap_mm / 2, h + 2]);
    }
}

// Keeps one side of a lap joint across a torso piece; see ModuleCommon.scad for the limb version.
module split_region(w, d) {
    if (split_z_mm <= 0 || split_keep == "all") children();
    else intersection() {
        children();
        if (split_keep == "lower") union() {
            translate([-w, -d, -1000]) cube([2 * w, 2 * d, 1000 + split_z_mm]);
            translate([0, 0, split_z_mm - 0.01]) linear_extrude(split_lap_mm) offset(delta = -wall_mm / 2 - 0.1) outline(w, d);
        } else difference() {
            translate([-w, -d, split_z_mm + 0.1]) cube([2 * w, 2 * d, 2000]);
            translate([0, 0, split_z_mm]) linear_extrude(split_lap_mm + 0.1) offset(delta = -wall_mm / 2 + 0.1) outline(w, d);
        }
    }
}

// ---- Hinge between rear wing and door (and between the belt halves) on the flat side face. ----
knuckle_r = hinge_pin_d_mm / 2 + 3;
assert(hinge_offset_mm >= knuckle_r + 1.5, "hinge offset too small for the knuckle barrel");

module side_knuckle(w, sign, front, z0, z1) {
    difference() {
        hull() {
            translate([sign * (w / 2 + hinge_offset_mm), 0, z0]) cylinder(h = z1 - z0, r = knuckle_r, $fn = 32);
            translate([sign > 0 ? w / 2 - 1 : -w / 2 - 1, front ? -seam_gap_mm / 2 - 5 : seam_gap_mm / 2, z0]) cube([2, 5, z1 - z0]);
        }
        translate([sign * (w / 2 + hinge_offset_mm), 0, z0 - 1]) cylinder(h = z1 - z0 + 2, d = hinge_pin_d_mm + 0.4, $fn = 24);
    }
}

// Even knuckles on the rear piece, odd ones on the door.
module side_knuckles(w, h, sign, front) {
    count = max(3, floor(h / (2 * hinge_knuckle_mm)));
    step = h / count;
    for (i = [0 : count - 1])
        if ((i % 2 == 1) == front)
            side_knuckle(w, sign, front, i * step + hinge_clearance_mm / 2, (i + 1) * step - hinge_clearance_mm / 2);
}

// ---- Carrier and rails: the wings ride on T rails that are screwed to a sheet behind the back. ----
rail_head = rail_mm[0];
rail_stem = rail_mm[1];
rail_step = rail_mm[2];
shoe_w = 40;
shoe_depth = 2 * rail_step + 2;
inner_y = torso_mm[1] / 2 - wall_mm;
rail_levels = [torso_mm[2] * 0.2, torso_mm[2] * 0.8];
shoe_x = torso_mm[0] / 4;
rail_from = shoe_x - shoe_w / 2 - 5;
rail_to = shoe_x + shoe_w / 2 + entry_slide_mm + 5;
carrier_half = rail_to + 15;
carrier_y = inner_y - shoe_depth - 1;
assert(rail_from > seam_gap_mm, "rail reaches the centre seam");

// Shoe on the inside of a rear wing with a T slot open towards the body.
module shoe(sign, z) {
    c = rail_clearance_mm;
    difference() {
        translate([sign * shoe_x - shoe_w / 2, inner_y - shoe_depth, z - rail_head / 2 - 5]) cube([shoe_w, shoe_depth + 0.5, rail_head + 10]);
        translate([sign * shoe_x - shoe_w / 2 - 1, inner_y - shoe_depth + rail_step - c, z - rail_head / 2 - c]) cube([shoe_w + 2, rail_step + 2 * c, rail_head + 2 * c]);
        translate([sign * shoe_x - shoe_w / 2 - 1, inner_y - shoe_depth - 1, z - rail_stem / 2 - c]) cube([shoe_w + 2, rail_step + 1, rail_stem + 2 * c]);
    }
}

// T rail for one wing and level: stem towards the carrier, an end block that stops the wing
// when it is fully out, and two pilot holes for the screws from the carrier.
module rail(sign) {
    length = rail_to - rail_from;
    mirror([sign < 0 ? 1 : 0, 0, 0]) translate([rail_from, carrier_y, 0]) difference() {
        union() {
            translate([0, 0, -rail_stem / 2]) cube([length + 8, rail_step + 1, rail_stem]);
            translate([0, rail_step + 1, -rail_head / 2]) cube([length, rail_step, rail_head]);
            translate([length, 0, -rail_head / 2 - 5]) cube([8, 2 * rail_step + 1, rail_head + 10]);
        }
        for (x = [12, length - 12]) translate([x, -1, 0]) rotate([-90, 0, 0]) cylinder(h = rail_step + 3, d = 2.5, $fn = 16);
    }
}

// Carrier: flat sheet behind the back (cut from sheet material, not printed) with the screw
// holes of the four rails and four slots for shoulder straps and hip belt.
module carrier() {
    low = torso_mm[2] * 0.1;
    high = torso_mm[2] * 0.9;
    translate([0, carrier_y - carrier_t_mm, 0]) difference() {
        translate([-carrier_half, 0, low]) cube([2 * carrier_half, carrier_t_mm, high - low]);
        for (sign = [-1, 1]) {
            for (z = rail_levels) for (x = [rail_from + 12, rail_to - 12])
                translate([sign * x, -1, z]) rotate([-90, 0, 0]) cylinder(h = carrier_t_mm + 2, d = 3.4, $fn = 16);
            for (z = [low + 15, high - 15 - strap_width_mm - 2])
                translate([sign * torso_mm[0] / 8 - 2.5, -1, z]) cube([5, carrier_t_mm + 2, strap_width_mm + 2]);
        }
    }
}

// Flat land for a purchased latch on the front of a door or belt half, next to the centre seam.
// The right half carries the latch body (latch_holes_mm), the left half the keeper.
module front_pad(d, sign, z) {
    x0 = sign > 0 ? seam_gap_mm / 2 : -seam_gap_mm / 2 - latch_pad_mm[1];
    difference() {
        translate([x0, -d / 2 - latch_pad_mm[2], z - latch_pad_mm[0] / 2])
            cube([latch_pad_mm[1], latch_pad_mm[2] + 1, latch_pad_mm[0]]);
        for (hole = sign > 0 ? latch_holes_mm : keeper_holes_mm)
                translate([sign * hole[0], -d / 2, z + hole[1]])
                    rotate([90, 0, 0]) cylinder(h = 2 * (latch_pad_mm[2] + wall_mm + 5), d = latch_hole_d_mm, center = true, $fn = 24);
    }
}

// Webbing tab; up = true stands above z, otherwise hangs below it.
module hang_lug(x, y, z, up) {
    translate([x - lug_width / 2, y - wall_mm - 3, up ? z - 12 : z - lug_height]) difference() {
        cube([lug_width, wall_mm + 3, 12 + lug_height]);
        translate([lug_margin - 1, -1, up ? 12 + lug_margin : lug_margin])
            cube([strap_width_mm + 2, wall_mm + 5, slot_height]);
    }
}

// Rear wing: carries the hang point of one arm module on top.
module rear_wing(sign) {
    color([0.19, 0.28, 0.20]) translate([0, 0, torso_z]) split_region(torso_mm[0], torso_mm[1]) {
        quadrant(torso_mm[0], torso_mm[1], torso_mm[2], sign, false);
        side_knuckles(torso_mm[0], torso_mm[2], sign, false);
        for (z = rail_levels) shoe(sign, z);
        hang_lug(sign * (torso_mm[0] / 2 - chamfer - lug_width / 2), torso_mm[1] / 2, torso_mm[2], true);
    }
}

// Front door with two latch lands at the centre seam.
module door(sign) {
    color([0.45, 0.56, 0.28]) translate([0, 0, torso_z]) split_region(torso_mm[0], torso_mm[1]) {
        quadrant(torso_mm[0], torso_mm[1], torso_mm[2], sign, true);
        side_knuckles(torso_mm[0], torso_mm[2], sign, true);
        for (z = [torso_mm[2] * 0.3, torso_mm[2] * 0.75]) front_pad(torso_mm[1], sign, z);
    }
}

// Rear belt half: carries the hang point of one leg module below.
module belt_rear(sign) {
    color([0.19, 0.28, 0.20]) {
        quadrant(hip_mm[0], hip_mm[1], belt_height_mm, sign, false);
        side_knuckles(hip_mm[0], belt_height_mm, sign, false);
        hang_lug(sign * (hip_mm[0] / 2 - chamfer - lug_width / 2), hip_mm[1] / 2, 0, false);
    }
}

module belt_door(sign) {
    color([0.45, 0.56, 0.28]) {
        quadrant(hip_mm[0], hip_mm[1], belt_height_mm, sign, true);
        side_knuckles(hip_mm[0], belt_height_mm, sign, true);
        front_pad(hip_mm[1], sign, belt_height_mm / 2);
    }
}

module swung(sign, w) {
    pivot = w / 2 + hinge_offset_mm;
    translate([sign * (pivot + slide), 0, 0]) rotate([0, 0, sign * swing]) translate([-sign * pivot, 0, 0]) children();
}

if (piece == "assembly") {
    color([0.35, 0.40, 0.43]) translate([0, 0, torso_z]) carrier();
    for (sign = [-1, 1]) {
        translate([sign * slide, 0, 0]) { rear_wing(sign); belt_rear(sign); }
        swung(sign, torso_mm[0]) door(sign);
        swung(sign, hip_mm[0]) belt_door(sign);
        color([0.55, 0.60, 0.62]) translate([0, 0, torso_z]) for (z = rail_levels) translate([0, 0, z]) rail(sign);
        // Preview-only: hinge pin and the textile-mounted shoulder cap.
        if ($preview) {
            %translate([sign * (torso_mm[0] / 2 + hinge_offset_mm + slide), 0, torso_z - 3]) cylinder(h = torso_mm[2] + 6, d = hinge_pin_d_mm, $fn = 16);
            %translate([sign * (shoulder_span_mm / 2 + slide), 0, torso_z + torso_mm[2] - 40])
                cube([125, torso_mm[1] * 0.65, 125], center = true);
        }
    }
} else {
    sign = side == "l" ? -1 : 1;
    if (piece == "rear") rear_wing(sign);
    if (piece == "door") door(sign);
    if (piece == "belt_rear") belt_rear(sign);
    if (piece == "belt_door") belt_door(sign);
    if (piece == "rail") rail(sign);
    if (piece == "carrier") carrier();
}
