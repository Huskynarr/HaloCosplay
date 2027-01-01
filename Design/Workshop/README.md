# CAD-Bausaetze fuer Halo-Cosplay

Die [Modelluebersicht](../../web/modelle/) zeigt die Baugruppen aus den
tatsaechlichen STL-Dateien. Im Repository liegen die [ZIPs, PDF-Schablonen
und 3D-Ansichten](../../web/modelle/dateien/) zusammen. Jede ZIP enthaelt
eine STEP-Baugruppe in Montagelage, einzelne STL in Drucklage, eine
Teileliste, Montagehinweise und die Simulation aus Bambu Studio.

[Erstes Projekt ohne Vorkenntnisse](../../Documentation/Guides/Einsteiger.md).
Beginne im ZIP mit **Bauplan.pdf**. Die Bilder zeigen pro Schritt neue Teile
in Orange. In **Liesmich.txt** findest du die gleichen Schritte und die
genauen Dateinamen. Nur **Schablonen.pdf** ist zum Ausschneiden gedacht.

Alle Formen sind eigenstaendige, vereinfachte Fanentwuerfe. Die Masse
sind synthetisch. Geometriepruefung und Slicer ersetzen weder die Anprobe
noch einen realen Druck. Keine Schutzausruestung oder bestaetigte Passform.

## Wo anfangen?

