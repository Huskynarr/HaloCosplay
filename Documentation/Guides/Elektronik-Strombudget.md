# Strombedarf und Akkulaufzeit im Cosplay berechnen

Ein Luefter soll waehrend der ganzen Anprobe laufen. Das Licht brennt
nur auf Fotos. Wenn du beides mit dem Spitzenstrom fuer einen ganzen Tag
rechnest, ueberschaetzt du den Energiebedarf. Wenn du nur den Mittelwert
betrachtest, kann der Anschluss beim Einschalten trotzdem ueberlastet sein.
Halte Spitzenlast und Betriebsdauer je Stromzweig getrennt fest.

## Welche Werte brauche ich?

- **Am Verbraucher** Betriebsspannung, benoetigte Leistung beim Start
  und im Betrieb, Einschaltzeit pro Stunde. Ein Luefter kann schon laufen,
  bevor die restliche Elektronik startet.
- **An der Quelle** Energie in Wh, angebotene Spannungen und zulaessiger
  Ausgangsstrom am genutzten Anschluss. Pruefe im Datenblatt, was bei
  mehreren belegten Ausgaengen gleichzeitig verfuegbar ist.
- **Am Kabel** Anschluss, Laenge und Stromfreigabe. Pruefe Spannung und
  Funktion am Verbraucher mit dem spaeter verwendeten Kabel und allen
  Steckverbindungen. Nutze nur fuer die Quelle geeignete Messgeraete.

Notiere, ob ein Wert aus dem Datenblatt, einer Annahme oder einer Messung
stammt. Auch eine als 20.000 mAh beschriftete Powerbank hat am USB-Ausgang
eine andere Spannung als an den internen Zellen. Die aufgedruckte Energie
in Wh ist fuer die Planung meist der bessere Startpunkt.

## Laufzeit-Formel

```text
Leistung (W) = Spannung (V) x Strom (A)
Energie (Wh) = Leistung (W) x Laufzeit (h)
Laufzeit (h) = nutzbare Ausgangsenergie (Wh) / mittlere Leistung (W)
```

Hast du nur eine Zellkapazitaet, verwende die zugehoerige Nennspannung.
Bei angenommenen 10.000 mAh und 3,7 V sind das 10 Ah x 3,7 V = 37 Wh.
Nehmen wir fuer eine erste Rechnung an, dass am Ausgang 80 Prozent
ankommen, bleiben 29,6 Wh. Die 80 Prozent sind ein Rechenbeispiel. Hast du
die abgegebene Energie am Ausgang bereits gemessen, entfaellt dieser Abzug.

## Beispiel fuer einen Fototermin

Die folgenden Zahlen sind frei gewaehlt. Im Beispiel haengen zwei passende
Module an einem gemeinsamen Ausgang. Der Lichtwert enthaelt den Controller.
Beide Werte beziehen sich auf dieselbe Messstelle.

| Verbraucher | Leistung bei Betrieb | Einsatz pro Stunde | Verbrauch je Stunde |
| --- | ---: | ---: | ---: |
| Luefterpaar | 1 W | 60 min | 1 Wh |
| Lichtmodul | 6 W | 15 min | 1,5 Wh |
| Zusammen | 7 W gleichzeitig | | 2,5 Wh |

Fuer vier Stunden ergeben sich 4 x 2,5 Wh = 10 Wh. Bei Dauerlicht
waeren es 4 x 7 Wh = 28 Wh. Bei 5 V braucht der gemeinsame Ausgang
im gleichzeitigen Betrieb rechnerisch 7 W / 5 V = 1,4 A. Anlaufspitzen
und eventueller Ruhestrom fehlen noch. Pruefe beides am realen Aufbau.

Mit zwei getrennten Quellen rechnest du fuer vier Stunden 4 Wh fuer
die Luefter und 6 Wh fuer das Licht. Eine Reserve auf der Lichtseite
verlaengert die Laufzeit der Luefter nicht. Plane auch fuer den Fall,
dass eine Powerbank bei geringer Last den Ausgang abschaltet.

