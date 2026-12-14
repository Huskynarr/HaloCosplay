# Cosplay-Ruestung fuer den 3D-Druck skalieren und teilen

Bevor du einen ganzen Helm druckst, vergleiche die kleinste Oeffnung im
Modell mit dem Weg, den dein Kopf beim Aufsetzen nimmt. Ein kurzer
Querschnitt aus dem Slicer ist schneller neu gedruckt als die ganze Schale.
Die Methode funktioniert auch bei Armschienen und Schienbeinen.

## Modell importieren und auf Mass bringen

1. **Datei zuordnen.** Modellrevision, Quelle, Seite (links/rechts) und
   zusammengehoerige Dateien erfassen. Bei 3MF aus fremden Projekten die
   uebernommenen Drucker-, Material- und Prozesseinstellungen kontrollieren.
2. **Einheit vor Passform.** [STL speichert keine Laengeneinheit](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-3D-PRINT.htm).
   Importierte Abmessungen in Millimetern an einem dokumentierten Referenzmass
   pruefen. Bei Abweichung die Importeinheit klaeren. Falls die Quelle kein
   Referenzmass liefert, die gemessenen Modellabmessungen als Ausgangspunkt
   fuer die eigene Anpassung dokumentieren. Die Prozentanzeige im Slicer
   allein sagt nichts ueber die reale Groesse.
