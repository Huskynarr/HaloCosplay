# Kabel und Steckverbindungen im Kostuem planen

Probiere den Weg vom Torso zum Helm mit einer Schnur und zwei
Steckerattrappen. Du brauchst Klebeband fuer die Markierungen, deinen
Unteranzug, die fertigen Polster, Handschuhe und eine zweite Person fuer
die Beobachtung am Ruecken. Lass die Elektronik bei der Passprobe ausgebaut.

## Kabelwege im Suit

1. Markiere am Torso den Ausgang aus der Modultasche und am Helm den
   Eingang neben der Polsterkante. Markiere eine mit Handschuhen
   erreichbare Trennstelle. Sie soll beim Ausziehen frei bleiben.
2. Lege die Schnur entlang der vorgesehenen Fuehrung. Halte sie von
   Hals, Scharnieren und Schliesskanten fern. Halte die Steckerattrappen
   an ihren spaeteren Positionen fest. Plane auch Platz fuer die Finger ein.
3. Drehe den Kopf langsam in beide Richtungen. Schaue nach unten und
   hebe beide Arme. Die zweite Person beobachtet, wo die Schnur straff
   wird oder sich beim Zurueckdrehen in eine Fuge legt.
4. Miss den laengsten benoetigten Weg zwischen den Markierungen. Probiere
   ihn mit einer Leitung vergleichbarer Steifigkeit aus. Sichere
   ueberschuessige Laenge am Torso, ohne eine lose Schlinge zu bilden.
5. Trenne das Muster mit Handschuhen, setze den Helm ab und lege den
   Torso ab. Wenn ein Kabel die Bewegung blockiert, verlege den Ausgang
   oder die Trennstelle und beginne wieder bei Schritt 2.

## Trennstellen dokumentieren

Kennzeichne beide Haelften eines Steckpaares mit derselben Kennung.
Verwende fuer unterschiedlich versorgte Anschluesse mechanisch nicht
verwechselbare Stecker. Farben allein helfen in einer dunklen Umkleide kaum.
Halte zu jeder Kennung ein Foto mit Blickrichtung auf die Kontaktseite fest.

| Beispiel | Anschlussweg | Pruefung beim Ablegen |
| --- | --- | --- |
| H1 | Torso zum Helmluefter | Trennstelle von vorne mit Handschuhen erreichen. Helm ohne Zug abheben. |
| S1 links | Ruecken zur linken Schulterbeleuchtung | Arm heben, Schulter einzeln abnehmen, freies Ende sichern. |
| T1 | Modultasche zum Schalter am Torso | Tasche herausnehmen, ohne dass der Schalter aus der Blende gezogen wird. |

Das sind Ortskennungen fuer die Probe. Halte separat fuer jedes reale
Paar Hersteller, Artikelnummer, Pinbelegung, Spannung, Strom, Leitung
und die zugehoerige Sicherung fest. Entscheidend sind die Angaben zum
kompletten Stecksystem samt Kontakten und Kabeln.

## Versorgung und Signale trennen

Im [Einbauplan](Mjolnir-Einbauplan.md) haben Komfort und Show unterschiedliche
Aufgaben. Pruefe am Tisch, ob der Luefter beim Abschalten der Show weiterlaeuft.
Ein Ausfall der gemeinsamen Quelle kann trotzdem alle Verbraucher betreffen.
Plane die Abnahme des Helms ohne aktive Anzeige oder Steuerung.

- **Versorgung** Lege die Zahl der gleichzeitig aktiven Verbraucher mit dem
  [Strombudget](Elektronik-Strombudget.md) fest. Pruefe Leitung, Kontakte
  und den Schutz jedes Abzweigs. Eine Steckerbezeichnung liefert keinen
  Sicherungswert fuer die fertige Verkabelung.
- **Anzeige** Vergleiche am realen Modul Busmodus, Logikpegel und Reset
  mit der [HUD-Software](Elektronik-HUD.md). Plane den Test mit der
  tatsaechlichen Kabellaenge und allen Zwischensteckern.
- **Licht** Identifiziere den Eingang des konkreten LED-Moduls. Beachte
  Datenrichtung, Pegel und Herstellervorgaben fuer die Versorgung.
  Fuer NeoPixel beschreibt [Adafruit](https://learn.adafruit.com/adafruit-neopixel-uberguide/best-practices)
  die Beschaltung am Eingang. Halte den Test zunaechst auf einen einzelnen
  Abschnitt begrenzt.

## Abnahme vor dem Einbau

Pruefe unbestromt die Zuordnung aller Kontakte gegen den eigenen Plan.
Lass die elektrische Auslegung bei Unsicherheit fachkundig pruefen.
Die [Referenzschaltplaene](Mjolnir-CAD-Schaltplaene.md) dokumentieren
Entwuerfe. Gleiche sie mit deinen realen Kaufteilen ab.

Teste jede Baugruppe separat und dann zusammen auf der Werkbank.
Pruefe auch die laengste Leitung und die kleinste Last. Beende den
Versuch bei Geruch, unerwarteter Waerme oder Aussetzern. Bei der
abschliessenden mechanischen Probe muessen alle Zugentlastungen halten
und die [Verschluesse](Mjolnir-Einstieg.md) frei bleiben. Notiere, welches
Kabel beim Oeffnen zuerst getrennt wird und wer es erreichen kann.
