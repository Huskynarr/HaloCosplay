<a name="helmet-step-2-elektronik-lackierung-und-finish"></a>

# Helm Schritt 2 - Elektronik, Lackierung und Finish

## Voraussetzung

Beginne nach dem [Passform-Check in Schritt 1](Step1.md#passform-check).
Einstieg, Polster, direkte Sicht und Visierbefestigung sollen am Rohbau
funktionieren. Die Naehte sollen ausgehaertet und die Schale fuer das
Finish vorbereitet sein. Das Visier bleibt herausnehmbar. Ein Helm
ohne Elektronik geht direkt zur [Lackierung](#3-lackierung).

**Projektstand.** Das Repository enthaelt eine
[HUD-Demo](../../Documentation/Guides/Elektronik-HUD.md#vorhandene-software-und-grenzen)
und einen [Entwurf fuer den Innenausbau](../../Documentation/Guides/Mjolnir-Helmintegration.md).
Der Einbau hier ist eine Arbeitsmethode. Er belegt weder die Kompatibilitaet
eines Moduls noch eine fertige Helmrevision. Halter erst nach dem Werkbanktest
und der Anprobe endgueltig positionieren.

## 1. Elektronik einbauen

### OLED-Display montieren

1. **Modul am Tisch pruefen.** Schnittstellenmodus, Versorgung, Logikpegel,
   Pinbelegung und gegebenenfalls Reset aus dem Datenblatt der konkreten
   Platine entnehmen. Beim
   [Waveshare-Beispiel](https://www.waveshare.com/wiki/1.51inch_Transparent_OLED)
   ist Vierdraht-SPI voreingestellt. I2C setzt die passende Konfiguration
   des konkreten Moduls voraus. Ausrichtung und bei I2C die tatsaechliche
   Busadresse in der eigenen Konfiguration festhalten.
2. **Halter mit Attrappe testen.** Mit Visier, Polstern und Brille im Stand
   pruefen, ob Halteteile und Display ausserhalb der zentralen, seitlichen
   und unteren Sichtbereiche bleiben, die du zum Gehen brauchst. Auch das
   ausgeschaltete Modul beansprucht Platz im Sichtfeld.
3. **Lesbarkeit erst danach beurteilen.** Bei hellem und gedaempftem Licht
   zwischen Anzeige und Umgebung blicken. Auf Reflexe, Blendung und
   Kollision mit der Brille beim Absetzen achten. Das Modul abnehmbar oder
   sicher wegklappbar befestigen. Wenn du zum Ablesen angestrengt
   fokussieren musst oder das Modul die direkte Sicht einschraenkt, lass es
   beim Tragen weg.
   Ein Tischtest der Anzeige belegt noch keine funktionierende Nahoptik.

### Raspberry Pi montieren

Wenn ein Pi vorgesehen ist, ihn zuerst mit der tatsaechlichen Anzeige,
Versorgung und dem vorgesehenen Kabelsatz auf der Werkbank betreiben.
Rechnerposition nach Platz, Gewicht, Waerme und Zugang waehlen. In der
Schale eine herausnehmbare Halterung mit Abstand zum Kopf und geschuetzten
Kontakten einsetzen. Kabel gegen Zug am Board sichern und vom Visierfalz,
Polster und Einstieg fernhalten. Ist der Helm hinten zu schwer oder eng,
den Rechner ausserhalb der Schale vorsehen und die Schnittstelle neu
pruefen.

Das [HUD-Grundkonzept](../../Documentation/Guides/Elektronik-HUD.md#versorgung-und-montage)
sieht die Stromversorgung ausserhalb des Helms vor. Anschluss,
Nennspannung und Strombedarf fuer die tatsaechlichen Module abgleichen.
**Kompatibilitaetsbeispiel.** Fuer einen Raspberry Pi Zero 2 W nennt die
[PiSugar-Kompatibilitaetsliste](https://docs.pisugar.com/docs/product-wiki/battery/pisugar3/pisugar-3-series)
die Varianten PiSugar 3 und 3 Air. Den konkreten Akku und seine Anschluesse
immer fuer das eingesetzte Board pruefen.

### Luefter einbauen

Markiere Eintritt, Weg an der Visierinnenseite und freien Austritt.
**Einbaubeispiel.** Der [Helm-Luefterentwurf](../../Documentation/Guides/Elektronik-Luefter.md#helm-luft-zum-visier)
fuehrt Zuluft von den Wangen zur unteren Visierkante und laesst Abluft oben
hinten austreten. Pruefe mit montierten Polstern und Gittern, ob die
Luftwege an deinem Modell frei bleiben. Ein geschuetztes Laufrad und ein
zum Luefter passender Anschluss gehoeren zur Probe. Mit einem leichten
Pruefstreifen ausserhalb des Gitters Einlass, Austritt und Stroemung am
Visier kontrollieren. Danach bei kurzer, beaufsichtigter Anprobe auf
Beschlag, Laerm und Druckstellen achten. Bei Beschlag oder Unwohlsein
absetzen und Luftweg oder Sitz nacharbeiten.

### Visor-LEDs (optional)

Akzentlicht von der Sichtflaeche abschirmen. Einen moeglichen Einbauort
provisorisch bestuecken und die Reflexe mit dem echten Visier bei wenig
Umgebungslicht im Stand pruefen. Ein sichtbarer Lichtpunkt oder eine
Spiegelung in der Geh-Sichtzone bedeutet, Position oder Abschirmung
zu aendern oder den Effekt beim Tragen auszuschalten. Eine erreichbare
Abschaltung ausprobieren. Pinbelegung und Versorgung dem Datenblatt des
konkreten Moduls entnehmen.

### Quick-Disconnect am Nacken

Die loesbare Trennung am unteren Helmrand so platzieren, dass du sie mit
Kragen und Handschuhen erreichst. Steckertyp nach Signal, Spannung und
Strom auswaehlen. Anschluesse eindeutig zuordnen und an beiden Seiten
gegen Zug entlasten. Die Leitung braucht Reserve fuer Kopfdrehung und
keine freie Schlaufe um den Hals. Vor dem Absetzen eine eventuell
angeschlossene Leitung am Stecker loesen. Auf der Werkbank pruefen, wie
die Versorgung vor dem Trennen abgeschaltet wird. Beim Tragetest die
gesamte Absetzfolge mit der spaeteren Kleidung ueben. Siehe
[Helmtrennung und Zugentlastung](../../Documentation/Guides/Mjolnir-Helmintegration.md#4-helmtrennung-und-alleine-bedienbare-schnittstellen).

## 2. Elektronik-Test (VOR der Lackierung!)

Zuerst auf der Werkbank pruefen. Dann im Rohbau mit provisorisch
befestigten Modulen und montiertem Visier wiederholen. Offene Ergebnisse
am eigenen Teil nachholen, bevor Halter endgueltig befestigt werden.

- [ ] **Werkbank.** Versorgung und Belegung passen. Alle vorgesehenen Module starten, lassen sich abschalten und arbeiten auch gemeinsam stabil. Falls Autostart vorgesehen ist, nach einem Neustart pruefen.
- [ ] **Last.** Stromaufnahme und Temperatur an den Einbauorten mit der geplanten Kombination aus Licht, Lueftern und Rechner messen. Werte mit den Grenzen der eingesetzten Module und der Versorgung vergleichen. Einen Lauf ueber die selbst geplante Einsatzdauer ausserhalb des Kopfs pruefen und den Verlauf festhalten.
- [ ] **Luft und Sicht.** Bei montierten Gittern, Polstern und Visier stimmen Ein- und Auslass. Im Stand bei hellem und gedaempftem Licht die freie Sicht mit ausgeschalteter Elektronik pruefen. Danach jede Lichtquelle einzeln einschalten und erneut vergleichen.
- [ ] **Bewegung und Trennung.** Beim langsamen Drehen und Nicken ziehen die Kabel weder am Kopf noch an Steckern. Der Helm laesst sich nach Loesen der vorgesehenen Anschluesse absetzen.

Bei Aussetzern, ungewoehnlicher Erwaermung oder verrutschenden Haltern die
Versorgung abschalten und die Ursache am Tisch klaeren. Fuer einen
unbestueckten Helm gelten weiterhin die mechanischen und optischen Proben.

## 3. Lackierung

### Vorbereitung

Visier, Polster und Elektronik ausbauen. Clip-, Klebe- und Steckflaechen
sowie die Kanten der Luftwege gezielt abdecken. An einem gedruckten
Reststueck denselben Aufbau aus Grundierung, Farbe und gegebenenfalls
Klarlack testen. Technisches Merkblatt und Sicherheitsdatenblatt der
eingesetzten Produkte geben Aufschluss ueber Untergrund, Verarbeitungsweise,
Ablueftung und Schutzmassnahmen beim Schleifen und Lackieren. Die
[DGUV-Information zu fluessigen Beschichtungsstoffen](https://publikationen.dguv.de/Regelwerk/DGUV-Informationen/497/Verarbeiten-von-fluessigen-Beschichtungsstoffen-Brand-und-Explosionsschutz)
erlaeutert, worauf es bei Lueftung sowie beim Brand- und Explosionsschutz
ankommt.

### Lackierschritte

Das Farbschema an der gewaehlten Ruestungsreferenz abgleichen. Als
**Gestaltungsbeispiel** Kuppel und Wangen in gedecktem Gruen, Unterkiefer
und Lueftungsblenden in dunklem Grau bemustern. Erst die Grundflaechen,
dann die abgesetzten Bereiche bearbeiten. Schichten und
Ueberarbeitungsfenster nach den verwendeten Produkten waehlen. An der
Probe pruefen, wann sich Klebeband rueckstandsfrei abziehen laesst, ohne
die Farbe mitzunehmen. Glanz und Farbgrenzen vor der Endmontage bei
Streiflicht beurteilen. Weitere Hinweise zu
[Farbschema und Farbproben](../../Documentation/Guides/Lackierung-Finishing.md#3-farbschema-nach-ruestungsreferenz).

### Weathering

Vertiefungen am Probeteil mit einem vertraeglichen dunklen Wash betonen.
Ueberschuss von den Flaechen nehmen, solange die Probe es zulaesst.
Trockene Kantenakzente sparsam an vorstehenden Ecken und Griffstellen
setzen. Links und rechts aus Armlaenge vergleichen und Effekte bei Bedarf
auf der Probe reduzieren. Visier, Clipauflagen und Kontaktflaechen
freihalten.

### Versiegelung

Klarlack nur einsetzen, wenn er auf der Probe mit Farbe und Weathering
vertraeglich ist und den gewuenschten Glanz ergibt. Nach dem Trocknen die
Probe auf Schleier, weiche Schichten oder hochgezogene Farbe pruefen.
Die Schale nach Herstellerangabe vollstaendig aushaerten lassen, bevor
Polster, Clips und Kabel wieder Druck auf die Flaechen geben.

## 4. Endmontage

1. Abdeckungen von Falz, Clipsitz und Lueftungsschlitzen entfernen. Die
   vorgesehenen Luftwege kontrollieren. Lacknasen am Sitz vor dem Einbau
   beseitigen. Das Visier muss ohne Pressen in der Auflage sitzen.
2. Halter, Polster und gegebenenfalls Elektronik bei getrennter Versorgung
   montieren. Sitz der Kassetten, Stecker und Zugentlastung pruefen.
3. Das Visier einclipsen und ausserhalb des Kopfs durch leichtes Neigen und
   Anfassen den Sitz pruefen. Erneut aus- und einbauen, wenn eine Halterung
   beim ersten Einsetzen hakt.
4. Elektronik bei Bedarf auf dem Tisch anschliessen. Anschliessend
   Sicht- und Absetzprobe mit der endgueltigen Ausstattung wiederholen.

## 5. Abschluss-Checks

Die erste Bewegung mit einer zweiten Person in einem freien, ebenen
Bereich pruefen und kurz beginnen. Vor Treppen oder Gedraenge den Helm
absetzen, wenn du Stufen, Personen oder Hindernisse bei dem vorhandenen
Licht nicht direkt sicher erkennen kannst. Bei einem Fehler in der Probe
Helm absetzen und die betroffene Baugruppe erneut pruefen.

- [ ] **Direkte Sicht.** Bodenmarkierungen, seitliche Hindernisse und Personen sind ohne Kamera, HUD und Licht erkennbar. Einbauteile, Toenung und eingeschaltete Effekte beeintraechtigen diese Sicht nicht.
- [ ] **Sitz und Komfort.** Mit Brille, Haube und Kragen verrutscht der Helm beim Nicken und Drehen nicht. Auf Druckstellen, Beschlag und Waerme achten.
- [ ] **Absetzen.** Verschluss und gegebenenfalls Steckverbindung sind mit Handschuhen erreichbar. Helm und Kabel bleiben beim Absetzen an nichts haengen, auch bei abgeschalteter Elektronik.
- [ ] **Baugruppen.** Visier und Polster bleiben in ihren Aufnahmen. Lueftergitter, freie Luftwege und Zugentlastung kontrollieren. Optionale Effekte einzeln abschalten koennen.
- [ ] **Dokumentation.** Revision, tatsaechliche Ausstattung, Lichtverhaeltnisse und Ergebnisse im eigenen Bauprotokoll festhalten. Die [Abnahmevorlage](../../Tests/TestReports/Mjolnir-Abnahme.md) hilft dabei. Nach Aenderungen an Polstern, Visier, Haltern oder Verkabelung die betroffenen Proben wiederholen.
