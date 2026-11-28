# Selbststaendiges An- und Ausziehen mit offenen Kassetten

Entwicklungsziel ist eine manuell aufklappende Ruestung ohne lose Plattenmontage
und ohne Durchschluepfen durch starre Arm-, Bein-, Hals- oder Schuhroehren.
Alle normalen Verschluesse muessen im bereits angelegten Kostuem erreichbar
sein. Eine Hilfsperson ist bei Entwicklungsproben als Beobachter und zur
Lastuebernahme vorhanden; deren Eingriff zaehlt als nicht bestandene Solo-Probe.
Der spaetere normale Ablauf allein bleibt ein zu pruefendes Ziel.

**Variante mit Bodenrahmen:** Seit 2026-11-17 ist zusaetzlich ein
[Gestell zur Lastableitung bis zum Boden](Exoskelett.md#3a-neues-entwicklungsziel-ruestungslast-zum-boden)
als Entwicklungsziel gewaehlt. Dieser Guide beschreibt den vorhandenen
Schalen-/Textilaufbau. Tragende Beinstrukturen und Fussaufnahmen benoetigen
einen eigenen Einstiegs- und Entlastungsablauf; die bisherigen Aussagen zu
normalen Schuhen und fehlenden starren Gelenkketten gelten fuer den bisherigen
Aufbau. Ein erreichter Solo-Einstieg wird nicht auf den Bodenrahmen uebertragen.

Eine [offene Station](Mjolnir-Einstieg.md) darf ungetragene Kassetten halten und
das Anlegen erleichtern. Sie verriegelt weder eine Person noch deren Schuhe
und benoetigt keine Motoren. Eine gegen Umkippen geeignete Konstruktion wird
mit realen Massen und Bedienkraeften separat ausgelegt.

## 0. Zielbild: sechs Module zum Zuklemmen

**Entscheidung vom 2026-11-23:** Angezogen wird in sechs vormontierten Modulen,
nicht in Einzelteilen. Jedes Modul wird offen angelegt und von Hand
zugeklemmt. Die Kassetten aus den folgenden Abschnitten bleiben die Bausteine;
neu ist, dass sie zwischen den Einsaetzen zu Modulen verbunden bleiben.

| Modul | Enthaelt (IDs aus dem [Systementwurf](Mjolnir-Systementwurf.md)) | Oeffnet | Zielwert Handverschluesse |
| --- | --- | --- | --- |
| M1 Bein links | Oberschenkel, Kniepad, Schienbein (L01-L), Schuhcover (F01-L) | Entlang einer durchgehenden Seite; Bein wird seitlich eingelegt | 3 |
| M2 Bein rechts | Wie M1 (L01-R, F01-R) | Wie M1 | 3 |
| M3 Torso | Traeger und Ruecken (T01), Seitenfluegel mit Fronttueren (T02), Schulterhauben (S01), Guertelschuerze (H01), Servicepod (E01) | Vorn, wie in [Einstieg](Mjolnir-Einstieg.md) | 3 |
| M4 Arm links | Oberarm, Ellbogenabdeckung, Unterarm (A01-L); Handplatte sitzt am Handschuh | Entlang der Innenseite; Arm wird eingelegt | 2 |
| M5 Arm rechts | Wie M4 (A01-R) | Wie M4 | 2 |
| M6 Helm | Helm mit Halsabdeckung | Hintere/untere Schale | 1 |

Die 14 Handverschluesse sind ein Zielwert fuer die Konstruktion, kein
gemessenes Ergebnis. Ob ein Modul mit so wenigen Verschluessen sicher sitzt,
zeigt erst der Prototyp.

Regeln fuer jedes Modul:

1. **Bleibt montiert.** Schalen, Polster, Scharniere, Gurte und Kabel eines
   Moduls werden nach dem Tragen nicht getrennt. Lagerung und Transport
   erfolgen modulweise.
2. **Gelenke bleiben weich.** Innerhalb eines Moduls verbinden Textil oder
   weiche Abdeckungen die Schalen ueber Knie, Ellbogen und Knoechel. Ein Modul
   ist keine starre Roehre und keine starre Gelenkkette.
3. **Eine Oeffnungsseite.** Alle Schalen eines Moduls oeffnen zur selben Seite
   und parken dort selbsthaltend, damit Arm oder Bein in einem Zug eingelegt
   wird. Kein Durchschluepfen, auch nicht durch das Schuhcover.
4. **Verschluesse vorn und einzeln loesbar.** Jeder Verschluss ist im
   angelegten Kostuem erreichbar und oeffnet ohne Strom und ohne Werkzeug.
5. **Ein Einhaengepunkt zum Nachbarn.** Beinmodule haengen am Hueftgurt des
   Torsomoduls, Armmodule an dessen Schulteraufnahme. Die Verbindung traegt
   das Modulgewicht und loest einzeln.
6. **Elektrik je Modul.** Hoechstens ein Stecker zum Torso; ein nicht
   gestecktes Modul darf nichts anderes ausser Betrieb setzen.

Reihenfolge: Unteranzug, Schuhe und Handschuhe anziehen, dann M1 und M2 im
Sitzen, M3 an der Station, M4 und M5 (der weniger geschickte Arm zuerst), M6
zuletzt. Ausziehen in umgekehrter Reihenfolge. Die Einzelschritte in
Abschnitt 4 gelten weiter; sie fallen innerhalb eines Moduls zusammen.

**Sammelverschluss (Entwicklungsoption).** Ein Hebel je Modul, der alle
Schalen dieses Moduls gemeinsam spannt, wuerde die Zahl der Handgriffe auf
sechs senken. Er kommt erst in Frage, wenn das Modul mit Einzelverschluessen
funktioniert, und jede Schale behaelt ihre eigene Freigabe: Ein klemmender
Hebel darf kein ganzes Bein einschliessen.

**Mit Eigenbau-Beinantrieb X01.** Das [Gestell](Exoskelett-Eigenbau.md) wird
vor den Beinmodulen angelegt und zaehlt als eigenes, siebtes Modul. Ob die
Beinschalen spaeter direkt an dessen Streben sitzen und Bein und Antrieb zu
einem Modul werden, ist offen; dafuer muessen Achslage und Freigang am
gebauten Gestell feststehen.

**Stand:** Zielbild und Regeln sind festgelegt. Der
[Clamshell-Generator](../../Design/Clamshell/README.md#sechs-module) erzeugt
alle sechs Module als Bauraummodelle mit Laschen, Verschlussflaechen und
Freischnitten an Ellbogen und Knie. Alle Schalen haben gedruckte
Scharnieraugen fuer einen Stift, die Rueckenfluegel des Torsos laufen auf
T-Schienen an einer Traegerplatte, zu lange Teile lassen sich an einer
Ueberlappungsfuge teilen, und der Export nennt Druckplan und Schalenmassen. Es sind Huellen aus den Profilmassen:
Laschen sind nicht bemessen, ein Verschluss ist nicht ausgewaehlt (die Flaechen
bleiben ungebohrt, bis dessen Lochbild eingetragen ist), dem Torso fehlen
Gurtzeug und Rastungen, dem Helm Visier und Polster. Gedruckt oder anprobiert
ist nichts davon. Das Armmodul ist der erste Prototyp (Abschnitt 6), weil es
am leichtesten ist und das Gegenhandproblem sofort zeigt.

## 1. Gemeinsame Konstruktion jeder Kassette

Jede Baugruppe besteht aus einer gepolsterten hinteren Auflage, einer
aufklappbaren Vorder-/Aussenschale, einem dauernd verbundenen Scharnier, einem
manuellen Verschluss und einem loesbaren Offenhalter. Die exakte Fuge liegt
moeglichst in einer vorhandenen Halo-Paneeltrennung. Die Aussengeometrie folgt
der ausgewaehlten Referenz; Achsen und Innenaufnahmen folgen der Bedienbarkeit.

| Element | Konstruktion und Zweck | Vor Fertigung festzulegen |
| --- | --- | --- |
| Hintere Auflage | Breite austauschbare Polster und textile Lastanbindung; keine schmale Knochenklemme | Kontaktflaeche, reale Querschnitte, Aufhaengung und Masse |
| Scharnier | Seitlich/laengs; echte Kaufgelenke oder bemessene Metallaufnahme fuer die kosmetische Tuer | Achsversatz, Lochbild, Befestigung und Schalenverstaerkung |
| Verschluss | Einhandbedienbarer mechanischer Rast-/Spannverschluss mit eigener Sicherung | Erreichbarer Ort, Betaetigungsweg und reale Kraft |
| Offenhalter | Formschluessiger Parkanschlag mit erreichbarer Freigabe; bleibt ohne Festhalten offen | Oeffnungswinkel, Haltekraft und Kleidungsfreiheit |
| Innenhalterung | Auf der Verschlussseite vollstaendig oeffnende textile Verbindung mit gefangenem Gurtende | Kein verbleibender Ring hinter der geoeffneten Schale |
| Fugenfuehrung | Kurze Ausrichtungslaschen mit Freigang; keine verfangende Hakenleiste | Passung nach Polster, Unteranzug und Lackierung |
| Kabel | Leitung an Auflage; Scharnierquerung nur mit geschuetzter beweglicher Reserve und Zugentlastung | Biegeradius, kompletter Bewegungsweg und austauschbarer Stecker |
| Entkopplung | Textil oder weiche Abdeckung zwischen benachbarten Schalen | Knie-/Ellbogenbewegung ohne gemeinsame starre Koerperachse |

Passive Neodym-Magnete sind als Anlegehilfe vorgesehen: Beim Zuklappen ziehen
sie die Fugen zusammen, kurze Fuehrungslaschen richten die Schalen aus. Danach
wird der erreichbare mechanische Rast-/Spannverschluss geschlossen. Leichte
kosmetische Abdeckungen koennen abnehmbar magnetisch gehalten werden. Der
eigentliche Schalenverschluss bleibt mechanisch eindeutig. Ein Motor,
Magnetstrom oder Funkbefehl darf zum Oeffnen nicht notwendig sein.

Magnethalter erhalten eine mechanische Rueckhaltung und eine mit Handschuhen
bedienbare Loeselasche. Bei der Kassette zuerst die mechanische Verriegelung
oeffnen, dann die Magnetkontakte durch kontrolliertes Abheben trennen und die
Schale offen parken. Magnete duerfen weder den Offenhalter zuziehen noch den
radialen Ausstieg durch zusaetzliche geschlossene Haltebaender verhindern.
[Magnetgroessen, Halteraufbau und Vergleichsprobe](Unteranzug-Befestigung.md#neodym-magnete)
sind im Befestigungs-Guide beschrieben. Der separate
[Magnetbaukasten](../../Design/Components/README.md#magnetpaar-zum-leichteren-anlegen)
liefert vier parametrisierte Druckteile fuer die erste Passprobe. Deren Montage
an verstaerkten Flaechen ist am jeweiligen Schalenmodell noch anzupassen;
die Clamshell-Bauraumhuellen enthalten diese Aufnahmen nicht automatisch.

Kein Innengurt darf beim Oeffnen einen geschlossenen Ring hinterlassen. Ein
Gurtende bleibt an der Kassette, das andere wird vollstaendig ausgeklinkt und
in einer offenen Parkaufnahme gehalten. Die Hand oder der beschuhte Fuss muss
die offene Schale radial verlassen koennen. Die Vorgabe betrifft Ruestung
und deren Halterungen; Unteranzug, normale Schuhe und textile Handschuhe
werden vor der Ruestung angelegt.

## 2. Aufteilung und erreichbare Bedienpunkte

| Baugruppe | Oeffnung und Aufhaengung | Bedienpunkt und Besonderheit |
| --- | --- | --- |
| Oberarm links/rechts | Je eigene Clamshell, an der Schulter textil aufgehaengt; aeussere Laengsachse | Vorne/innen mit Gegenhand; Schulterhaube bleibt dabei offen geparkt |
| Unterarm links/rechts | Vollstaendig geteilte Schale; Hinterauflage separat stabilisiert | Vorne/innen, mit anderer bereits geruesteter Hand erreichbar; Handgelenk bleibt frei |
| Handruecken | Leichte Platte auf seitlich aufklappender oder fest am Handschuh sitzender Aufnahme | Kein nachtraeglich enger Handgelenksring; Finger- und Daumenbeugung bleiben frei |
| Oberschenkel links/rechts | Geteilte Schale an textiler Hueftaufhaengung; keine starre Hueftachse | Vorder-/Innenseite; vor der Fronttuer und vor den Armschalen schliessen |
| Knie | Leichtes Pad auf separater flexibler Aufnahme, nur an einer geeigneten Textilzone fixiert | Keine starre Verbindung von Ober- zu Unterschenkel; kein durchzuziehender Haltering |
| Schienbein links/rechts | Geteilte Schale, seitliche Laengsachse; Gelenkbereich zum Fuss frei | Von vorne in sitzender Pose erreichbar; zwei Verschluesse nur bei erreichbarer gemeinsamer Bedienung |
| Schuhcover | Geteilte Fersen-/Seitenteile mit oeffnendem Spannbereich; normale Schuhsohle bleibt nutzbar | Verschluss oben/seitlich; keine unloesbare Schlaufe unter der Sohle, kein Anheben des Fusses durch einen Ring |
| Schulterhaube | Nach aussen geparkte, textile/schwimmende Aufnahme | Frontseitige Zuglasche; Rueckholung ohne Griff hinter Ruecken oder Nacken |
| Torso | Fronttueren, verschiebbare Seitenfluegel und vollstaendig oeffnende Gurte | Alle primaeren Bedienpunkte vorne; Frontakkus und Schalter separat zugaenglich |
| Helm und Hals | Oeffnende untere Hinter-/Seitenschale und offene Halsabdeckung oder passende weite Unterkante | Manuell auch mit Handschuhen abnehmbar; kein enger starrer Halsring |

Die Tabelle ist eine Funktionsaufteilung. Ein gekaufter STL-Satz mit vorhandenen
geschlossenen Rohren erfuellt sie noch nicht. Dafuer muessen Trennfugen,
Wandverstaerkungen, Scharnieraufnahmen, Polster und echte Kaufverschluesse
im jeweiligen Detailmodell konstruiert und am Prototyp nachgewiesen werden.

## 3. Das Gegenhandproblem und die letzte Hand

Der Ablauf muss schon bei der zweiten Armschale funktionieren, wenn die erste
Hand bereits Handschuh und Unterarmruestung traegt. Deshalb entstehen die
Greif-/Entriegelungsproben vor dem fertigen Lackieren und mit den vorgesehenen
Handschuhen. Schmale versenkte Druckpunkte und winzige Splinte sind ungeeignet,
wenn sie sich im Versuch nicht eindeutig bedienen lassen.

1. Textile Handschuhe vor den Unterarmschalen anziehen. Handrueckenplatten
   koennen dauerhaft am Handschuh befestigt sein, sofern der Griffversuch passt.
2. Verschluesse des weniger geschickten Arms zuerst mit der freien Gegenhand
   schliessen. Handgelenk nicht zwischen Handschuh und Unterarmschale verriegeln.
3. Die zweite Unterarmschale mit der schon geruesteten Gegenhand schliessen.
   Dazu eine passende Griffmulde und eine ausreichend freie Betaetigung vorsehen.
4. Schulterhauben erst danach ueber vordere erreichbare Laschen absenken und
   sichern. Es darf kein letzter Verschluss hinter einer bereits geschlossenen
   Haube oder am oberen Ruecken verbleiben.
5. Beide Armverschluesse unmittelbar wieder allein loesen. Misslingt ein Griff,
   werden Position oder Mechanik geaendert; eine Hilfsperson im normalen Ablauf
   ist keine Erfuellung des Entwicklungsziels.

Bei eingeschraenkter beidseitiger Reichweite ist eine passive Stationsauflage
zulaessig, die nur die offene Kassette positioniert. Ein stationaerer Griff
kann einen klar getrennten einzelnen Verschluss betaetigen; eine verkettete
Zugmechanik fuer den gesamten Anzug ist nicht der Standardentwurf.

## 4. Normaler Ablauf als zu pruefende Reihenfolge

Vorbereitung: Station/Abstellflaeche standsicher, alle Schalen und Innengurte
offen geparkt, Kabel in ihren Haltern. Akkus ausgeschaltet, Schalter vorne
erreichbar. Normale Schuhe, Unteranzug und gegebenenfalls ein unveraendertes
Serien-Exoskelett werden separat angelegt. Das Exoskelett erhaelt keine starren
Verbindungen zu Knie-, Ellbogen- oder Hueftschalen dieses Konzepts.

1. Sitzend die offenen Schuhcover um die beschuhten Fuesse schliessen. Fuss
   und normale Sohle bleiben frei; keine starre Ruestungsroehre durchqueren.
2. Unterschenkel radial in die offenen Auflagen legen; Schalen schliessen und
   von vorne verriegeln. Ein freier Stand bleibt moeglich.
3. Rueckentraeger an der Station aufnehmen, eigenen Hueftgurt vorne schliessen,
   Schultergurte vorne verbinden. Fronttueren und Schulterhauben bleiben offen.
4. Oberschenkelkassetten umlegen und vorne/innen schliessen. Knie-/Hueftbewegung
   und Gurtfreiheit pruefen. Eine Aufhaengung darf die Beinschale vor diesem
   Schritt halten; lose Platten werden nicht erst zusammengeschraubt.
5. Fronttueren schliessen und Seitenfluegel in die Tragposition bringen.
   Kabel, Polster und Gurte duerfen weder Fuge noch Fuehrung blockieren.
6. Textile Handschuhe anziehen, Arme in offene Auflagen legen, zuerst den
   weniger geschickten Arm, dann den zweiten Arm schliessen. Schulterhauben
   mittels vorderer Laschen absenken und sichern.
7. Vorderseitige Akku-/Serviceklappen, Hauptschalter und beide Entriegelungen
   mit kompletten Armen erneut erreichen. Alle offenen Stationsaufnahmen
   freigeben; die Station traegt beim Wegtreten keine Person.
8. Freien Schritt ohne Helm pruefen. Helm zuletzt schliessen, Lueftung und
   Audio vor laengerem Tragen pruefen. Das Visier bleibt manuell zu oeffnen.

Dieser Ablauf wird angepasst, wenn die konkrete Referenzschale etwa Kniebeugung
oder den Griff zu einer bestimmten Verriegelung einschraenkt. Reihenfolge und
Stationshoehen gehoeren dann zur dokumentierten Projektkonfiguration; sie
werden nicht aus der Koerpergroesse allein abgeleitet.

## 5. Ausziehen und Ausstieg

Normal ausziehen: zuerst Sicht herstellen und Helm abnehmen, Effekte stromlos
schalten, vordere Schulterlaschen loesen, zweite/erste Armschale oeffnen und
Haende freigeben. Anschliessend Torso an einer geeigneten offenen Ablage
abstuetzen, Fronttueren oeffnen, Oberschenkel, Tragegurte sowie sitzend
Unterschenkel und Schuhcover freigeben. Schwere ungesicherte Rueckenteile
werden nicht auf Fuesse abgeworfen.

Jede Kassette besitzt ausserdem eine eigene von vorne erreichbare mechanische
Freigabe. Kein gemeinsamer Stromkreis, motorisch gehaltener Sperrbolzen oder
einziger Bowdenzug darf alle Ausstiege blockieren. Ein Ausfall des Offenhalters
und ein klemmendes Scharnier werden zunaechst am Tisch untersucht. Eine
werkzeuglose, gefangene Trennstelle darf dabei keine unkontrollierte Last
freigeben. Der [separate Notausstieg](Mjolnir-Einstieg.md) bleibt bestehen.

## 6. Prototyp und Nachweis

Die [Clamshell-Dateien](../../Design/Clamshell/README.md) erzeugen acht
profilabhaengige Kreishuellen mit beweglicher Vorderhaelfte. Die vier Typen
und beide Seiten sind getrennt waehlbar. Die Bewegung ist echte geometrische
Rotation, aber die Scharnierachse bleibt eine virtuelle Bauraumannahme.

```bash
python3 tools/suit_clamshell.py --profile Design/Parametric/Profiles/Demo.json --concept --out build/ClamshellDemo-r1
```

Zuerst wird nur eine leichte Unterarmkassette mit geplantem Handschuh und
echtem Verschluss gebaut. Nach erfolgreicher Tischprobe folgt die zweite
Seite: genau dort zeigt sich das Gegenhandproblem. Danach werden ein
Schuhcover, eine Unterschenkelkassette, der Torso und die Schulterlaschen in
den vollstaendigen Bewegungsablauf aufgenommen. Ein aufwendiger Vollsatz vor
dieser Bedienprobe fuehrt leicht zu acht gleichartig unerreichbaren Schliessern.

Der Export enthaelt Checklists.csv mit offenen Einzel- und Gesamtproben.
Festgehalten werden Projekt/Revision, Links-/Rechtsseite, Handschuh, reale
Verschlussposition, erreichte Bedienkraft, Zeit, Beobachter und Video-/Fotobeleg.
Die folgenden Punkte muessen in drei aufeinanderfolgenden Gesamtfolgen gelten:

- Kein Durchschluepfen durch starre Ruestungsringe; kein loser Stift oder Werkzeug.
- Jede Kassette bleibt offen geparkt, ohne dass eine zweite Person sie haelt.
- Alle Verschluesse einschliesslich der letzten Armschale sind allein erreichbar.
- Serviceklappen, Hauptschalter und Ausstiegsgriffe bleiben im fertigen Kostuem erreichbar.
- Keine eingeschlossenen Textilien, Kabel, Finger oder unter Druck geratene Gelenkzonen.
- An- und Ausziehen funktionieren stromlos; eventuelle Beobachtereingriffe werden vermerkt.
- Magnetkontakte finden mit Fuehrung ihre Position; beide Loeselaschen bleiben
  mit Handschuhen erreichbar. Kein Magnethalter loest sich und keine Platte
  faellt bei den vorgesehenen Bewegungen ab.

Bis dahin bleiben `solo_donning_verified` und alle physischen Ergebnisse false
beziehungsweise open. Erzeugte STL-Dateien oder bestandene Softwaretests
bestimmen weder Tragbarkeit noch Selbststaendigkeit.
