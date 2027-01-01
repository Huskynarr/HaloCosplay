# Einstiegselektronik und optionale Show-Aktorik

Beginne mit der Ruestung, die du tragen, bewegen und ablegen kannst.
Ergaenze Technik dort, wo sie ein konkretes Problem loest oder den Auftritt
sichtbar verbessert. Das [Projektprofil](Mjolnir-Konfiguration.md) haelt
deine Auswahl fest. [Einbauplan](Mjolnir-Einbauplan.md) und
[Helmintegration](Mjolnir-Helmintegration.md) geben Einbauzonen vor, die du
am eigenen Rohbau ausprobierst.

[Erster Lichttest ohne Loeten](Einsteiger.md#licht-ausprobieren-ohne-zu-loeten)
mit einer fertigen Batterieleuchte. Vergleiche die Fotos, bevor du
Leuchten und Kabel fuer die ganze Ruestung bestellst.

| Wenn du das brauchst | Sinnvoller erster Versuch | Spaeter ausprobieren |
| --- | --- | --- |
| Freie Sicht bei Beschlag | Direkt durchs Visier sehen und passive Luftwege pruefen. Bei Bedarf Luft gezielt zur Visierinnenseite fuehren. | [Aktive Helm- oder Torsolueftung](Elektronik-Luefter.md) mit realen Kanaelen pruefen. |
| Erkennbare Details auf Fotos | Eine kleine, dimmbare LED-Zone mit gut erreichbarem Schalter. Reflexe im Visier und Wirkung aus Fotoentfernung vergleichen. | [Power-RGB](Mjolnir-Lichtmodule.md) mit eigener Treiber- und Kuehlprobe. Fuer Rueckenauslaesse zuerst Licht ohne Nebel testen. |
| Verstaendliche Stimme | [Mundmikrofon und Sprachverstaerker](Elektronik-Audio.md) mit Stummtaste vorne. | Sounddateien oder Helmfunk-Klang separat erproben. |
| Statusanzeige oder Aufnahmen | Status am Kostuem ablesen oder von aussen filmen. | Kleines wegklappbares [HUD](Elektronik-AR-Display.md#3-monokulares-hud-als-ausbaubares-modul) oder separate [POV-Kamera](V3-Systemarchitektur.md#4-pov-kamera-aufnahmen-aus-dem-helm). |

## Grundausstattung: mechanische Tueren, elektrische Anzeige

Im [Einstiegsentwurf](Mjolnir-Einstieg.md) bleiben Anziehen, Verriegeln und
Oeffnen mechanisch. Das ist am eigenen Aufbau stromlos zu erproben.
Eine Anzeige fuer die Verschlussstellung ist optional. Der Ausstiegsweg
muss unabhaengig von Software, Akku und Showbedienung frei bleiben.

| Geplanter Zweig | Verbraucher und Schnittstelle |
| --- | --- |
| 5 V Komfort | Passende Luefter, gegebenenfalls einfache Anzeige. Erreichbarer Schalter, unabhaengig vom Show-Aus. |
| 15 V Power-RGB | Entwurfsbasis fuer Konstantstromtreiber. Bei einer Powerbank passendes 15-V-Profil und aktive Aushandlung pruefen. Ein passives Kabel fordert die Spannung nicht an. Siehe [USB Power Delivery](https://www.usb.org/usb-charger-pd). |
| 5 V Effekte | Geregelter Abgang fuer passende Controller, Pixel und trockene Effektluefter, je nach Auswahl. Vom Komfortzweig getrennt schaltbar. |
| Rechner, Display, Audio | Versorgung nach konkreter Hardware. Geraete mit eigenem Akku in die Liste fuer Abschaltung und Laden aufnehmen. |
| Optionaler PMI-Nebler und Serien-Exoskelett | Eigenstaendige Herstellersysteme. Fuer die Ruestung bleiben Einbau, Erreichbarkeit und Zusammenspiel zu pruefen. |

Die [Lichtauslegung](Mjolnir-Lichtmodule.md#konstantstrom-und-verschaltung)
sieht pro Lampenpaar getrennte Konstantstromkanaele fuer die drei Farben vor.
Die vorhandenen Pixel-Sketches steuern diese Kanaele nicht und enthalten
dafuer weder Temperaturabschaltung noch Resetlogik.
Beim Helm-Sketch liegt die PWM laut Code bei etwa 31 kHz. Die im
[Luefterguide](Elektronik-Luefter.md#versorgung-und-drehzahl) betrachteten
Vierleiter-Luefter brauchen konstante Versorgung und ein separates
Steuersignal. [Noctua](https://cdn.noctua.at/media/Noctua_PWM_specifications_white_paper.pdf#page=6)
nennt 25 kHz als Ziel und 21-28 kHz als Bereich. Der Sketch ist damit kein
passender Direktanschluss fuer diese Luefter.

Spannung und Stecker pro Zweig dokumentieren. Unterschiedliche Spannungen
und Treiberausgaenge so kennzeichnen und kodieren, dass sie sich beim
Anziehen nicht verwechseln lassen. Betriebs- und Einschaltstrom mit den
vorgesehenen Verbrauchern messen und den Spannungsabfall am Verbraucher
mitpruefen. Den Leitungsschutz nahe der Energiequelle planen und nach
Betriebsspannung, Betriebslast, Einschaltspitze, Temperatur und moeglichem
Fehlerstrom auslegen. Die Ausloesekennlinie muss zu den zu schuetzenden
Leitungen und Steckverbindern passen. Bei einem duenneren Abzweig dessen
Leitungsschutz gesondert pruefen. Die Kennlinie im Datenblatt der konkret
gewaehlten Sicherung gegen diese Daten pruefen. Siehe auch
[Verdrahtung](Elektronik-Verdrahtung.md) und
[Strommessung und Laufzeit](V3-Systemarchitektur.md#3-stromverteilung-drei-schienen).

## Platzprobe und Bedienung

1. **Volumen und Masse nachstellen.** Aus Karton oder Foam Platzhalter in
   Originalgroesse inklusive Gehaeuse, Steckern, Kabelbogen und Platz zum
   Herausziehen bauen. Akkus und groessere Teile mit gewogener Ersatzmasse
   nachbilden. Position am Traeger markieren und mit Unteranzug, Polstern,
   Brille, Handschuhen und den benachbarten Schalen anprobieren.
2. **Durch den ganzen Bewegungsweg pruefen.** Kopf drehen und nicken, Arme
   senken und kreuzen, sitzen und aufstehen, Schalen ganz oeffnen. Achte auf
   Druckstellen, blockierte Lufteinlaesse und Kabelzug. Pruefe den ganzen
   Schwenkweg auf Quetschstellen. Kabel bevorzugt am festen Traeger fuehren,
   bewegte Abschnitte an beiden Enden zugentlasten und gefuehrt verlegen,
   ohne Schlaufen um Hals oder Handgelenk. Helm-Trennstelle seitlich
   erreichbar halten und den betroffenen Zweig vor dem Servicetrennen
   ausschalten. Beim Ausstieg zuerst an die mechanische Entriegelung kommen.
3. **Griffe festlegen.** Komfort-Aus, Show-Aus und Stummtaste vorne oder
   an der Flanke ausprobieren, etwa mit unterschiedlichen Tastformen.
   Jeden Griff mit Handschuhen sowie mit bereits gepanzerter Gegenhand
   finden und betaetigen. Gib auch der helfenden Person einen klaren
   Griffpunkt. Pruefe, ob beim Anlehnen oder Absenken des Arms versehentlich
   ein Effekt startet. Siehe
   [erreichbare Bedienpunkte](Mjolnir-Selbstanziehen.md#2-aufteilung-und-erreichbare-bedienpunkte)
   und [Gegenhandprobe](Mjolnir-Selbstanziehen.md#3-das-gegenhandproblem-und-die-letzte-hand).
4. **Service einmal durchspielen.** In Montur Show-Aus betaetigen, Audio
   stummschalten und den Helm oeffnen. An der Flanke Akkukassette und
   Steckverrichtung mit geschlossenen Nachbarschalen pruefen. Wiederhole
   das stromlose Ablegen und den Weg mit Hilfsperson. Wenn ein Griff nur
   vor dem Anziehen erreichbar ist, versetze ihn oder lasse das Modul weg.
5. **Erst danach die Einbaufunktion erproben.** Mit montierten Gittern,
   Polstern und Visier Luftstrom, Beschlag, Lichtreflexe, Sprache und
   Waerme beurteilen. Am Tisch Show-Abschaltung und Ausfall der gewaehlten
   Versorgung getrennt ausprobieren. Das Resultat gehoert mit Modul,
   Revision, Position und Messwerten in die
   [Abnahmevorlage](../../Tests/TestReports/Mjolnir-Abnahme.md).

## Zustandsanzeige ohne Motorsteuerung

Dieses Diagramm beschreibt eine moegliche Anzeige. Sensoren, Montage und
Leitungsueberwachung sind nach der Verschlusswahl noch auszulegen. Im Repo
liegt dafuer keine fertige Verschlussueberwachung vor.

```mermaid
stateDiagram-v2
    [*] --> Unbekannt
    Unbekannt --> Offen: Oeffnung eindeutig erkannt
    Offen --> Pruefen: Schalen geschlossen
    Pruefen --> Geschlossen: Sensorstatus plausibel
    Geschlossen --> Offen: Verschluss geoeffnet
    Geschlossen --> Unbekannt: Sensorfehler
    Pruefen --> Unbekannt: Widerspruch
    Offen --> Unbekannt: Sensorfehler
```

"Geschlossen" bedeutet hier ein plausibles Sensorsignal. Ob der Verschluss
wirklich eingerastet ist und haelt, pruefst du mechanisch. Bei unklarem
Signal oder ausgefallener Anzeige bleibt die gleiche manuelle Probe.
Mechanische End- oder Verschlusssensoren mit Leitungsbrucherkennung sind
eine Option fuer einen spaeteren Prototyp.

## Motorischer Iron-Man-Effekt als zweite Entwicklung

Fuer den getragenen Einstieg bleibt es bei der Handbedienung. Der
[Prototypenplan](../../BuildGuides/Armor/Mjolnir-Prototypen.md#phasen-mit-nachvollziehbarem-ergebnis)
fuehrt bewegte Dekorpanels als optionale Phase P9 am ungetragenen Tischmodell.
Es gibt hier keine betriebsfertige motorische Oeffnung oder Verriegelung
fuer den getragenen Anzug.

Fuer die Vorbemessung am Tischmodell bewegte Masse samt Halter,
Schwerpunkt, Gelenkachse, Anlenkpunkte, Weg, Reibung und Anschlaege erfassen.
Bei horizontaler Klappenachse gilt fuer den statischen Schwerkraftbeitrag
`M = m*g*r*sin(alpha)`. Dabei ist `r` der Abstand zwischen Drehachse und
Schwerpunkt, `alpha` der Winkel zur senkrechten Schwerpunktlage. Die
statisch benoetigte Kraft eines Linearaktors bei ebener Anlenkung ergibt
sich aus `F = M / d`. Der Hebelarm `d` ist der senkrechte Abstand von der
Achse zur Wirkungslinie der Kraft. Nahe einem Totpunkt kann er gegen null
gehen. Reibung, Beschleunigung und Blockieren fehlen in der Rechnung.
Klaere am Tischmodell separat, wie das Panel bei Blockade oder
Stromverlust von Hand geloest werden kann und wie es sich beim Neustart
verhaelt. Eine Stromanzeige allein ist kein Quetschschutz.

## Was im Projekt belegt ist

- **Code mit hardwarefreien Pruefungen.** [V3-Moduluebersicht](V3-Systemarchitektur.md#2-module-und-verantwortlichkeiten)
  verlinkt die Sketches fuer Pixel und Helm-PWM sowie HUD-, Sensor- und
  Kamerabeispiele. Das belegt einzelne Softwarefunktionen. Die Passprobe,
  Stromversorgung und das Verhalten am eigenen Kostuem bleiben separate
  Schritte.
- **Planung und Konzepte.** [Baupaket](Mjolnir-Baupaket.md) und
  [Technik-Auslegung](Mjolnir-Technik-Auslegung.md) dokumentieren Optionen,
  Einbauzonen und Rechengrundlagen. Power-RGB, Einbau des Neblers,
  Verschlussanzeige und Show-Aktorik brauchen jeweils eigene reale Nachweise.
  Der [Nachweisstatus](../../Progress/Mjolnir-Readiness.md) des Musterprojekts
  ist offen. Fuer Auftritte nach [Messebetrieb](Mjolnir-Messebetrieb.md)
  zwischen getragenen Modulen und ungetragener Vorfuehrung unterscheiden.
