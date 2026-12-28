# Zeitplan (Richtwerte)

Plane vom eigenen Bauziel aus. Bei [Foam, 3D-Druck und Hybridbau](Varianten.md)
unterscheiden sich die Arbeitsschritte. Optionale Technik und der gewaehlte
Einsatz kommen als eigene Arbeitspakete hinzu.

## Gesamtdauer

Fuehre drei Zeiten getrennt. Addiere sie fuer den Kalender nur dort, wo sie
sich gegenseitig blockieren.

| Zeitart | Was eintragen? | Wie ermitteln? |
| --- | --- | --- |
| Aktive Arbeitszeit | Planen, anpassen, fertigen, nacharbeiten, aufraeumen, anprobieren | Eine Baugruppe samt Vorbereitung protokollieren und vergleichbare Teile ableiten |
| Maschinenzeit | Belegte Drucker- oder Werkstattzeit je Job | Slicer-Schaetzung mit einem realen Job abgleichen und zugaengliche Zeitfenster buchen |
| Wartezeit | Lieferung, Werkstatttermin, Trocknen oder Aushaerten | Angebot, Termin, Produktmerkblatt und tatsaechliche Bedingungen abgleichen |

**Rechenbeispiel fuer ein Unterarmpaar mit Druckschalen.** Angenommen, du
setzt nach dem Muster 2 h fuer Anpassung und Slicer, 3 h fuer Kleben und
Nahtarbeit, 3 h fuer Finish, 2 h fuer Befestigung und Anprobe sowie 2 h fuer
eine moegliche Korrektur an. Das sind 12 h Handarbeit. Bei 5 h verfuegbarer
Handarbeit pro Woche brauchst du rechnerisch mindestens drei Wochenfenster.
Wenn zwei Druckjobs zu je 7 h in die Werkstattfenster passen und in Woche 1
fertig werden, koennen Naehte in Woche 1 und Finish in Woche 2 folgen, die
Anprobe und Korrektur in Woche 3. Braucht der letzte Auftrag laut
Produktmerkblatt laenger bis zur Belastbarkeit oder faellt ein Druckslot
aus, verschiebt sich die Anprobe. Die Zahlen sind angenommen und gelten
nur fuer dieses Beispiel.

## Phasen im Detail

| Schritt | Ergebnis fuer den naechsten Schritt |
| --- | --- |
| Umfang, Referenz und Teilereihenfolge festlegen | Liste fuer Grundumfang und spaetere Extras, Material und Werkstattzugang geklaert |
| Eine Probe mit Unteranzug, Polster und Befestigung anpassen | Groesse, Bewegungsraum und Anschlussstellen am Muster beurteilt |
| Teile zuschneiden, drucken oder bestellen | Teil und Seite zugeordnet, Anschluesse an Nachbarteilen geprueft |
| Baugruppen roh montieren und anprobieren | Korrekturbedarf dokumentiert, Lage von Visier, Haltern und Verschluessen erprobt |
| Oberflaechen auf Muster testen und fertigstellen | Zeit zwischen Auftraegen und bis zur vorgesehenen Nutzung eingeplant |
| Optionale Technik am Tisch und anschliessend eingebaut testen | Abschalten, Zugaenglichkeit und Funktion im vorgesehenen Aufbau geprobt |
| Einsatz proben und packen | Anlegen, Abnehmen, Verpacken und benoetigte Hilfe eingeplant |

Die [Prototypenfolge](../../BuildGuides/Armor/Mjolnir-Prototypen.md) und die
[Massanpassung](Mjolnir-Massanpassung.md) helfen, teure spaete Aenderungen zu
vermeiden.

## Parallelisierung

- Markiere zu jeder Aufgabe ihre Vorgaenger und die benoetigte Person oder
  Werkstatt. Die Folge, die den Fertigstellungstermin bestimmt, kann bei
  Foam durch die Aushaertung und bei Druckteilen durch knappe Maschinenzeit
  bestimmt sein.
- Nutze Wartefenster fuer Aufgaben, die bereits moeglich sind, etwa
  Gurtproben, Packliste oder einen separaten Elektroniktest. Gemeinsame
  Werkzeuge, Arbeitsflaechen und deine eigene Arbeitszeit bleiben begrenzt.
