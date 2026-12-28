# Materialsammlung und Einkaufsreferenzen

Fuer die [erste Unterarmprobe](../Documentation/Guides/Start-Hier.md)
reichen Papier, Stift, Lineal, Schere, Klebeband und dein Handschuh. Wenn
der Papierschnitt passt, waehle den naechsten Einkauf nach Bauweise.

| Was willst du zuerst pruefen? | Material fuer ein Muster | Vor dem Grosseinkauf klaeren |
| --- | --- | --- |
| [EVA-Schale](../Documentation/Guides/Foam-Bau.md) | EVA-Rest der geplanten Staerke, geeigneter Kleber, Band und Verschluss | Bleibt die Naht beim Oeffnen geschlossen? Bleibt die Armbeuge frei? |
| [Gedruckter Unterarm](../Documentation/Guides/3D-Druck.md) | Ein kurzer Querschnitt aus dem geplanten Material, bei Bedarf vom Druckservice | Passen Hand und Polster durch die Engstelle? Brauchst du eine Teilung? |
| [Hybridteil](../Documentation/Guides/Klebetechniken.md) | Ein gebogener EVA-Rest und ein Druckdetail mit passender Auflage | Hebt sich die Kante beim Biegen ab? |
| [Helm](../BuildGuides/Helmet/Step1.md) | Kartonschablone der Oeffnung, Polsterreste, klares Visiermuster | Stimmen Einstieg, Augenlinie und Platz fuer eine Brille? |

Die Preisbereiche unten sind Rechenannahmen in EUR. Angebote fuer deine
Auswahl findest du ueber den [Produktkatalog](../web/products/) und die
[Einkaufslinks mit Auswahlkriterien](Einkaufsliste-Links.md).

## Projektbezogenes Budget

Die [MJOLNIR-Stueckliste](Mjolnir-BOM.md) ist ein editierbares Beispiel.
Eine eigene Liste im [Budget-Editor](../web/budget/) bearbeiten oder per
`suit_budget.py --bom ... --out ...` auswerten. Mengen und Preise richten
sich nach Profil, Ausstattung, Fertigung und vorhandenem Material.
Mehrere Zeilen decken denselben Zweck ab. Uebernimm nur die Produkte, die
du am Muster erprobt hast. Rechne Bedarf und Verschnitt fuer jedes Material
getrennt nach dem [Zuschnitt oder Slicer-Ergebnis](../Documentation/Guides/Kosten.md).

## Filament (3D-Druck, H2C)

| Material | Menge | Preis ca. | Hinweis |
| --- | --- | --- | --- |
| PETG (Hauptmaterial) | 4-5 kg | 80-125 EUR | Bambu Lab PETG, Overture, eSun |
| PLA+ (Details/Prototypen) | 1 kg | 20-25 EUR | fuer feine Teile und Tests |
| TPU (Dichtungen/Flex) | 0.5 kg | 15-20 EUR | Gelenke, Halsmanschette |
| **Alle drei Materialien im Beispiel** | | **115-170 EUR** | Zusaetzliche Proben separat kalkulieren |

## Oberflaechenbearbeitung

| Material | Preis ca. | Hinweis |
| --- | --- | --- |
| Schleifpapier Set (120-800er) | 10-15 EUR | Nass- und Trockenschliff |
| Filler Primer (Spray, 2-3 Dosen) | 15-25 EUR | Rust-Oleum Filler Primer |
| XTC-3D Epoxy (Smooth-On) | 25-35 EUR | Selbstnivellierende Beschichtung |
| Feinspachtel | 8-12 EUR | Kleine Vertiefungen am starren Muster. Klaffende Naehte zuerst neu anpassen. |
| CA-Kleber + Aktivator | 8-12 EUR | Materialvertraeglichkeit an Druckresten testen |
| Epoxy (2K) | 10-15 EUR | [Klebeprobe](../Documentation/Guides/Klebetechniken.md) mit gleicher Kontaktflaeche |
| Kontaktkleber (Pattex/Barge) | 8-15 EUR | Foam-Verklebung (V1/Hybrid-Teile) |

## Lackierung

