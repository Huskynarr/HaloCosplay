// MJOLNIR Mark VI Ruestung - Master-Chief-inspirierte Schalen.
// Konstruktionsmodell: parametrische Referenzen und separate Druckproben.
// Keine Lastfreigabe, keine Passfreigabe, keine Original-Halo-Oberflaeche.
// Einheit mm. OpenSCAD 2021.01+.

include <Parameters.scad>;

part = "assembly"; // assembly|helmet|visor|chest|back|shoulder_l|shoulder_r|
                   // upperarm_l|upperarm_r|forearm_l|forearm_r|gauntlet_l|
                   // gauntlet_r|thigh_l|thigh_r|shin_l|shin_r|boot_l|boot_r
show_mannequin = false; // Referenzkoerper nur in der Vorschau

// ---------- Farben ----------
c_armor = [0.30, 0.34, 0.28];
c_dark  = [0.10, 0.13, 0.15];
c_gold  = [0.82, 0.55, 0.16];
c_body  = [0.45, 0.45, 0.48];

// ---------- Hilfsbausteine ----------
function sided(side, left, right) = side < 0 ? left : right;

module outline(w, d, r) {
    assert(r > 0 && min(w, d) > 2*r);
    offset(r=r) square([w-2*r, d-2*r], center=true);
}

// ---------- Helm ----------
// Elliptische Kuppel mit senkrechtem, unten offenem Rand.
// Innen- und Aussenprofil haben denselben Mittelpunkt und dieselbe Basis.
module dome(inset) {
    rx = helmet_width * helmet_scale_w/2 - inset;
    ry = helmet_depth * helmet_scale_w/2 - inset;
    hh = helmet_height * helmet_scale_h;
    rz = hh/2 - inset;
    base = -hh*0.42 - inset;
    assert(min(rx, ry, rz) > 0);
    scale([rx, ry, 1]) rotate_extrude()
        polygon(concat([[0, base], [1, base]],
                       [for(i=[0:12]) [cos(i*7.5), rz*sin(i*7.5)]]));
}

// Derselbe Umriss bestimmt das Sichtfenster und die herausnehmbare Formprobe.
module window(inset=0) {
    translate([0, 0, helmet_height*0.03]) rotate([-90, 0, 0])
        linear_extrude(helmet_depth)
            outline(helmet_width*0.80-2*inset, helmet_height*0.36-2*inset, 22-inset);
}

module helmet() {
    color(c_armor) difference() {
        dome(0);
        dome(shell_wall);
        window();
    }
}

module visor() {
    color(c_gold) intersection() {
        difference() {
            dome(0);
            dome(visor_wall);
        }
        window(visor_gap);
    }
}

// ---------- Torso ----------
// Beide Schalen liegen im gleichen Koordinatensystem. Die Seitennähte
// bleiben offen, die Armausschnitte reichen bis zum oberen Rand.
module torso(front) {
    w = torso_width * chest_scale_w;
    d = torso_depth * chest_scale_d;
    h = torso_height;
    r = 30;
    dir = front ? 1 : -1;
    color(front ? c_armor : c_dark) difference() {
        linear_extrude(h, center=true) intersection() {
            difference() {
                outline(w,d,r);
                offset(delta=-shell_wall) outline(w,d,r);
            }
            translate([0,dir*(d/2+split_gap/2)]) square([w+2,d],center=true);
        }
        // Achselfreiheit und zwei echte Durchbrueche fuer Gurtproben.
        translate([0,0,h*0.4]) cube([w+2,d*0.46,h*0.52],center=true);
        for(s=[-1,1])
            translate([s*w*0.30,dir*d/2,h*0.34]) rotate([90,0,0])
                linear_extrude(shell_wall*3,center=true)
                    outline(strap_slot_w+2,strap_slot_h,1.5);
        if (!front) for(z=[-0.3,-0.16,0.12]) for(x=[-0.18,0.18])
            translate([x*w,-d/2,z*h]) rotate([90,0,0])
                cylinder(h=3*shell_wall,d=10,center=true);
    }
}