- Plane Druckjobs nach Herstellerhinweisen, geeignetem Arbeitsplatz und
  Werkstattregeln. Der [NIOSH-Leitfaden fuer 3D-Druck](https://stacks.cdc.gov/view/cdc/135072)
  behandelt Emissionen und Schutzmassnahmen fuer Druckarbeitsplaetze.
- Plane einen fruehen gemeinsamen Termin, wenn Anprobe, Tragen oder der
  Aufbau des Exponats Hilfe erfordert.

## Engpaesse und Zeitfresser

| Aufgabe | So ermittelst du den eigenen Ansatz |
| --- | --- |
| Passform und Visier | Passlehre oder Rohmuster vor dem ganzen Satz pruefen. Fuer ein gekauftes Visier die Lieferzeit und fuer Eigenarbeit eine separate Probe eintragen. |
| Naehte, Versiegelung und Lack | Einen Finish-Durchlauf am Reststueck protokollieren. Zeiten fuer Ueberarbeitung und Aushaertung dem technischen Merkblatt entnehmen. Etikett und Sicherheitsdatenblatt fuer die Verarbeitung heranziehen. Abschnitt 1.2 der [DGUV-Information zum Lackieren](https://publikationen.dguv.de/widgets/pdf/download/article/322#page=12) erklaert die Herstellerunterlagen. |
| Befestigung | Erst mit dem vorgesehenen Unteranzug trocken montieren. Korrekturen an Gurtlage und Verschluessen vor dem Finish abarbeiten. |
| Elektronik | Auf dem Tisch pruefen und danach im Einbau erneut Zeit fuer Kabelwege, Bedienung und Fehlersuche einplanen. |

## Varianten-Abweichungen (V1 Foam / V3 Exoskelett)

### V1 (Foam)

Erfasse Musteranpassung, Uebertragen, Zuschneiden, Formen, Kleben, Versiegeln
und Finish. Miss an einer Schale den Aufwand je Arbeitsgang. Eine zweite
Seite kann vom vorbereiteten Muster profitieren, braucht aber ihre eigene
Passprobe. Wenn du etwa 40 min fuer das gemeinsame Papiermuster und 50 min
je Seite fuer Schnitt und Rohmontage ansetzt, sind das 40 + 2 x 50 = 140 min
aktive Arbeit in diesem Beispiel. Passkorrektur, Finish und Wartezeiten
kommen separat hinzu. [Foam-Bau](Foam-Bau.md) beschreibt den Ablauf.

### V2 (3D-Druck / Hybrid)

Plane Passdrucke, Druckjobs, Abkuehlen und Entnahme, Stuetzentfernung,
Nahtarbeit und Finish als eigene Schritte. Bei Hybridbau die Uebergaenge
zwischen gedruckten Teilen und Foam vor dem Serienzuschnitt ausprobieren.
Fuer Werkstatttermine oder Auftragsdruck auch Transport und Abholung
eintragen. Siehe [3D-Druck](3D-Druck.md).

### V3 (Exoskelett)

Licht, Audio oder Anzeige je nach Bedarf als eigene Termine ansetzen.
Beim geplanten [Bodenrahmen](Exoskelett.md#3a-neues-entwicklungsziel-ruestungslast-zum-boden)
fehlen tragende Detailkonstruktion und reale Nachweise. Fuehre die Entwicklung
als separaten Plan mit offenen Entscheidungen und Pruefschritten. Setze fuer
einen festen Convention-Termin einen Umfang an, der ohne diesen Rahmen
umsetzbar ist. Der [Nachweisstatus](../../Progress/Mjolnir-Readiness.md)
dokumentiert, welche Projektnachweise offen sind.

## Meilensteine setzen

- **Probe ausgewertet.** Arbeitszeit, Maschinenzeit, Verbrauch und
  Aenderungen stehen im Plan.
- **Rohbau anprobiert.** Beim Trageaufbau sind Sitz, Bewegungsraum, Sicht
  und Abnehmen am eigenen Aufbau geprobt. Beim Exponat sind Aufnahmen,
  Stand und Aufbauablauf am vorgesehenen Ort geklaert.
- **Einsatz geprobt.** Die tatsaechliche Zusammenstellung wurde unter den
  geplanten Bedingungen ausprobiert. Offene Punkte und aktuelle
  [Vorgaben des Veranstalters](Convention-Regeln.md) entscheiden mit ueber
  den Einsatz. Eine feste Tragedauer ergibt keine Freigabe.

## Puffer

Plane vom Transport- oder Aufbautag rueckwaerts. Reserviere konkrete Fenster
fuer Nacharbeit, erneute Probe und Packen. Halte fuer lange Lieferungen oder
knappe Druckslots einen Ersatztermin oder einen einfacheren Umfang fest.
Setze den Entscheidungstermin fuer Extras vor deren letztem moeglichen
Starttermin. Vergleiche nach jeder Probe Soll und Ist und rechne die
verbleibenden Aufgaben neu.

## Minimalziel bei Zeitmangel

Lege vorab fest, was du sinnvoll tragen oder ausstellen kannst, etwa eine
passende Teilruestung mit Unteranzug oder ein Einzelteil auf einem Staender.
Wenn der Helm beim Gehen noch die Sicht einschraenkt, plane ihn als separates
Fototeil zum Aufsetzen am Platz oder lasse ihn weg. Schiebe ungepruefte
Zusatztechnik und aufwendiges Finish auf spaeter. Das verbleibende Ziel
erneut komplett anprobieren oder als Exponat probeweise aufbauen.