## Batterie-Strategien fuer einen Convention-Tag

Notiere deine laengste Zeit zwischen zwei geplanten Pausen. Plane fuer
diese Zeit den Betrieb der Luefter und fuer Fototermine die zusaetzliche
Last des Lichts. Probiere den Wechsel der externen Versorgung zuerst
bei abgelegtem Helm am Tisch. Kannst du die Tasche im Kostuem nicht
erreichen, plane das Ablegen des Torsos in der Umkleide mit ein. Halte
fest, welche Funktionen nach dem erneuten Einschalten von selbst starten.

## Rechner und Anzeige auswaehlen

Fuer eine reine Luefterprobe brauchst du weder Rechner noch Anzeige.
Fuer ein HUD pruefe zuerst den [Anschluss der Anzeige](Elektronik-HUD.md)
und dann die Freigabe der Stromquelle fuer Rechner und Zubehoer.

- Fuer den Raspberry Pi Zero 2 W fuehrt die [PiSugar-Modellliste](https://docs.pisugar.com/docs/product-wiki/battery/pisugar3/pisugar-3-series)
  PiSugar 3 und 3 Air. Die fruehere Beispielrechnung mit der
  5.000-mAh-Plus-Platine eignet sich nicht als Kaufgrundlage fuer diesen Pi.
  Der [Helmentwurf](../../BuildGuides/Helmet/Step2.md) sieht eine
  externe Versorgung vor.
- Beim Pi 5 haengt die verfuegbare Leistung fuer USB-Geraete von der
  Versorgung ab. Gleiche die geplanten Geraete mit der
  [Dokumentation zum Raspberry Pi](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply)
  ab. Pruefe ausserdem die Kuehlung am vorgesehenen Einbauort.

## Strom messen und den Einsatz planen

1. Stelle das Modul mit dem vorgesehenen Kabel auf der Werkbank auf.
   Ein passendes USB-Messgeraet muss die genutzte Betriebsart unterstuetzen.
   Notiere die Ausgangsspannung und setze den Energiezaehler zurueck.
2. Pruefe den Start jedes Verbrauchers und danach den gleichzeitigen Betrieb.
   Bei Abschaltungen, ungewoehnlicher Erwaermung oder Neustarts den Test
   beenden und die Ursache klaeren. Ein langsames Display kann kurze
   Stromspitzen uebersehen.
3. Spiele den geplanten Ablauf durch, einschliesslich Fotopausen und
   kleinster Last. Bei 1,25 Wh in 30 Minuten ergibt sich eine mittlere
   Leistung von 1,25 Wh / 0,5 h = 2,5 W. Wiederhole den Versuch mit
   dem unguenstigsten vorgesehenen Betriebsmodus.
4. Pruefe die benoetigte Einsatzdauer unter Aufsicht am Tisch. Notiere
   Ladezustand, Unterbrechungen und Abweichungen. Erst danach den
   [Kabelweg](Elektronik-Verdrahtung.md) am Rohbau pruefen.

| Datum, Aufbau und Ausgang | Modus | Zeit | Energie in Wh | Spannung am Verbraucher | Ausfaelle oder Waerme |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Schutz und Lagerung

Nutze fuer eine erste Probe eine zum Verbraucher passende fertige
Versorgung. Lade ausserhalb des Kostuems nach Herstellerangabe. Bei
beschaedigtem oder verformtem Akku den Betrieb einstellen. Verbinde
keine Powerbank-Ausgaenge direkt miteinander. Ein anderer Akku, ein
anderes Kabel oder eine zusaetzliche Last erfordert eine neue Pruefung.

Fuer eigene Verteiler sind die Grenzen jedes Strompfades und der Schutz
der Abzweige getrennt auszulegen. Hinweise dazu im
[Elektronikentwurf](Mjolnir-Elektronik.md). Lege die Versorgung so aus,
dass du die Schalen auch bei einem Stromausfall abnehmen kannst.
