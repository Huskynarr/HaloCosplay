# H2C-Pruefprotokoll fuer PETG und 0,4-mm-Duese

Stand 19. Dezember 2026, synthetisches Demoprofil. Die [Stueckliste mit Pruefwerten](H2C-Pruefung.csv) enthaelt die Ergebnisse fuer jede Datei. Im ZIP liegen unter `Armor` und `Clamshell` zwei eigenstaendige Entwuerfe. **Fuer die Materialplanung eine Variante auswaehlen.** Die Rechnungen setzen einen eigenen Plattenlauf pro Datei voraus.

| Entwurf | Druckdateien | PartBuddy meldet Ueberhaenge | Bambu Studio warnt ohne Stuetzen | PETG laut Vergleichsrechnung | Druckzeit |
| --- | ---: | ---: | ---: | ---: | ---: |
| Armor, offene Schalen | 44 | 6 | 1 | 7,60 kg | ca. 235 h |
| Clamshell, aufklappbar | 46 | 44 | 42 | 7,27 kg | ca. 235 h |

Die Vergleichsrechnung verwendet Baumstuetzen fuer die 43 Teile, bei denen Bambu Studio sonst frei beginnende Bereiche meldet. Bei den uebrigen 47 Teilen verwendet sie den Durchlauf ohne Stuetzen. Alle 90 ausgewaehlten Durchlaeufe endeten ohne Slicer-Warnung. Das sagt nichts ueber Haftung, Verzug, Entformung oder die Tragfaehigkeit der Naehte aus. Fehlversuche, spaetere Anpassungen und Tests sind in den Summen nicht enthalten.

## Vier Dateien mit fester Lage

Die Masse beziehen sich auf das **Zentrum des umschliessenden Rechtecks** in der XY-Ebene, gemessen von der linken unteren Ecke der H2C-Platte. Das Bauteil auf Z = 0 absetzen. Die originale STL-Ausrichtung beibehalten, das Modell verschieben und die automatische Neuanordnung ausschalten.

| Datei | Lage im Vergleichslauf | Grund |
| --- | --- | --- |
| `Armor/shoulder_l.stl` und `Armor/shoulder_r.stl` | X 175, Y 160 mm, lange Achse entlang Y | Die Automatik drehte die Teile auf 312,4 mm Breite einschliesslich der vom Slicer beruecksichtigten Randflaeche. Damit verlassen sie die gemeinsame Druckflaeche. |
| `Clamshell/thigh_r_front_lower.stl` | X 175, Y 160 mm, Baumstuetzen | Bei automatischer Anordnung lagen Bahnen ausserhalb des zulaessigen Bereichs. Der zentrierte Lauf gelang. |
| `Clamshell/upperarm_r_rear.stl` | X 175, Y 160 mm, Baumstuetzen | Die gestuetzte Variante wurde in dieser Lage geprueft. |

## Was vor dem Druck zu pruefen ist

- **Helm** - Bei der offenen Schale kostet die Stuetze in der Simulation rund 124 g zusaetzlich. Im Schichtregler zuerst den oberen Fensterrand, dann die Kuppel kontrollieren. Pruefe, ob die Stuetzen durch die Halsoeffnung wieder herauspassen.
- **Scharnier und Schieber** - Schicht fuer Schicht die Unterseite jeder Rolle pruefen. Keine eingeschlossenen Stuetzreste im Stiftkanal oder in der Schiene einplanen. Vor einer ganzen Beinhaelfte nur einen kurzen Abschnitt mit benachbarten Rollen testen.
- **Lange Schalen** - Die erste Schicht mit Brim ansehen. Bei einer schmalen Auflage die Stabilitaet des hohen Teils und die Zugaenglichkeit der Stuetzen vor dem Start beurteilen. Jede Aenderung von Ausrichtung, Brim, Material oder Stuetzprofil braucht eine neue Vorschau.
- **Materialbedarf** - In der CSV stehen zwei Slicer-Schaetzungen. Ein leeres Baumfeld bedeutet, dass dafuer kein zweiter Durchlauf noetig war. Der Mehrbedarf ist die Differenz der Gesamtschaetzungen einschliesslich moeglicher Aenderungen an der Platzierung. Die Druckzeit ist in Dezimalstunden angegeben.

## So wurde gemessen

1. Die [H2C-Anleitung, S. 91-92](https://csm.bblcdn.com/hub/eff78da43720461787dc8bbe5fa0372d.pdf#page=91) nennt fuer beide Hotends gemeinsam X 25-325 und Y 0-320 mm bei 320 mm Hoehe. Das gewaehlte **Arbeitsmass 290 x 310 x 310 mm** gilt fuer das nackte STL in Exportlage. Brim, Stuetzen und automatische Drehungen veraendern den Platzbedarf.
2. OpenSCAD 2021.01 exportierte binaere STL-Dateien. Der Exporter verwirft Nullflaechen, nicht paarige oder inkonsistent orientierte Kanten und Ueberschreitungen des Arbeitsmasses. Die Volumensummen aller 44 Armor-Segmente stimmen mit den 18 ungeteilten Referenzen ueberein. Das Verfahren ist kein Selbstschnitt- oder Passformtest.
3. [SolidCraft CLI](https://solidcraft.io/) 0.62.0 auf Glaspanzer las 108 STL-Dateien als geschlossene Netze ein. Der Geometriecode von [PartBuddy](https://partbuddy.github.io/de.html) 0.3.0 pruefte die urspruenglichen STL-Dreiecke mit 0,4 mm Duese, 0,9 mm Wandwarnschwelle und 40 Grad Ueberhanggrenze. Fuer die Auflage erhielten nur Dreiecke ganz innerhalb der untersten 0,05 mm eine eigene Markierung. Die Koordinaten blieben unveraendert. Keine der 90 Druckdateien wurde wegen Bauraum, Wandstaerke oder Auflage beanstandet.
4. Bambu Studio 02.08.02.61 lief auf Glaspanzer mit `Bambu Lab H2C 0.4 nozzle`, `Generic PETG`, `0.20mm Standard`, strukturierter PEI-Platte, zwei Wandlinien, 15 % Fuellung und automatischem Brim. Alle 90 Dateien wurden ohne Stuetzen geslicet, die 50 Ueberhangkandidaten zusaetzlich mit `tree(auto)`. In der CSV identifiziert der SHA-256-Wert die gepruefte STL vor der Platzierung.

Die Pruefung umfasst die beiden Schalenserien. X01-Mechanik, Traegerplatte, Beschlaege und Montageansichten sind nicht Teil des Druckpakets. Die X01-Manschetten mit duennen Stellen sowie Beckenrahmen und hinteres Rohr mit Uebermass bleiben konstruktiv offen. Keine Lastfreigabe, kein realer Druck- oder Tragetest.
