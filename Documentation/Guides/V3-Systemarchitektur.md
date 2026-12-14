# V3-Systemarchitektur: Alle Module im Zusammenspiel

## Einordnung in das konfigurierbare Projekt

V3 beschreibt, wie optionale Technik zusammenarbeiten kann. Fuer ein getragenes
Cosplay ist ein mechanisch bedienbares Kostuem mit direkter Sicht die
Ausgangsbasis. Waehle nur Module, die fuer deinen Auftritt etwas beitragen und
die du im Kostuem bedienen kannst. Lueftung bei Beschlag, ein dezentes Licht
und verstaendliche Sprache sind oft nuetzlich, selbst wenn du auf ein Display
verzichtest.

Im [Projektprofil](Mjolnir-Konfiguration.md) haeltst du deine Auswahl fest.
Die [Mjolnir-Elektronik](Mjolnir-Elektronik.md) fuehrt durch Platzprobe und
Bedienung. Der [Systementwurf](Mjolnir-Systementwurf.md) beschreibt den
mechanischen Traeger und Einstieg. Ein gewaehltes Serien-Exoskelett bleibt
mit Herstellerbedienung und eigener Versorgung eigenstaendig.

Die [historische V3-Grafik](V3-Systemarchitektur.svg) bleibt als Uebersicht
frueherer Ideen verlinkt. Ihre Akkuposition, Sicherungswerte und
`FOGGER_PIN`-Verbindung sind kein Verdrahtungsplan fuer das heutige Projekt.

## 1. Grundprinzip: Entkoppeln statt zentralisieren

Plane Komfort und Show so, dass sich die Show abschalten laesst und die
Komfortlueftung dabei weiter versorgt wird. Halte den Verschluss und die
Sicht auch bei ausgeschaltetem Rechner bedienbar. Fuer Licht und Ton sind
erreichbare lokale Bedienelemente der Ausgangspunkt. Eine gemeinsame
Powerbank, ein gemeinsamer Controller oder ein gemeinsamer Kabelweg koennen
trotz getrennten Programmen mehrere Funktionen gleichzeitig ausfallen lassen.

Im Repo gibt es zwei optionale Daten- und Steuerwege fuer den Helm:

- **USB/Serial.** Der ESP32-SensorFeeder sendet JSON. Das OLED-HUD bekommt
  Heading und Akkustatus ueber [sensor_bridge.py](../../Code/HelmetControl/sensor_bridge.py)
  und die Zustandsdateien. Die Passthrough-Demo liest den Port selbst.
  Betreibe pro Port nur einen Leser. Heading ist eine relative Gyro-Drehung
  mit Drift. Die Akkuzahl ist eine Spannungsschaetzung fuer die im Sketch
  hinterlegte 2S-Konfiguration. Der Sketch sendet auch die IMU-Temperatur,
  die weder die Lufttemperatur im Helm misst noch eine Luefterregelung speist.
- **I2C.** [helmet_control.py](../../Code/HelmetControl/helmet_control.py) kann
  am Helm-Nano unter `0x08` Helligkeit, Farbe, Effekt und Luefter-PWM setzen.
  Der lokale Taster wechselt den LED-Effekt. Bei laufendem Nano fallen Werte
  unter `FAN_DEFAULT` nach rund zehn Sekunden ohne passende I2C-Kommandos
  auf den Standardwert zurueck. Das stellt bei Ausfall von Nano, Luefter
  oder Versorgung keinen Luftstrom wieder her.

[Sprachsteuerung](Elektronik-Sprachsteuerung.md) ist eine weitere optionale
Bedienung. Das Skript kann I2C-Kommandos senden und GPIO-Tasterimpulse fuer
Effekte ausgeben. Die Impulse belegen keinen angeschlossenen
Rueckeneffekt-Controller und steuern den vorgesehenen PMI-Nebler nicht.
Bei Licht oder Ton zuerst den lokalen Bedienweg erproben.

## 2. Module und Verantwortlichkeiten