| Bauprojekt | Einstieg | Teile fuer den naechsten Schritt |
| --- | --- | --- |
| [Der Gebieter](../../web/modelle/#gebieter) | Visierumriss auf Papier an die Augenlinie halten, vier Kiefer am Pappkopf pruefen | Eigene Brust- und Hueftplatten, Arm- und Beinmodule mit Wadenblenden |
| [Master Chief und Spartans](../../web/modelle/#mjolnir) | Helm und Torso in Mark VI GEN3 oder Mark VII waehlen | Beide nutzen die Arm- und Beinmodule mit dem Praefix `chief-` |
| [Fahrzeuge](../../web/modelle/#fahrzeuge) | Standflaeche abkleben, Sockel oder Rahmen zuerst aufstellen | Ghost mit 250 mm Nennbreite, Warthog mit 250 mm Laenge, beide ohne Antrieb oder Tragfunktion |
| [Requisiten](../../web/modelle/#requisiten) | Handschuh und Schulterplatte am EVA-Umriss pruefen | Starre PETG-Teile bleiben in der Ausstellung. Keine funktionsfaehigen Mechanismen |
| [Schuhe und Probe](../../web/modelle/#schuhe-und-proben) | Baender durch die Gurtprobe ziehen und Lasche mit Klett testen | Offene Zehenkappe und Ferse getrennt anpassen, optionale Magnettasche zuerst am Tisch pruefen |

### Anprobe vor der ersten vollen Platte

1. Die PDF bei 100 % auf A4 drucken. Die Linie muss genau 100 mm messen.
   Die Innenrahmen benachbarter Blaetter ueberlappen sich um 10 mm.
2. In den Arm- und Beinpaketen zeigen die Linien den echten Querschnitt
   beider Schalen **10 mm ueber der jeweiligen Unterkante**. Schneide die
   beiden Innenkonturen aus Karton aus. Die untere Haelfte des Blatts
   ist vorn. Seitenfugen offen halten. Fuehre die beiden Teile von vorn
   und hinten an den bekleideten Arm oder das Bein heran.
3. Lege die geplante Polsterung dazwischen. Zeichne auf beiden Seiten
   an, wo eine Kante zuerst drueckt. Beispiele sind Handgelenk und
   Knoechel. Den Engpass an der entsprechenden Seite aendern, dann die
   neue Kontur vergleichen. Pruefe auch die breiteste Stelle und das
   Abwinkeln mit einem Muster in voller Laenge.
4. Die PDF fuer die Helme zeigt den Sichtausschnitt in der Vorderansicht,
   die fuer den Torso die Zierplatten mit Lackkanten. Diese Projektionen
   sind keine Abwicklung der gewoelbten Ruestung.
5. Als erste Druckprobe einen Ausschnitt um einen Schlitz oder eine
   Trennfuge im Slicer ausschneiden. Das Band darf weder klemmen noch
   ueber scharfe Kanten laufen. An der Gurtprobe passen nominell 15, 20
   und 25 mm. Eine 10 x 3 mm grosse Scheibe in der geschlossenen Tasche
   dient nur zur Ausrichtung einer textil gehaltenen Zierlasche.
   Beachte die [Hinweise zu Magneten](../../Materials/Shoes.md).

Mehr zur [Montage und zu den Dateinamen](Montage.txt). Ein `l` oder
`r` bezieht sich an der Ruestung immer auf die tragende Person.

## Eigene Masse verwenden

Die Befehle laufen vom Repository-Stamm aus. Python 3.12 und eine
separate Umgebung halten CadQuery von den Handbuchwerkzeugen getrennt.

```bash
python3.12 -m venv build/cad-env
source build/cad-env/bin/activate
python -m pip install -r Design/Workshop/requirements.txt
cp Design/Workshop/Demo.json build/masse.local.json
cp Design/Workshop/Optionen.json build/optionen.local.json
```

Bearbeite die Kopien vor dem Erzeugen der Baugruppen. Alle Werte sind
Millimeter. Fuer den menschlichen MJOLNIR-Bauweg akzeptiert das Skript
auch das vollstaendige V4-Profil mit `measurements_mm`. Der Gebieter
nutzt ein eigenes Modell fuer die abweichende Kopfform und Silhouette.
Das separate Skript liest die Koerpermasse der tragenden Person.
Es aendert den V4-Konfigurator und dessen Ausgaben nicht.

- Kopf, Brust, Bauch und Huefte brauchen jeweils Breite und Tiefe.
  Die Torsohoehe bestimmt die Hoehen der drei Plattenpaare.
- Arm- und Beinumfaenge werden mit Umfang geteilt durch 2 pi in
  Ersatzradien umgerechnet. Das ist bei ovalen Querschnitten ungenau.
  Kontrolliere deshalb die Kartonprobe auf beiden Achsen. Laengen und
  Umfaenge links und rechts getrennt eingeben. Die Koerpergroesse allein
  skaliert keine Teile.
- `padding` (10 bis 24) ist der Zuschlag je Seite, `wall` (2,4 bis 4)
  die nominelle Wand der Ruestung. An Schraegen und Reliefs variiert sie.
- `boot_width_l/r` und `boot_length_l/r` am eigenen Schuh aussen messen.
  `shoe_gap` (5 bis 14) gibt seitlichen Spielraum. `toe_height_l/r`
  (65 bis 110) ist die Oberkante der Kappe ab Boden ohne Zierleiste.
  Kappe und Ferse beginnen 18 mm ueber dem Boden. Die Ballenfalte muss
  auch beim Abrollen frei bleiben.
- `magnet_d` (8 bis 12) und `magnet_h` (2 bis 4) sind die Nennmasse
  der Scheibe. Die Tasche hat 0,48 mm zusaetzlichen Durchmesser und
  0,3 mm zusaetzliche Tiefe. Erst mit einem gleich grossen Kunststoffrest
  pruefen. Fuer Klett entfallen alle Dateien mit `tasche` oder `deckel`.
- `ghost_width` und `warthog_length` (je 200 bis 270) aendern jeweils das
  ganze Standmodell. Kontrolliere die tatsaechliche Groesse im STEP,
  besonders die Rundungen an den Aussenkanten.

```bash
python Design/Workshop/make.py --measurements build/masse.local.json \
  --options build/optionen.local.json --out build/anprobe probe schuhe chief-arme
python Design/Workshop/make.py --help
```

Jeder Lauf erwartet einen neuen Ausgabeordner. Die Wertebereiche sind
Eingabegrenzen. Nicht jede Kombination von Massen ergibt ein gueltiges
oder passendes Teil. Bei einer Fehlermeldung zu Kollision, Groesse oder
Volumen die betreffende Baugruppe einzeln pruefen.

## Referenzausgabe, Slicer und Webdateien

```bash
python Design/Workshop/make.py --out build/demo-kits all
xvfb-run -a python Design/Workshop/preview.py build/demo-kits/*
xvfb-run -a python Design/Workshop/slicer.py --app build/squashfs-root \
  --cache build/slicer-cache build/demo-kits/*
xvfb-run -a python Design/Workshop/bauplan.py build/demo-kits/*
python Design/Workshop/pack.py build/demo-kits
python -m unittest discover -s Tests/Automation -p test_workshop_cad.py
```

Die Schritte in `Bauplaene.json` ordnen jede STL genau einmal zu.
Nach einer Aenderung an Text oder Geometrie die Bauplaene erneut
erzeugen und die Bilder kontrollieren. Die Vorschau und die Bilder
im Bauplan brauchen eine OpenGL-Umgebung, etwa Xvfb unter Linux. Fuer die
kleinen WebP-Vorschaubilder in der Navigation braucht `pack.py` FFmpeg. Fuer die
Simulation wird ein entpacktes Bambu-Studio-AppImage mit `AppRun` und den
BBL-Profilen im angegebenen Verzeichnis benoetigt. Referenzversion
02.09.02.65. Das Skript verarbeitet eine STL je Platte. Es steuert keinen
Drucker an. Ergebnis sind Gramm, Sekunden, Plattenhinweis und Pruefsumme
pro Teil. Der Cache beruecksichtigt Version, Einstellungen und STL-Inhalt.

Der Bauraumtest verwendet ein konservatives Arbeitsmass von 290 x 310 x
310 mm je STL in ihrer gelieferten Ausrichtung. Der Export prueft unter
anderem einzelne geschlossene Koerper, Volumendifferenz zum CAD bis 1,2 %,
Ueberschneidungen innerhalb einer Baugruppe und den STEP-Reimport.
Bei Helmen, Fahrzeugen und Requisiten muss jedes Teil ueber Kontakte an
die Baugruppe anschliessen. Ein Kontakt allein belegt keine belastbare
Klebeflaeche. Zwischen verschiedenen Baugruppen, bei Bewegung und unter
Last fehlen reale Pruefungen.

`pack.py` aktualisiert die Dateien in `web/modelle`. Fuer lokale Versuche
eine abweichende Ausgabe mit `--site build/vorschau` waehlen. In die
veroeffentlichte Sammlung gehoeren nur die Beispieldaten.
