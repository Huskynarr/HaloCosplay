# Kosten (Richtwerte)

Kalkuliere deinen konkreten Aufbau in EUR. [Projektprofil](Mjolnir-Konfiguration.md)
und [Bauwege](Varianten.md) helfen, Referenz, Material, Einsatz und optionale
Technik getrennt festzulegen. V1, V2 und V3 sind Bezeichnungen aus den Guides.
Ein Drucker, ein HUD oder ein Exoskelett wird dadurch nicht zum Pflichtkauf.

Im [Materialrechner](../../web/werkstatt/#material) kannst du die Anzahl ganzer EVA-Platten oder Filamentrollen nach Abzug deines Vorrats bestimmen.

## Schnelluebersicht

1. **Bauziel festlegen.** Liste die Teile je Baugruppe und Seite auf. Trenne
   den ersten tragbaren Umfang oder das statische Exponat von spaeteren Extras.
2. **Bestand aufnehmen.** Notiere, was passt und verfuegbar ist, was ausgeliehen
   werden kann und was neu gekauft oder beauftragt werden muss.
3. **Bedarf aus einer Probe ableiten.** Passe ein Teil an, dokumentiere
   Verschnitt, Verbrauch und Nacharbeit und uebertrage die Werte nur auf
   vergleichbare Teile.
4. **Angebote eintragen.** Erfasse Einkaufseinheit, Anzahl, Preisstand und
   Lieferkosten. Runde den Fehlbedarf auf bestellbare Einheiten auf. Halte
   offene Positionen separat fest. Ein fehlender Preis ist kein Nullpreis.
5. **Ausgaben und Zeit getrennt fuehren.** Erfasse Material, Verbrauchsmittel,
   Werkzeugkauf oder -miete und Fremdleistungen. Ergaenze bei Bedarf Strom,
   Versand, Einfuhrkosten, Transport und Veranstaltung. Eigene Stunden stehen
   im [Zeitplan](Zeitplan.md). Einen freiwilligen Wert fuer Eigenarbeit kannst
   du als Stunden mal eigenen Satz getrennt von den Ausgaben ausweisen.

### Budget-Editor

Der [Budget-Editor](../../web/budget/) startet mit einer leeren Liste. Die
[Beispiel-BOM](../../Materials/Mjolnir-BOM.md) liefert unbestaetigte Planwerte
fuer einen bestimmten Entwurf. Sie bildet dein Profil nicht automatisch ab.
Auch die [Materialsammlung](../../Materials/ShoppingList.md) ist eine
Planungshilfe mit eigenem Umfang.

- Nutze ganze Anzahlen je Einkaufseinheit (Platte, Rolle, Packung oder
  Auftrag). Bei einem festen Angebot trage denselben EUR-Betrag als Unter-
  und Obergrenze ein. Versand kann als eigene ungetragene Position hinein.
- Fuer das noch benoetigte Einkaufsbudget zaehlt nur der Zukauf. Soll Bestand
  zur getragenen Masse beitragen, erfasse ihn als eigene Position mit
  0 EUR Zukauf und der passenden Masse je Einheit. Fuehre eine Filamentrolle
  als ungetragene Einkaufsposition und die fertigen Schalen als getragene
  Position mit 0 EUR zusaetzlichem Zukauf. Unbekannte getragene Massen
  bleiben leer. Die bekannte Planmasse ist eine Teilsumme, solange solche
  Angaben fehlen.
- Der Editor rechnet die eingestellte Kostenreserve auf die gesamte
  eingetragene Summe. Bezifferte Proben oder Ersatzteile bereits als Positionen
  eintragen und dieselben Posten nicht erneut als Reserve ansetzen.
- Liste als JSON herunterladen. Der Editor speichert Aenderungen nicht
  automatisch. [Bedienung und lokaler Start](../../web/budget/README.md).

## Detailkosten (Beispiele)

Die folgenden Mengen und Preise dienen als Rechenannahmen fuer einzelne
Baugruppen. Ersetze jede Annahme durch dein Schnittbild, deine Slicer-Ausgabe,
deinen Bestand oder ein konkretes Angebot.

### Was kostet eine EVA-Ruestung mit gedrucktem Helm?

Im [Budget-Editor](../../web/budget/) kannst du mit **Hybrid-Beispiel laden**
eine [Liste mit 18 Positionen](../../Materials/Hybrid-Beispiel.json) oeffnen.
Der Entwurf kombiniert EVA-Schalen mit einem PETG-Helm. Die Preise sind
angenommen. Drucker, Werkzeuge, Schutzausruestung, Schuhe, eigene Schablonen
und die Druckdatei sind in diesem Beispiel schon vorhanden.

| Positionen | Einkauf | Betrag |
| --- | --- | ---: |
| B01 bis B02 | Sechs Platten mit 6 mm und zwei mit 2 mm, jeweils 50 x 100 cm | 84,00 EUR |
| B03 bis B05 | Zwei Rollen PETG zu je 1 kg, Visier und Polster | 94,00 EUR |
| B06 bis B10 | Unteranzug, Handschuhe, Gurtband, Schnallen und Klett | 85,00 EUR |
| B11 bis B15 | Kleber, Schleifmittel, Fueller, Grundierung und Lacke | 107,00 EUR |
| B16 bis B17 | Versand und 12 kWh Druckstrom zu 0,35 EUR | 20,20 EUR |
| Gesamt | Vor Reserve | 390,20 EUR |
| Gesamt | Mit 10 % Reserve | 429,22 EUR |

Wenn dein Schnittbild nur vier dicke Platten braucht, aendere B01 von sechs
auf vier. Bei 12 EUR pro Platte sinkt der Einkauf um 24 EUR auf 366,20 EUR.
Mit Reserve bleiben 402,82 EUR. So kannst du auch eine andere Rollenzahl
oder den Preis deines Visiers ausprobieren.

B18 ist die fertige, getragene Kombination. Wiege sie mit Schuhen und Helm
und trage das Ergebnis dort einmal ein. Die gekauften Rollen und Platten
enthalten auch Reste und Verschnitt. Bis zur Messung bleibt die Masse offen.
Arbeitszeit, Elektronik, Transport, Reise und Eintritt sind separat zu planen.

### Was verlangen Haendler fuer Foam und Filament?

Diese drei Preisbeispiele stammen aus deutschen Shopansichten vom
14.12.2026. Sie enthalten Mehrwertsteuer. Versand kommt je Bestellung
hinzu. Kontrolliere Variante und Warenkorb vor dem Kauf.

| Material und Quelle | Menge im Vergleich | Warenwert |
| --- | ---: | ---: |
| [MageCraft EVA schwarz, 65 kg/m3, 5 mm, 100 x 50 cm](https://magecraft.de/products/eva-schaumstoff-65-kg-m3-5mm-schwarz-100x50-cm) | 6 x 8,95 EUR | 53,70 EUR |
| [MageCraft EVA weiss, 65 kg/m3, 2 mm, 100 x 50 cm](https://magecraft.de/products/eva-schaumstoff-65-kg-m3-2mm-weiss-100x50-cm) | 2 x 4,95 EUR | 9,90 EUR |
| [3DJake easyPETG Schwarz, 1,75 mm, 1 kg](https://www.3djake.de/3djake/easypetg-schwarz) | 2 x 24,99 EUR | 49,98 EUR |
| Summe fuer diese drei Materialien | | 113,58 EUR |

Fuer B02 und B03 stimmen Plattengroesse, Dicke bzw. Rollengewicht mit der
Beispielliste ueberein. Setzt du nur diese Preise ein, ersetzt du 56,00 EUR
durch 59,88 EUR. Das Basisbudget steigt auf **394,08 EUR**.

Die schwarze Platte im Preisvergleich ist **5 mm** dick. B01 rechnet mit
**6 mm**. Pruefe an einer gebogenen Naht zuerst, ob der duennere Schaum
die Form haelt und ob die Anschluesse noch passen. Aendere erst dann
Beschreibung, Menge und Preis. Der Warenwert oben belegt weder einen Kauf
noch den tatsaechlichen Verbrauch fuer eine ganze Ruestung.

Trage im [Werkstattprotokoll](../../web/werkstatt/#protokoll) die bezahlte
Summe und den Dateinamen des Belegs ein. Wiege fuer die Materialbilanz die
Rolle vor und nach dem Druck auf derselben Waage. Wiege die fertige Schale
separat mit Polstern und Verschluss. So erkennst du, wie viel Material in
Stuetzen, Proben und Abfall steckt und wie viel Gewicht am Koerper bleibt.

### EVA-Foam fuer zwei Unterarmschalen

**Beispiel Foam-Unterarmpaar.** Lege die anprobierten Schnittmuster fuer
beide Seiten pro Materialstaerke auf die tatsaechliche Plattengroesse.
Beruecksichtige Nahtzugaben, soweit das Muster sie vorsieht, und Platz fuer
Schnitt- und Klebeproben. Nutzbare Reststuecke zuerst einplanen.

| Zukauf im Beispiel | Rechnung | Betrag |
| --- | --- | ---: |
| Zwei Platten, die der Zuschnittplan nach Abzug der Reste braucht | 2 x 9 EUR | 18 EUR |
| Eine Packung Kleber | 1 x 7 EUR | 7 EUR |
| Eine Packung Gurtband | 1 x 5 EUR | 5 EUR |
| Gemeinsamer Versand | 1 x 6 EUR | 6 EUR |
| Einkaufsbetrag | 18 + 7 + 5 + 6 | 36 EUR |

Werkzeug und Material fuer das Finish sind hier vorhanden. Fuer den Einkauf
zaehlt die ganze Packung, auch wenn Material uebrig bleibt. Wie viel davon
fuer die naechste Baugruppe bleibt, siehst du nach dem Zuschnitt. Falls du
Finishmaterial nachkaufst, leite den Bedarf je Schicht aus einer Flaechenprobe
mit der geplanten Schichtfolge ab. Siehe [Foam-Bau](Foam-Bau.md) und
[Lackierung](Lackierung-Finishing.md).

### Filamentbedarf und Rollenpreis

**Beispiel Druckteile fuer eine Baugruppe.** Im Slicer mit finaler Skalierung
und geplantem Druckprofil alle Platten rechnen. Stuetze, Haftungsrand und
Materialwechsel mitzaehlen, soweit sie anfallen. Schon in der Slicer-Summe
enthaltenen Verbrauch nicht doppelt addieren.

- Angenommen, die Platten ergeben 1.150 g inklusive Stuetze und Rand.
  Hinzu kommen 100 g fuer separate Passproben und 150 g fuer einen Ersatzdruck,
  den du konkret einplanst. Bedarf 1.150 + 100 + 150 = 1.400 g.
- Bei 300 g passendem, nutzbarem Filament im Bestand fehlen 1.100 g.
  Im Beispiel sind nur 1-kg-Rollen verfuegbar, also werden zwei Rollen gekauft.
  Bei angenommenen 22 EUR je Rolle und 6 EUR Versand sind das 50 EUR.
- Druckerzugang ist hier vorhanden. Nahtmaterial, Schleifmittel, Befestigung,
  Finish und gegebenenfalls Druckgebuehr oder Strom kommen separat hinzu.
  Bei einem Druckservice klaeren, ob Material, Nachdruck und Versand im
  Angebot enthalten sind.

Fuer Hybridbau beide Verfahren pro Teil erfassen. Kalkuliere die Uebergaenge
mit einer Verbindungsprobe und eigenen Positionen fuer Halter, Klebung oder
Gurtband. Siehe [3D-Druck](3D-Druck.md) und [Befestigung](Unteranzug-Befestigung.md).

### Zusatzkosten fuer optionale Technik

Fuehre Licht, Audio, HUD oder andere Extras als getrennte Teilbudgets. Zu
einem Lichtmodul koennen neben dem Licht auch Kabel, Stecker, Halter und
Energieversorgung gehoeren. Beispiel fuer eine Zukaufrechnung mit angenommenen
Betraegen von 18 EUR fuer das Modul, 7 EUR fuer Anschlussmaterial, 5 EUR fuer
Halter und 6 EUR fuer den Versand. Das ergibt 36 EUR. Eine im Beispiel
vorhandene Versorgung fliesst nach Klaerung der Kompatibilitaet als Bestand
ein. Arbeitszeit fuer Tischtest und Einbau separat erfassen.

Beim [Bodenrahmen](Exoskelett.md#3a-neues-entwicklungsziel-ruestungslast-zum-boden)
stehen tragende Detailkonstruktion und reale Versuche aus. Fuehre ihn als
offenes Entwicklungsbudget ausserhalb der Summe fuer die tragbare Ruestung.
Ein separat betrachtetes Seriengeraet hat eigene Beschaffungs- und
Integrationskosten. Fuer ein statisches Exponat stattdessen Aufnahmen,
Staender und Transport einplanen. Den Projektstand zeigt der
[Nachweisstatus](../../Progress/Mjolnir-Readiness.md).

## Spartipps

- Kaufe erst fuer die Probe. Bestelle das Material fuer weitere Teile erst,
  wenn Groesse, Befestigung und Finish am Muster geklaert sind.
- Vergleiche bei knappen Werkzeugressourcen Leihe, Werkstattzugang und
  Auftragsfertigung anhand von Gesamtpreis und tatsaechlich nutzbaren Terminen.
- Fuehre Reste nach Staerke, Material und Farbe. Plane eine Farb- oder
  Klebeprobe aus einem passenden Rest, bevor du ein neues Gebinde oeffnest.
- Halte fuer jede Baugruppe fest, welches Extra du bei Mehrkosten verschieben
  kannst. Aktualisiere nach der Probe Bedarf, offene Preise und Reserve.