| Modul | Im Repo vorhanden | Grenze fuer den Einbau |
| --- | --- | --- |
| Helmpixel und Luefter | [Helm-Sketch](../../Code/HelmetControl/HelmetMultiEffects.ino) mit Effekt-Taster, I2C und PWM-Rueckfall | Beispiel fuer Pixel und den vorgesehenen Luefterausgang. Die geplanten Vierleiter-Luefter brauchen eine passende PWM-Schnittstelle. |
| Ruestungspixel | [Ruestungs-Sketch](../../Code/ArmorControl/MultiEffects.ino) mit lokalen Effekten und optionalem [Alarm und Beruehrungseffekt](Elektronik-Show-Praxis-Module.md) | Beispiel fuer adressierbare Pixel. Es gibt damit noch keine fertige Konstantstromsteuerung fuer Helm und Ruecken. |
| Kleines HUD mit direkter Sicht | [OLED-HUD](Elektronik-HUD.md) mit Bild-Selbsttest und I2C-Backend. Der [SensorFeeder](../../Code/HelmetControl/AR/SensorFeeder/SensorFeeder.ino) ist eine optionale Datenquelle. | Displaymodus und Optik pruefen. Demoanzeigen und echte Messwerte auseinanderhalten. |
| Kamera-Passthrough | [Kamera-/Overlay-Demo](../../Code/HelmetControl/AR/README.md) mit Softwarewarnungen und hardwarefreiem Logiktest | Stationaerer Versuch. Die Kennzahlen belegen weder Glas-zu-Glas-Latenz noch sichtbare Bildrate. |
| Rueckenlicht, trockene Effektluft und Nebel | [Auslegung](Elektronik-Schubduesen.md) fuer getrennte Baugruppen und einen manuellen Fotoablauf | Kein getesteter Gesamtaufbau und keine implementierte automatische Synchronisation. Realer Versuch im [Nebelprotokoll](../../Tests/TestReports/Mjolnir-Nebel-Abnahme.md) offen. |
| Stimme und optionale Befehle | Der [Audio-Guide](Elektronik-Audio.md) beschreibt Direktverstaerkung. [voice_control.py](../../Code/HelmetControl/voice_control.py) bietet Helmfunk-Klang und Push-to-Talk-Befehlslogik. | Mikrofon, Audioausgabe, Bedienung und Verstaendlichkeit muessen am realen Helm erprobt werden. |

Die CI prueft mit `Tests/Firmware/run.py` die Logik der Helm- und
Ruestungssketches auf dem Host mit Arduino-Nachbildungen. Die
[Baukasten-Pruefung](../../Tests/TestReports/Mjolnir-Baukasten-Verification.md)
belegt Softwarefunktionen fuer die Planung. Passform, Sicht, Waerme, Versorgung
und Ausstieg sind im [Muster-Nachweisregister](../../Progress/Mjolnir-Readiness.md)
offen.

## 3. Stromverteilung: drei Schienen