3. **Innen messen.** Im CAD-Schnitt oder mit dem Messwerkzeug die freien
   Breiten, Tiefen und Hoehen an den Engstellen pruefen. Den Anziehweg, den
   Unteranzug, Polster und Verschluesse mit einrechnen. Die
   [Messanleitung](Mjolnir-Massanpassung.md) hilft bei der Zuordnung am Koerper.
   Am Helm die [Passlehren in Schritt 1](../../BuildGuides/Helmet/Step1.md#skalierung-und-vorbereitung) verwenden.
4. **Anpassung sichern.** Bei einheitlicher Skalierung alle zusammenpassenden
   Modellteile gemeinsam anpassen. Passt nur eine Achse, Engstelle im Modell
   gezielt bearbeiten und Schnittstellen, Wanddicke und Form erneut pruefen.
   Aufnahmen fuer reale Schrauben, Stecker oder Magnete nach dem Skalieren am
   Originalteil auslegen. Arbeitsdatei mit den gewaehlten Abmessungen sichern.

### Beispiel fuer die erste Skalierung

[![Miss Breite und Tiefe am gleichen Ring und die Laenge entlang der Armachse.](Skizzen/Unterarm.svg)](Skizzen/Unterarm.svg)

Dein Unterarmmuster braucht innen 99 mm Breite und 78 mm Tiefe. Im
Modell misst du an derselben Stelle 90 mm und 75 mm. Fuer die Breite
ergibt sich `99 / 90 = 1,10`, fuer die Tiefe `78 / 75 = 1,04`. Verwende
den groesseren Faktor, damit beide Innenmasse erreicht werden.
Eine gleichmaessige Skalierung auf 110 %
ergibt damit 99 mm Breite und 82,5 mm Tiefe. Ausserdem wird aus einer
200 mm langen Schale eine 220 mm lange. Pruefe jetzt die Armbeuge.
Ist die Schiene zu lang, kuerze die betroffene Kante im Modell oder
bearbeite den Querschnitt gezielt.

Mit dem [STL-Skalierungsrechner](../../web/skalierung/) kannst du deine
Innenmasse und die Laenge der Schiene vergleichen. Miss die freie Strecke
zwischen Handschuh und gebeugtem Ellbogen. Bei 210 mm Platz ist die
Schiene im Beispiel 10 mm zu lang. Markiere am Papier, wo die Kante
anliegt, bevor du das Modell aenderst.

Schneide in einer Kopie des Projekts oberhalb und unterhalb der
Engstelle quer durch das Modell. Behalte nur das kurze Zwischenstueck.
Vergleiche die Innenkontur nach dem Druck mit deinem Muster und pruefe
den Handdurchlass. Die Zahlen oben dienen als Rechenbeispiel.

## Drucker-Spezifikationen (H2C)

**Beispiel Bambu Lab H2C.** Laut
[H2C-Handbuch, Abschnitt 6.3](https://csm.bblcdn.com/hub/eff78da43720461787dc8bbe5fa0372d.pdf#page=91)
erreicht das linke Hotend 325 x 320 mm in XY und bis zu 320 mm in Z. Das rechte
erreicht 305 x 320 mm in XY und bis zu 325 mm in Z. Die gemeinsame XY-Flaeche
misst 300 x 320 mm. Wo beide Hotends am selben Teil drucken, begrenzt das
linke auch die gemeinsame Hoehe auf 320 mm. Die gesamten 330 x 320 mm in XY
verteilen sich auf beide Hotends. Die linke und rechte Randzone sind
entsprechend nur mit dem jeweils erreichbaren Hotend nutzbar.

**Methode fuer jeden Drucker.** Waehle das tatsaechliche Maschinen-, Duesen- und
Plattenprofil und weise alle Filamente samt Stuetzmaterial zu. Slice die
endgueltige Orientierung mit Brim, Stuetzen und gegebenenfalls Spuelturm.
Pruefe ausgeschlossene Flaechen, die Z-Hoehe und die belegte Flaeche je Duese.
Verschieben oder drehen kann reichen. Erst wenn keine brauchbare Lage passt,
das Bauteil teilen.

## Filament-Empfehlungen

| Material | Geeigneter erster Versuch | Am Muster pruefen |
| --- | --- | --- |
| PLA oder PLA+ | Passlehren, Verkleidung und feine Details | Verzug bei der erwarteten Lagerung und beim Transport. PLA+-Rezepturen unterscheiden sich je nach Hersteller. |
| PETG | Kandidat fuer Helm- und Ruestungsschalen | Stuetzen vom Sicht- und Kleberand entfernen. Naht, Clips und Lackaufbau am Reststueck pruefen. |
| ASA | Kandidat fuer Teile mit UV- und Waermebelastung | Anforderungen an Druckumgebung und Emissionsminderung klaeren. Lange Kante auf Verzug pruefen. |
| TPU | Flexible Abdeckungen und Blenden | Haertegrad, Foerderweg und Rueckstellverhalten am konkreten Teil pruefen. |

Der [Prusa-Materialvergleich](https://help.prusa3d.com/filament-material-guide)
hilft bei der Vorauswahl. Fuer das konkrete Filament gelten die Herstellerdaten
und das passende Druckprofil. FDM-Druck kann Partikel und gasfoermige Stoffe
freisetzen. Der [NIOSH-Leitfaden fuer Makerspaces](https://stacks.cdc.gov/view/cdc/135072)
beschreibt Massnahmen wie Quellenabsaugung und geeignete Lueftung fuer den
jeweiligen Arbeitsplatz.

## Slicer-Einstellungen (Bambu Studio)

Die Pruefungen sind auch auf andere Slicer uebertragbar. Starte mit dem Profil
fuer Maschine, Duese und Filament. Aendere pro Vergleich moeglichst nur einen
Parameter und beschrifte die Probestuecke.

### Waende und Infill

Die modellierte Wanddicke entscheidet mit, wie viele Bahnen Platz haben. Die
[Erklaerung zu Wandbahnen und Ueberlappung](https://help.prusa3d.com/article/layers-and-perimeters_1748)
zeigt, warum Wandzahl mal Duesendurchmesser keine Schalendicke ergibt. Im
Schichtbild an Kanten, Laschen und Schraubaufnahmen nach fehlenden oder
unterbrochenen Bahnen suchen. Bei einer duennen Schale kann der gesamte
Querschnitt aus Wandbahnen bestehen. Infill dort beurteilen, wo der Slicer es
tatsaechlich erzeugt. Breite Deckflaechen auf durchgehende Deckschichten
pruefen. Fehlende Materialstaerke an einem Clip oder einer Aufnahme im Modell
korrigieren und den Ausschnitt erneut drucken.

### Schichthoehe

Als **Beispiel** mit einer 0,4-mm-Duese dasselbe gebogene Schalenstueck
mit 0,20 mm und 0,16 mm Schichthoehe slicen und bei Bedarf drucken. An der
Kurve die sichtbaren Stufen, an der Fuge die Passung und im Slicer den Aufwand
vergleichen. Eine groessere Duese fuer breite Platten nur mit passendem
Profil vergleichen. Dabei die Gravuren, Stege und Rastnasen im Schichtbild
erneut kontrollieren.

### Supports

Normale und baumfoermige Stuetzen an einem kritischen Ueberhang vergleichen.
Die Option fuer Stuetzen nur vom Druckbett kann Inseln ungestuetzt lassen.
Layer fuer Layer pruefen, ob jede neue Insel getragen wird und ob du nachher
an die Kontaktstellen kommst. An einem Visierrahmen oder Clip den
Stuetzabstand und die Kontaktschichten mit dem Filamentprofil beginnen und
am Probestueck abgleichen. Der Visierfalz soll nach dem Entfernen eben bleiben.

### Sonstiges

- **Haftung:** Erste Schicht und Brim im Schichtbild pruefen. Der Brim braucht
  freie Bettflaeche und muss sich an der betroffenen Kante entfernen lassen.
- **Oberflaeche:** Die Schichtnaht auf eine spaeter bearbeitbare Seitenkante
  legen. Sichtflaechen, Ueberhaenge und den Volumenstrom im Profil pruefen,
  bevor du eine Geschwindigkeit vom anderen Drucker uebernimmst.
- **Vorschau:** Vor dem Druck auf Versatz nach einer Netzreparatur, geschlossene
  Lueftungsschlitze, verschwundene Details und ungestuetzte Innenbereiche achten.

## Grosse Teile splitten

### Bambu Studio Cut Tool (Taste C)

Modell auswaehlen und das Schnittwerkzeug in der Werkzeugleiste oeffnen.
Schnittebene setzen und beide Haelften behalten. Die Haelften benennen und die Ausrichtung als Baugruppe
sichern. Wenn der verwendete Slicer passende Verbinder anbietet, die
Einfuehrrichtung und Restwand im Schnittbild kontrollieren. Die
[PrusaSlicer-Dokumentation zum Schnittwerkzeug](https://help.prusa3d.com/article/cut-tool_1779)
zeigt denselben Grundablauf mit Verbindern in einem anderen Slicer.

<a name="meshmixer-kostenlos-autodesk"></a>

### Best Practices beim Schneiden

- Eine Panelkante oder gut zugaengliche Flaeche fuer die Klebenaht suchen.
  Visierfalz, Clips, Lueftungsschlitze und werkzeuglos zu oeffnende Fugen
  moeglichst in ganzen Bauteilen lassen. Bei einer gekruemmten Teilung die Fuge
  im Modell anlegen.
- Schnittflaeche, Klebeflaeche und Einschubrichtung zusammen planen. Passstifte
  dienen der Ausrichtung. Bei einer duennen Wand kann eine separat getestete
  Lasche sinnvoller sein als eine Vertiefung fuer einen Stift.
- Zwei kurze Gegenstuecke in der beabsichtigten Orientierung und im
  Endmaterial drucken. Sie sollen ohne Zwang buendig schliessen und beim
  Probeverbinden in Position bleiben. Falls Finish auf die Fuge kommt, an
  der Probe auch diesen Schichtaufbau testen.

## Druckorientierung

Vergleiche bei kritischen Teilen zwei Lagen. Achte auf Schichtgrenzen in
Biegezonen, Standflaeche, Stuetzspuren und Zugaenglichkeit der Stuetzen. Ein
kleines Muster in Druckrichtung zeigt, ob die reale Lasche beim vorgesehenen
Einbau aufreisst.

| Bauteil | Beim Slicen vergleichen | Nach dem Probedruck pruefen |
| --- | --- | --- |
| Helmkalotte und Visierrahmen | Stabile Schnittkante oder geneigte Lage. Stuetzen vom optischen Rand fernhalten, soweit die Vorschau das zulaesst. | Falz und Clipsitz mit einem Visierstueck abgleichen. Klebenaht trocken ausrichten. |
| Brust und Ruecken | Panelkante unten oder geneigte Lage. Gurtaufnahme und Gegenfuge auf getrennten Schnitten ansehen. | Teile ueber dem Unteranzug anhalten. Fuge unter leichter Bewegung und Gurtzug pruefen. |
| Schulterplatte | Oeffnung unten oder seitlich geneigt. Stuetzen im Inneren erreichbar halten. | Beim Armheben auf Kollision mit Hals und Brustplatte pruefen. |
| Unterarm und Schienbein | Auf dem offenen Ende oder liegend vergleichen. Auflage und Schichtverlauf an Verschlusslaschen ansehen. | Schliesst das Teil am Unteranzug und bleibt Platz fuer die Gelenkbewegung? |
| Handplatte und Zierblende | Flach oder leicht geneigt. Sichtseite und Befestigungskante gegeneinander abwaegen. | Am Handschuh anhalten und Faust schliessen. Kanten und Befestigung duerfen dabei nicht stoeren. |

## Multi-Plate Workflow

Proben auf eine eigene Platte legen. Serienplatten nach Baugruppe, Seite und
Profil benennen. Zusammenpassende Teile koennen sich eine Platte teilen,
wenn Stuetzen, Brims und Spuelturm Platz haben. Fuer die ersten grossen Teile lieber je Teil eine eigene Platte verwenden. Beim
[Druck nach Objekt](https://help.prusa3d.com/article/sequential-printing_124589)
muessen Druckkopf und Achse bereits fertige Teile auf der konkreten Maschine
umfahren koennen. Einstellungen und Kollisionswarnungen des Slicers pruefen.
Bei unklarem Freiraum schichtweise oder getrennt drucken.

## Geschaetzte Druckzeiten und Filamentverbrauch

Nach dem Slicen pro Platte Revision, Material, Duesengroesse, Gramm und
geschaetzte Maschinenzeit notieren. Modell, Stuetzen und etwaigen Spuelabfall
getrennt erfassen, sofern der Slicer sie getrennt ausweist. Bei mehreren
Platten nur die tatsaechlich vorgesehenen Jobs addieren. Nach den ersten
Platten Schaetzung und Ist-Werte vergleichen. Probedrucke, Plattenwechsel,
Zusammenbau und Nacharbeit separat planen.

### Kostenabschaetzung Filament

Den Verbrauch je Material in Kilogramm mit dem eigenen Einkaufspreis je
Kilogramm multiplizieren. Probe- und Wiederholungsdrucke als eigene Posten
kalkulieren. Die [Projektkonfiguration](Mjolnir-Konfiguration.md#budget-und-nachweise-je-projekt)
beschreibt, wo die Werte in die eigene Stueckliste einfliessen.

### Zeitoptimierung

Zuerst unterschiedliche Lagen und Teilungen slicen. Eine Lage mit weniger
Stuetzen kann Nacharbeit und Material sparen. Bei optionalen Details eine
groessere Schichthoehe oder Duese anhand derselben Testflaeche vergleichen.
Fuer die Planung zaehlt die Vorschau des gewaehlten Jobs samt gemessener
Nacharbeit.

## Haeufige Probleme und Loesungen

| Befund | Naechster Versuch |
| --- | --- |
| Ecken heben sich | Erste Schicht, Plattenzustand und Filamentprofil pruefen. Brim oder andere Lage an einem Ausschnitt vergleichen. |
| Riss entlang einer Schicht | Kritisches Teil aussondern. Lage, Filamentzustand und Profil pruefen und den belasteten Ausschnitt erneut drucken. |
| Stuetzen reissen Material aus dem Visierfalz | Kontaktstellen in der Vorschau ansehen. Lage oder Stuetzprofil aendern und die Kante erneut drucken. |
| Fuge klemmt nur am Druckbett | Abgekuehlte Probe messen. Erste Schicht und Ueberstand am Fuss pruefen, bevor du die ganze Geometrie skalierst. |
| Clip passt trocken, klemmt nach Finish | Beschichtung am Sitz aussparen oder das Spiel an einer fertig beschichteten Probe korrigieren. |
| Kontur oder Schlitze fehlen | Modellbreite und Bahnen im Schichtbild vergleichen. Geometrie oder Duesenprofil anpassen. |

## STL-Quellen

[STL-Quellen und Import](../../Resources/STL-Quellen.md) erlaeutert
Modellauswahl, Paketumfang und die Ablage von Original und Arbeitskopie.
Weiter mit [Helm Schritt 1](../../BuildGuides/Helmet/Step1.md) oder mit dem
[gedruckten Ruestungsbau](../../BuildGuides/Armor/Step2.md).
