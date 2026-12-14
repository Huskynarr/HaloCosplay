# Software und Einbauten einzeln testen

Nimm den [Testzettel aus Schritt 1](Step1.md) und pruefe jede Funktion
separat. Halte den Zustand vor und nach jeder Aenderung fest. Bei einem
fertigen Lueftermodul ohne eigene Software kannst du direkt zum
[Vergleich am Rohbau](#vergleich-am-rohbau) springen.

## HUD ohne Display ausprobieren

Der Bildtest benoetigt Python und Pillow. Im Projektstamm ausfuehren,
wenn die [Abhaengigkeiten](../../Code/HelmetControl/requirements.txt)
vorhanden sind.

```bash
mkdir -p build
python3 Code/HelmetControl/hud_display.py --selftest build/HudTest.png
```

Oeffne die erzeugten Dateien mit dem Anfang `HudTest` im Ordner
`build`. Vergleiche Symbole und Textraender mit der vorgesehenen
Anzeigeflaeche. Die Bilder enthalten Beispieldaten.

Pruefe das Display separat mit der Herstellerdemo. Der
[Anzeige-Code](../../Code/HelmetControl/hud_display.py) erwartet I2C.
Beim Waveshare 1,51-Zoll-Beispiel ist ab Werk SPI ausgewaehlt.
Die Adresse in [config.example.json](../../Code/HelmetControl/config.example.json)
ist ein Beispiel. Gleiche die tatsaechliche Konfiguration mit der
[Anleitung zur Inbetriebnahme](../../Documentation/Guides/Elektronik-HUD.md)
ab. Einen [automatischen Start](../../Documentation/Guides/Elektronik-Autostart.md)
erst einrichten, wenn der Einzelstart mit deinem Modul funktioniert.

## Licht und Luefter am Tisch vergleichen

Die Datei [HelmetMultiEffects.ino](../../Code/HelmetControl/HelmetMultiEffects.ino)
enthaelt die Beispielsteuerung. Gleiche die Zahl der Pixel und die
Funktion der Anschluesse mit dem eigenen Aufbau ab. Fuer die
[Pi-Steuerung](../../Code/HelmetControl/helmet_control.py) muessen
Kommunikation und elektrische Pegel zusammenpassen.

- Fotografiere eine beleuchtete Platte aus der geplanten Entfernung
  bei gleicher Belichtung mit zwei Helligkeitsstufen. Miss jeweils die
  Leistungsaufnahme, auch bei der hellsten vorgesehenen Einstellung.
- Pruefe die [Luefterfunktion](../../Documentation/Guides/Elektronik-Luefter.md)
  mit Gittern und Luftkanal. Beobachte, ob der Luefter beim Neustart
  anlaeuft und wie sich der Ausfall der Steuerung auswirkt.
- Wiederhole beide Tests mit allen vorgesehenen Geraeten und Kabeln.
  Vergleiche den [Energieverbrauch](../../Documentation/Guides/Elektronik-Strombudget.md)
  mit deiner geplanten Einsatzzeit.

## Vergleich am Rohbau

Montiere zuerst nur die Halter und pruefe den Einstieg. Die Versorgung
bleibt ausserhalb des Helms. Fuehre die [Helmprobe](../Helmet/Step2.md)
mit den geprueften Einbauten durch. Beim Abnehmen muessen die
Steckverbindungen erreichbar bleiben und Kabel duerfen sich weder
am Visier noch am Kragen verfangen.

Notiere pro Durchgang die verwendete Modulversion, die geaenderte
Einstellung, den Unterschied zum ersten Versuch und verbleibende Fehler.
Bei Aussetzern die betroffene Baugruppe wieder einzeln am Tisch pruefen.