Die drei Schienen des frueheren Beispiels waren Rechner, Effekte mit Lueftung
und Audio. Im [aktuellen Einbauplan](Mjolnir-Einbauplan.md#stromkreise-und-kabelbaum)
sind Komfort und Effekte getrennt. Anzahl und Spannung der Abgaenge ergeben
sich aus den gewaehlten Verbrauchern.

| Zweig | Planungsbasis |
| --- | --- |
| Komfort | Geregelte 5 V fuer passende Luefter. Auch bei Show-Aus versorgt. |
| Effekte | Passende Versorgung fuer Pixel oder der geplante 15-V-Zweig mit Konstantstromtreibern fuer Power-RGB. Passende Effektcontroller und trockene Effektluefter erhalten im Power-RGB-Aufbau einen geregelten 5-V-Abgang. |
| Rechner und Display | Falls vorgesehen, Versorgung nach konkretem Rechner, Display, Kamera und USB-Last. Beim Pi 5 begrenzt eine kompatible 3-A-Versorgung das USB-Strombudget in der Standardeinstellung auf insgesamt 600 mA. Siehe [Raspberry Pi zur Stromversorgung](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply). |
| Audio und Nebel | Audio nach gewaehltem Geraet, gegebenenfalls mit eigenem Akku. Der geplante Nebler bleibt bei Originalversorgung und Originalbedienung. |

Erfasse Spannung, typische Last, Einschaltspitze und hoechste vorgesehene
gleichzeitige Last pro Zweig. Miss mit vorgesehenen Akkus, Kabeln und Lasten,
ob Lichtwechsel oder Zu- und Abstecken einen Neustart ausloesen. Getrennte
Schalter allein schuetzen nicht vor einem gemeinsamen Versorgungsausfall.
Fuer die Laufzeit nutzbare Ausgangsenergie in Wh und mittlere Eingangsleistung
in W erfassen. Das Verhaeltnis ergibt eine Schaetzung in Stunden, die du mit
deinem Licht-, Luefter- und Rechnerbetrieb ueberpruefst. Absicherung und
Kabelwege stehen in [Mjolnir-Elektronik](Mjolnir-Elektronik.md#grundausstattung-mechanische-tueren-elektrische-anzeige).

## 4. POV-Kamera (Aufnahmen aus dem Helm)

Fuer Kostuemaufnahmen zuerst eine externe Kamera ausprobieren. Soll der
Blickwinkel aus dem Helm kommen, ist ein separater Recorder oder eine autarke
Kamera eine Option. Probe mit abnehmbarem Halter im Stirn- oder Sensorbereich,
eigenem klarem Fenster und freiem Visierweg. Pruefe mit eingeschaltetem
Kostuemlicht den Bildausschnitt und Reflexe. Start, Stopp, Aufnahmeanzeige und
Speicherzugang muessen im geplanten Ablauf erreichbar sein. Die Kamera
uebernimmt keine Sichtfunktion. Siehe
[Helmkamera und Einbau](Mjolnir-Helmintegration.md#2-helmkamera-unauffaelliger-einbau-mit-freier-optik)
und die [Regeln der konkreten Veranstaltung](Convention-Regeln.md).

Die Passthrough-Demo schreibt keinen HUD-Mitschnitt. Der Pi 5 verwendet laut
[Raspberry Pi zur Kamerasoftware](https://www.raspberrypi.com/documentation/accessories/camera-software.html)
Software-Videoencoder. Ein spaeterer Mitschnitt braucht daher eine eigene
Umsetzung und eine Last- und Waermeprobe. Beim vorhandenen Passthrough wird
der Zeitstempel nach dem Kameraabruf gesetzt. Das Overlay verwendet das Alter
dieses Frames vor der Ausgabe. Ein Warnbanner kann bei blockierter Kamera
erscheinen, solange Programm und Anzeige weiterlaufen. Fuer den stationaeren
Versuch direkte Sicht mechanisch wiederherstellen koennen. Details im
[AR-Guide](Elektronik-AR-Display.md#5-kamera-passthrough-bleibt-ein-eigener-demonstrator).

## 5. Audio-Integration (Kurzfassung)

Wenn der geschlossene Helm die Stimme daempft, zuerst ein passendes
Mundmikrofon und einen fertigen Sprachverstaerker erproben. Ein nach vorne
abstrahlender Lautsprecher am Brust- oder Kragengitter haelt Abstand zum
Mikrofon. Teste bei laufender Lueftung, ob Sprache verstaendlich bleibt,
und ob du Stummtaste und Lautstaerke mit Handschuhen erreichst. Bei
Rueckkopplung Position und Pegel pruefen.

Sounddateien und der Helmfunk-Effekt sind eigene Ausbauschritte. Fuer die
Passthrough-Demo keinen gleichzeitigen Betrieb mit dem
[Sprachskript](Elektronik-Sprachsteuerung.md) auf demselben Rechner einplanen.
Die [Audio-Abnahmefolge](Elektronik-Audio.md#5-konkrete-abnahmefolge) hilft
beim Vergleich mit und ohne Effekte.

## 6. Inbetriebnahme: Modul fuer Modul

1. **Am Tisch.** Jedes gewaehlte Modul mit seiner vorgesehenen Versorgung
   starten. Strom, Bedienung und Verhalten nach Abschalten und Neustart
   notieren. Bei Licht die hellste vorgesehene Einstellung und die
   Startanimation mitpruefen.
2. **Im Rohbau.** Mit [Platzprobe und Bediencheck](Mjolnir-Elektronik.md#platzprobe-und-bedienung)
   Halter, Kabel, Sicht und Griffwege pruefen. Dabei lieber eine Funktion
   weglassen, wenn ihr Bedien- oder Servicezugang eine Schale blockiert.
3. **Zusammen am Tisch und danach in Montur.** Komfort zuerst pruefen.
   Dann Licht, Rechner und Audio einzeln zuschalten. Gemeinsame Last,
   Stoergeraeusche, Waerme und Ausfaelle beobachten. In Montur die geprobten
   Bewegungen und den stromlosen Ausstieg wiederholen. Messwerte und
   Konfiguration in der [Abnahmevorlage](../../Tests/TestReports/Mjolnir-Abnahme.md)
   festhalten.

### Einschaltreihenfolge am Con-Morgen

Nutze die Reihenfolge aus deiner Probe. Vor dem Schliessen des Helms
Sicht, Entriegelung und die eingeplante Lueftung kontrollieren. Danach nur
die fuer den Auftritt benoetigten Effekte einschalten, kurz sprechen und
Stummtaste sowie Show-Aus pruefen. Aufnahme und Nebel bleiben bis zum
vereinbarten Einsatz aus. Der [Messebetrieb](Mjolnir-Messebetrieb.md) trennt
getragene Auftritte, ungetragene Vorfuehrung und Wartung.

## 7. Ausfall-Matrix (was passiert wenn X stirbt)

| Ausfall | Womit du rechnen solltest | Aktion in der Probe |
| --- | --- | --- |
| HUD oder Kamera-Passthrough | HUD kann dunkel oder eingefroren sein. Beim stationaeren Passthrough kann das Kamerabild samt Warnung fehlen. | Stehen bleiben, Optik wegklappen, Visier oeffnen oder Helm absetzen. Erst mit direkter Sicht weitergehen. |
| SensorFeeder | Akkudaten koennen fehlen und Heading kann auf einem alten oder voreingestellten Wert stehen. | Anzeige ignorieren, bei Bedarf Versorgung am Geraet pruefen. |
| Helm-Nano, Luefter oder Komfortversorgung | Je nach Aufbau fallen Luefter und Helmpixel gemeinsam aus. Beschlag kann die Sicht beeintraechtigen. | Bei Beschlag oder fehlender benoetigter Lueftung Helm oeffnen oder absetzen. Erst mit freier Sicht weitergehen. |
| Licht oder Audio | Effekt fehlt, startet neu oder der geschlossene Helm daempft die Stimme. | Betroffenen Zweig abschalten. Fuer ein Gespraech gegebenenfalls Helm oeffnen. Komfort und Ausstieg separat pruefen. |
| Nebler | Ausloesung oder Rueckmeldung kann ausbleiben. | Vorfuehrung stoppen, Originalbedienung am Geraet nutzen und den geprobten Ablauf mit Licht allein verwenden. |

## Verwandte Guides

- [Elektronik fuer den Kostuembau](Mjolnir-Elektronik.md) und [Einbauzonen](Mjolnir-Einbauplan.md)
- [Strombudget](Elektronik-Strombudget.md), [Verdrahtung](Elektronik-Verdrahtung.md) und [Luftfuehrung](Elektronik-Luefter.md)
- [Lichtmodule](Mjolnir-Lichtmodule.md), [Rueckeneffekte](Elektronik-Schubduesen.md) und [Audio](Elektronik-Audio.md)
- [AR-Optik](Elektronik-AR-Display.md), [Autostart](Elektronik-Autostart.md) und [Ruestungstraeger](Exoskelett.md)
