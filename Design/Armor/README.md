# MJOLNIR-Schalen fuer den Bambu Lab H2C

Das Beispiel verwendet ein synthetisches Profil mit 1,80 m Koerperhoehe. Die **18 STL-Dateien in `STL/` sind Massreferenzen**. Fuer den H2C erzeugt das Skript daraus 44 einzeln benannte Druckproben. Die [aufklappbare Variante](../Clamshell/README.md) hat eigene Masse, Scharniere und eine eigene Teileliste. Beide Varianten sind ungetestete Cosplay-Modelle.

![18 Schalen mit Abmessungen aus den Referenzdateien](Preview.png)

## Vor einer ganzen Rolle PETG

1. **Schuh und Unterarm messen.** Miss den getragenen Schuh an der breitesten Stelle und den Unterarm mit Unteranzug und Polster. Bei der Demo bleiben im Schuhcover auf den geraden Seiten innen 134 x 314 mm, an den Rundungen weniger. Der Unterarm hat innen nominell 135,1 mm Durchmesser. Bei Druckstellen oder einem ovalen Querschnitt die Form anpassen. Eine Skalierung im Slicer veraendert auch Wand und Schlitze.
2. **Einen Ring ausprobieren.** Lade `forearm_l_front.stl` und `forearm_l_rear.stl` getrennt in Bambu Studio. Schneide aus jeder Haelfte dieselben unteren 20 mm heraus. Drucke die beiden kurzen Boegen. Lege sie mit Polster an und fixiere sie provisorisch mit Klett. Die Laengsfugen sind je 1 mm breit. Pruefe, ob sich die Haelften ohne Druck schliessen und selbst wieder oeffnen lassen.
3. **Eine Stosskante testen.** Schneide je 25 mm an den zusammengehoerigen Kanten von `shin_l_front_lower` und `shin_l_front_upper` ab. Halte die Abschnitte aneinander, kontrolliere den Versatz und probiere eine separate Innenlasche. Die Lasche braucht Platz zum Bein. Befestigung, Klebstoff und Dauerhalt sind offen.
4. **Schichtvorschau kontrollieren.** Pruefe zuerst den Kontakt mit der Platte und dann frei beginnende Bahnen. Bei Helm und Visierprobe auf die Innenseite und die Fensterkante achten. Beim Ruecken die oberen Boegen der Lueftungsoeffnungen pruefen. Wo eine Stuetze nach dem Druck unerreichbar waere, zuerst die Ausrichtung aendern. Siehe [H2C-Pruefprotokoll](H2C.md).

## Exporte reproduzieren

Python 3 und OpenSCAD 2021.01 genuegen. Vom Projektverzeichnis aus einen neuen Zielordner verwenden.

```bash
python3 tools/suit_h2c.py --out build/H2C/Armor --check-references Design/Armor/STL
```

Falls OpenSCAD nicht im Suchpfad liegt, ergaenze `--openscad ~/tools/squashfs-root/usr/bin/openscad`. Das Skript kontrolliert Masse, Dreiecke, Kanten und Volumen. In `Teile.csv` stehen die genauen Schalter fuer jeden Export. Ein Fehler stoppt die Veroeffentlichung des Ordners. Der Vergleich mit den Referenzen gilt fuer den gleichen Parametersatz.

Fuer eigene Masse zuerst [das Profil vorbereiten](../Parametric/README.md). `Parameters.scad` bindet `../Parametric/Generated/parameters.scad` ein. Vor einem eigenen Export den Include auf die passende generierte Datei richten. Beide Koerperseiten haben eigene Masse. Nach einer Aenderung die Referenzen mit demselben Profil in einen separaten Ordner exportieren und diesen zum Vergleich verwenden.

```bash
bash Design/Armor/export_stl.sh openscad build/MeineReferenzen
python3 tools/suit_h2c.py --out build/MeineProben --check-references build/MeineReferenzen
```

## Welche Datei gehoert wohin?

In dieser Variante zeigt +Y nach vorn. `l` und `r` bezeichnen die Seiten des Traegers. `lower` liegt am unteren, `upper` am oberen Ende der lokalen Z-Achse. Die geraden Teilungsschnitte haben kein zusaetzliches Spiel. Keine Datei im Slicer spiegeln oder automatisch verkleinern.

| Gruppe | Anzahl | Orientierung und Verbindung |
| --- | ---: | --- |
| Helm und Visierprobe | 2 | Der offene Halsrand liegt unten. Die 2,5-mm-Formprobe hat umlaufend 0,6 mm Abstand in der Vorderansicht. Sie dient zum Anzeichnen und zur Passprobe. Sicht, Belueftung und Halterung sind offen. |
| Brust und Ruecken | 8 | Je vier Viertel. Erst oben und unten derselben Seite anpassen, dann die Mittelfuge. Die Seiten bleiben offen. Oben sind 27 x 4 mm grosse Schlitze fuer eine Probe mit 25-mm-Gurtband. |
| Schultern | 2 | Der weite Rand liegt unten. Der Export dreht die Glocke um 90 Grad in der Plattenebene. |
| Oberarme, Unterarme und Handruecken | 12 | Pro Seite und Koerperabschnitt eine Vorder- und eine Rueckhaelfte. Die Laengsfugen fuer den Einstieg offen halten. |
| Oberschenkel und Schienbeine | 16 | Erst die zwei kurzen Segmente jeder Haelfte anpassen. Die verstaerkte Seite zeigt nach vorn. |
| Schuhabdeckungen | 4 | Vorder- und Hinterteil stehen im Export auf der flachen Oberseite. Zur Anprobe umdrehen. Sohle, Abrollbereich und Fersenbewegung freihalten. |

Diese Schalen haben keine gepruefte Tragfunktion und bieten keinen nachgewiesenen Schutz. Der Helm ist kein Schutzhelm. Eine PETG-Formprobe ist kein Sichtvisier. Fuer einen Aufbau fehlen unter anderem reale Koerpermasse, Befestigungen, ein Ausstiegstest und eine Sichtpruefung.

## Vorschau aktualisieren

Die Uebersicht entsteht aus den STL-Referenzen mit NumPy und Matplotlib. Die separate Blender-Datei `MJOLNIR_Armor.blend` ist ein aelteres Anschauungsmodell. Sie wird beim SCAD-Export nicht aktualisiert.

```bash
python3 Design/Armor/RenderPreview.py --stl-dir Design/Armor/STL --output Design/Armor/Preview.png
```