| Material | Preis ca. | Hinweis |
| --- | --- | --- |
| Grundfarbe (im Beispiel 3-4 Dosen) | 30-50 EUR | [Farbprobe mit Klarlack](../Documentation/Guides/Lackierung-Finishing.md#referenz-und-farbproben) bei Tageslicht mit deiner Ruestungsvorlage vergleichen |
| Schwarz matt (1-2 Dosen) | 8-15 EUR | Gelenke, Vertiefungen |
| Gunmetal/Silber metallic (1 Dose) | 8-12 EUR | Mechanische Details |
| Matte Clear Coat (2-3 Dosen) | 15-25 EUR | Versiegelung |
| Acrylfarben (Schwarz, Braun, Silber) | 10-15 EUR | Weathering, Wash, Dry Brush |
| Rub 'n Buff Silver Leaf | 8-10 EUR | Abplatzer/Kratzer |

<a name="visor"></a>

## Visier

Nimm die Kontur am Helm mit Papier ab. Frage bei einem fertigen Einsatz
nach Abmessungen, Kruemmung und Befestigungsrand. Fuer die Eigenfertigung
brauchst du zusaetzlich ein Formwerkzeug und Material fuer Fehlversuche.
Pruefe die [Durchsicht am eingesetzten Muster](../Documentation/Guides/Lackierung-Finishing.md#toenung-und-durchsicht)
auch bei gedaempftem Licht. Lass eine dunkle oder verzerrende Scheibe weg.

| Material | Preis ca. | Hinweis |
| --- | --- | --- |
| Klare PETG-Platte fuer einen Formversuch | 10-20 EUR | Abmessungen inklusive Spannrand und Eignung zum Formen pruefen |
| Fertiges Visier oder vorgetoentes Muster | Angebot einholen | Nur bei passender Form und freier Sicht verwenden |
| Loesbare Halterung | Nach Entwurf | Zum Reinigen und Wechseln mit Handschuhen erproben |

## Elektronik in Etappen einkaufen

Lege fuer jede Probe nur fehlende Teile in die [Merkliste nach Bezugsquelle](../web/products/#elektronik).
Die folgenden Tabellen beschreiben verschiedene Ausbaustufen.

| Was moechtest du testen? | Was reicht fuer den Anfang? | Was bleibt vorerst liegen? |
| --- | --- | --- |
| Luftstrom am Visier | 1 x NF-A4x10 5V PWM, mitgelieferter USB-A-Adapter, vorhandene 5-V-Quelle, Kartonmodell | Zweiter Luefter, neue Powerbank, eigener Kabelbaum und Steuerung |
| Lichtverteilung | Vorhandene Taschenlampe hinter einem Diffusormuster an der ungetragenen Schale | RGB-Stars, Treiber und PD-Versorgung |
| Effektschaltung | [Pruefliste mit Referenzen](Elektronik-Pruefliste.csv) und [offene Schaltungsfragen](../Design/Electrical/README.md) abgleichen | Bestellung bis zur Klaerung der Abschaltung, Absicherung und Kuehlung |

Die LED-Streifen und Ringe unten gehoeren zum Pixelaufbau. Der separate
[Leistungslichtentwurf](Mjolnir-Licht-Einkauf.md) verwendet vier RGB-Stars
an sechs Konstantstromtreibern. Diese beiden Listen nicht zusammenzaehlen.

### Optionale Steuerung und Anzeige

| Komponente | Preis ca. | Hinweis |
| --- | --- | --- |
| Raspberry Pi Zero 2 W | 15-20 EUR | HUD-Controller |
| microSD Karte (64 GB) | 8-12 EUR | Pi OS + Software |
| Waveshare Transparent OLED 1,51 Zoll, SSD1309 | 15-25 EUR | Werkseitig SPI. Die [HUD-Demo](../Documentation/Guides/Elektronik-HUD.md) nutzt I2C. Modulkonfiguration vor Kauf klaeren. |
| Optionale Versorgung fuer einen separaten Pi-Aufbau | Angebot einholen | Fuer den Zero 2 W nennt [PiSugar](https://docs.pisugar.com/docs/product-wiki/battery/pisugar3/pisugar-3-series) die Varianten 3 und 3 Air. Im Helmkonzept sitzt die Versorgung ausserhalb des Helms. |
| Arduino Nano (Clone) | 5-8 EUR | Option fuer einen Pixelversuch. Fuer die USB-Luefterprobe ueberfluessig. Die Eignung fuer electrical-r1 ist offen. |

## Elektronik - LEDs

| Komponente | Preis ca. | Hinweis |
| --- | --- | --- |
| WS2812B Strip (60 LED/m, 2m) | 15-25 EUR | Helm + Ruestung |
| WS2812B LED-Ringe (12/16 LEDs, 2er Set) | 8-12 EUR | Schubduesen-Beleuchtung |
| IRLZ44N N-Kanal MOSFET | 2-3 EUR | Nur separate Ultraschall-Versuche; kein Heizungs-/PMI-Treiber |
| 74AHCT125 Level Shifter | 2-3 EUR | 3.3V -> 5V (Pi zu LEDs) |
| 330-470 Ohm Widerstaende (10x) | 1-2 EUR | Datenleitung |
| 1000 uF Kondensatoren (5x) | 2-3 EUR | Stromglaettung |

## Elektronik - Stromversorgung

| Komponente | Preis ca. | Hinweis |
| --- | --- | --- |
| 10.000 mAh USB Powerbank (schlank) | 15-25 EUR | Moegliche separate 5-V-Luefterquelle. Zuerst Abschaltung bei kleiner Last pruefen. |
| Optionale Ersatz-Powerbank | 15-25 EUR | Laufzeit mit realer Last messen und [Bedarf berechnen](../Documentation/Guides/Elektronik-Strombudget.md) |
| Sicherungen und Halter | Angebot nach Auslegung | F10, F20 und F21 einzeln nach Leitung, Stecker, Einschaltstrom und Abschaltvermoegen auslegen. |

## Elektronik - Luefter und Audio

| Komponente | Preis ca. | Hinweis |
| --- | --- | --- |
| 40-mm-Luefter, 5 V PWM | Angebot einholen | Dieselbe Position wie E12 im Prototyp. Mit einem Muster beginnen. |
| 5V DC Radialluefter (Blower 4010/5015) | 5-8 EUR | Nur separate Ultraschall-Versuche |
| 5V USB Ultraschall-Vernebler (Mist Maker) | 5-10 EUR | Wasser-Versuch, nicht PMI-Arbeitsbasis |
| PAM8403 Verstaerker + Lautsprecher | 5-8 EUR | Optional: Voice |
| MAX4466 Mikrofon | 7-10 EUR | Optional: Voice Changer |
| USB-Soundkarte (fuer Pi) | 5-8 EUR | Optional: Audio Output |

## Elektronik - Kabel und Stecker

| Komponente | Preis ca. | Hinweis |
| --- | --- | --- |
| JST-XH Stecker Kit (2/3/4-Pin) | 8-12 EUR | Signal-Verbindungen |
| XT30 Stecker (5 Paare) | 6-10 EUR | Power zwischen Modulen |
| XT60 Stecker (1 Paar) | 2-3 EUR | Hauptbatterie-Anschluss |
| Kabel Set (AWG 18, 22, 26) | 10-15 EUR | Power + Signal |
| Schrumpfschlauch Sortiment | 5-8 EUR | Isolierung |
| Spiralschlauch (6 mm) | 5-8 EUR | Kabelfuehrung im Suit |

## Unteranzug und Befestigung

| Material | Preis ca. | Hinweis |
| --- | --- | --- |
| Schwarzer Morphsuit/Kompressions-Suit | 20-40 EUR | Basis-Unteranzug |
| Verstellbarer Kostuemguertel | 30-60 EUR | [Gurtfuehrung](../Documentation/Guides/Unteranzug-Befestigung.md) mit Oberschenkeln und im Sitzen testen |
| 25 mm Nylon-Gurtband (5 m) | 8-12 EUR | Befestigungsgurte |
| Quick-Release Schnallen (10x) | 8-15 EUR | ITW Nexus / Duraflex |
| Industrial Velcro / 3M Dual Lock | 10-15 EUR | Mittlere Teile |
| Neodym-Magnete 10x3 mm (30x) | 10-15 EUR | Leichte Teile |
| 6 mm EVA-Foam (Polsterung) | 8-12 EUR | Innenauskleidung |
| Airsoft Helm-Padding Kit | 10-15 EUR | Memory-Foam Pads |
| Optionaler Kostuemverschluss | 5-10 EUR | Mit Handschuhen oeffnen und schnelles Absetzen pruefen. Der Kostuemhelm bietet keinen Aufprallschutz. |

## Komfort und Con-Tag

| Material | Preis ca. | Hinweis |
| --- | --- | --- |
| PCM-Kuehlweste | 100-200 EUR | Platzbedarf und Feuchtigkeit am Muster pruefen, siehe [Kuehlweste und Unteranzug](../Documentation/Guides/Unteranzug-Befestigung.md) |
| Alternative: evaporative Kuehlweste | 30-60 EUR | leichter/guenstiger, aber Verdunstungsfeuchte |
| Taktische Handschuhe (schwarz) | 15-30 EUR | Basis fuer Spartan-Haende |
| Balaclava/Sturmhaube (duenn, schwarz) | 8-15 EUR | unter dem Helm, Schweiss + Halsabschluss |
| Gaffer-Tape (schwarz) | 10-15 EUR | Con-Reparaturkit |
| Kabelbinder-Sortiment (schwarz) | 8-10 EUR | Con-Reparaturkit |

<a name="v3-zusatz-hardware-ar-pov-profi"></a>

## Optionale Technik fuer V3

Waehle einzelne Funktionen aus dem [V3-Entwurf](../Documentation/Guides/V3-Systemarchitektur.md).
Ein Kamerabild auf einem Display ist ein [stationaerer Versuch](../Documentation/Guides/Elektronik-AR-Display.md).
Lass die direkte Sicht beim Gehen frei. Plane Versorgung und Rechner
je nach gewaehltem Aufbau nur einmal ein.

| Komponente | Preis ca. | Hinweis |
| --- | --- | --- |
| Raspberry Pi 5 (8 GB) | 180-210 EUR | Rechner fuer den Kameraversuch auf der Werkbank |
| Pi Camera Module 3 (CSI) | 30-40 EUR | Passthrough-Kamera |
| Aktiver Kuehler fuer Pi 5 | 6-10 EUR | Luftweg und Temperatur am geplanten Einbauort unter Last pruefen |
| Helm-Display 5-7" (HDMI/DSI) | 40-80 EUR | je nach Optik-Konzept |
| ESP32 Dev Board | 8-12 EUR | SensorFeeder (IMU, Akku, Luefter) |
| MPU6050 IMU-Modul | 5-8 EUR | Beschleunigung und Drehrate |
| 5V/5A Step-Down (Pololu D24V50F5/UBEC) | 15-25 EUR | LiPo -> 5V-Schienen |
| 3S LiPo 5.000 mAh (XT60) | 35-50 EUR | nur mit BMS/Schutz, siehe Batterie-Guide |
| LiPo-Balancer-Ladegeraet | 30-50 EUR | NIE im Kostuem laden |
| 20.000 mAh USB-C PD Powerbank | 30-50 EUR | Alternative zur LiPo-Loesung |
| Mini-Action-Cam (POV) | 150-400 EUR | autark, Insta360/DJI, optional |
| Voice-Changer-Modul | 20-40 EUR | falls nicht DIY ueber PAM8403/MAX4466 |

## Schuhe

Probiere zuerst ein vorhandenes Paar mit den vorgesehenen Socken. Plane
fuer die [abnehmbaren Schuhabdeckungen](Shoes.md) Papier, EVA-Reste oder
Druckproben und verstellbare Baender ein. Die Sohle bleibt frei. Pruefe
beim Abrollen, ob sich Kappe und Ferse gegeneinander bewegen koennen.

## Prop-Waffe (optional)

| Material | Preis ca. | Hinweis |
| --- | --- | --- |
| EVA-Foam (diverse Staerken) | 20-40 EUR | Hauptbaumaterial |
| PVC-Rohr (Kern) | 5-10 EUR | Stabilisierung |
| Grundierung + Farbe | 15-25 EUR | Passend zum Armor |

## Produkte fuer Licht

[RGB-Stars, Treiber und Akzentlicht im Produktkatalog](../web/products/).
Die frueheren Beispiel-ASINs werden nicht als gepruefte Angebote weitergefuehrt.

## Bezugsquellen (DE)

| Kategorie | Haendler |
| --- | --- |
| Elektronik | Reichelt, Conrad, Berrybase, Amazon |
| 3D-Druck-Filament | 3D Jake, Bambu Lab Store, Amazon |
| Foam | The Foamory, TNT Cosplay Supply |
| Baumarkt | Hornbach, OBI, Bauhaus |
| Farben/Lack | Baumarkt, Amazon, Airbrush-Fachhandel |
| Magnete | supermagnete.de, Amazon |

<a name="kosten-zusammenfassung-v2-mit-h2c"></a>

## Einkauf fuer zwei gedruckte Unterarmschalen

Angenommen, der Slicer meldet fuer beide Schalen samt Stuetzen 690 g
PETG. Mit 80 g fuer Proben und 240 g passendem Restmaterial fehlen
530 g. Bei 1-kg-Rollen kommt eine Rolle auf die Einkaufsliste.

| Einkaufseinheit | Anzahl | Angenommener Einzelpreis | Betrag |
| --- | ---: | ---: | ---: |
| PETG, 1 kg | 1 | 22 EUR | 22 EUR |
| Gurtband, 5 m | 1 | 9 EUR | 9 EUR |
| Passende Schnallen, 2er-Pack | 2 | 4 EUR | 8 EUR |
| Gemeinsamer Versand | 1 | 6 EUR | 6 EUR |
| **Einkaufsbetrag** | | | **45 EUR** |

Der Entwurf hat zwei Verschluesse pro Seite. Drucker, Werkzeug und
Polster sind vorhanden. Strom und Lackierung sind separat zu kalkulieren.
Fuer einen anderen Entwurf ersetze die Mengen im [Budget-Editor](../web/budget/)
und notiere, welche Angebote noch fehlen.

## Optionales Nebelmodul

Aktuelle Arbeitsbasis, Originalfluid und Zusatzkosten: [Nebel-Einkaufsplan](Mjolnir-Nebel-Einkauf.md). Die Basiskalkulation umfasst dieses Zusatzsystem nicht.