module chest() { torso(true); }
module back_plate() { torso(false); }

// ---------- Schulter ----------
module shoulder(side=1) {
    dia = sided(side,upperarm_diameter_l,upperarm_diameter_r);
    sd = dia * shoulder_scale;
    // Eine offene Glocke mit flachem Saum. Der obere Durchlass
    // beruecksichtigt den kleineren Radius der elliptischen Y-Achse.
    ratio = 0.62/0.75;
    r = sd*0.75;
    top = (dia/2 + shell_wall + 4)/ratio;
    t = plate_wall/ratio;
    assert(top+t < r);
    color(c_armor) scale([1,ratio,1]) rotate_extrude()
        polygon([[r,-sd*0.45], [r,0], [top+t,sd*0.45],
                 [top,sd*0.45], [r-t,0], [r-t,-sd*0.45]]);
}

// ---------- Arme und Beine ----------
// Radiale Aufdopplung an der Vorderseite. Der Innenraum bleibt frei.
// Y positiv = vorn. Die Fuge trennt Vorder- und Rueckteil vollstaendig.
module limb(length, dia, detail=0) {
    r = dia/2 + shell_wall;
    assert(dia > 0 && length > 0 && split_gap > 0 && split_gap < dia);
    color(c_armor) linear_extrude(length,center=true) difference() {
        union() {
            circle(r=r);
            if (detail > 0) intersection() {
                circle(r=r+plate_wall);
                translate([0,r/2]) square([dia*detail,r+2*plate_wall],center=true);
            }
        }
        circle(d=dia);
        square([2*(r+plate_wall+1),split_gap],center=true);
    }
}

module upper_arm(side=1) {
    limb(sided(side,upperarm_length_l,upperarm_length_r),
         sided(side,upperarm_diameter_l,upperarm_diameter_r),0.55);
}

module forearm(side=1) {
    limb(sided(side,forearm_length_l,forearm_length_r),
         sided(side,forearm_diameter_l,forearm_diameter_r));
}

module gauntlet(side=1) {
    limb(sided(side,forearm_length_l,forearm_length_r)*0.55,
         sided(side,forearm_diameter_l,forearm_diameter_r)*1.12-2*shell_wall);
}

module thigh(side=1) {
    limb(sided(side,thigh_length_l,thigh_length_r),
         sided(side,thigh_diameter_l,thigh_diameter_r),0.50);
}

module shin(side=1) {
    limb(sided(side,shin_length_l,shin_length_r),
         sided(side,shin_diameter_l,shin_diameter_r),0.45);
}

// ---------- Schuhabdeckung ----------
// Unten offen, oben ein Ausschnitt fuer das Bein. Die flache Oberseite
// kann fuer den Export auf das Bett gedreht werden.
module boot(side=1) {
    w = sided(side,boot_width_l,boot_width_r);
    d = sided(side,boot_length_l,boot_length_r);
    h = 110;
    color(c_armor) difference() {
        linear_extrude(h,center=true) outline(w,d,22);
        translate([0,0,-shell_wall]) linear_extrude(h,center=true)
            offset(delta=-shell_wall) outline(w,d,22);
        translate([0,-d*0.26,h/2]) linear_extrude(3*shell_wall,center=true)
            outline(w-6*shell_wall,d*0.38,22);
    }
}

// ---------- Montageansicht ----------
// Lokale Achsen der Vorschau. Die Huelle dient zum Vergleichen der Masse,
// nicht zur Bewertung der Bewegungsfreiheit.
module assembly() {
    hip_z = body_height*0.49;
    torso_z = hip_z+torso_height/2;
    shoulder_z = hip_z+torso_height;
    head_z = shoulder_z+helmet_height*0.55;
    translate([0,0,head_z]) {
        helmet();
        visor();
    }
    translate([0,0,torso_z]) {
        chest();
        back_plate();
    }
    if ($preview && show_mannequin) color(c_body,0.25) {
        translate([0,0,torso_z]) cylinder(h=torso_height,d=torso_width*0.55,center=true);
        translate([0,0,head_z]) sphere(helmet_width*0.35);
    }
    for(s=[-1,1]) {
        upper = sided(s,upperarm_length_l,upperarm_length_r);
        fore = sided(s,forearm_length_l,forearm_length_r);
        femur = sided(s,thigh_length_l,thigh_length_r);
        lower = sided(s,shin_length_l,shin_length_r);
        shoe = sided(s,boot_length_l,boot_length_r);
        translate([s*shoulder_span*0.48,0,shoulder_z]) {
            shoulder(s);
            translate([0,0,-20-upper/2]) upper_arm(s);
            translate([0,0,-20-upper-fore/2]) forearm(s);
            translate([0,0,-20-upper-fore*1.275]) gauntlet(s);
            if ($preview && show_mannequin) color(c_body,0.25)
                translate([0,0,-20-upper-fore])
                    cylinder(h=upper+fore,d=sided(s,forearm_diameter_l,forearm_diameter_r)*0.6);
        }
        translate([s*hip_width*0.30,0,hip_z]) {
            translate([0,0,-femur/2]) thigh(s);
            translate([0,0,-femur-lower/2]) shin(s);
            // Put the ankle opening under the shin, not the centre of the shoe.
            translate([0,shoe*0.26,-femur-lower-55]) boot(s);
            if ($preview && show_mannequin) color(c_body,0.25)
                translate([0,0,-femur-lower])
                    cylinder(h=femur+lower,d=sided(s,shin_diameter_l,shin_diameter_r)*0.6);
        }
    }
}

// ---------- Teil-Auswahl ----------
module selected() {
    if (part == "assembly") assembly();
    else if (part == "helmet") helmet();
    else if (part == "visor") visor();
    else if (part == "chest") chest();
    else if (part == "back") back_plate();
    else if (part == "shoulder_l") shoulder(-1);
    else if (part == "shoulder_r") shoulder(1);
    else if (part == "upperarm_l") upper_arm(-1);
    else if (part == "upperarm_r") upper_arm(1);
    else if (part == "forearm_l") forearm(-1);
    else if (part == "forearm_r") forearm(1);
    else if (part == "gauntlet_l") gauntlet(-1);
    else if (part == "gauntlet_r") gauntlet(1);
    else if (part == "thigh_l") thigh(-1);
    else if (part == "thigh_r") thigh(1);
    else if (part == "shin_l") shin(-1);
    else if (part == "shin_r") shin(1);
    else if (part == "boot_l") boot(-1);
    else if (part == "boot_r") boot(1);
    else assert(false, "Unbekannter part-Wert");
}

// ---------- Drucksegmente ----------
// Alle Schnitte liegen in lokalen Koordinaten. Null behaelt die ganze Achse.
// An den Stosskanten wird kein Material entfernt oder hinzugefuegt.
cut_x = 0;
cut_y = 0;
cut_z = 0;
bed_orientation = false;
for (cut=[cut_x,cut_y,cut_z]) assert(cut==-1 || cut==0 || cut==1);
module section() {
    span = 2*body_height;
    if (cut_x==0 && cut_y==0 && cut_z==0) children();
    else intersection() {
        children();
        translate([cut_x*span,cut_y*span,cut_z*span]) cube(2*span,center=true);
    }
}

is_boot = part=="boot_l" || part=="boot_r";
is_shoulder = part=="shoulder_l" || part=="shoulder_r";
rotate(bed_orientation ? [is_boot ? 180 : 0, 0, is_shoulder ? 90 : 0] : [0,0,0])
    section() selected();
