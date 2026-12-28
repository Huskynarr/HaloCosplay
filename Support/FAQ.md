# FAQ (Haeufig gestellte Fragen)

## Einstieg

**Womit fange ich an?**

Beginne mit der [Papierprobe am Unterarm](../Documentation/Guides/Start-Hier.md).
Waehle eine Ruestungsreferenz und entscheide, ob du das Ergebnis tragen oder
ausstellen willst. Die
[Projektaufgaben](../Documentation/TODO.md) helfen bei der Reihenfolge.

**Welcher Bauweg passt zu mir?**

Mit Foam kannst du mit einem Schnittmuster beginnen. Beim 3D-Druck brauchst
du ein passendes Modell und Zugang zu einem Drucker oder Druckservice. Bei
Hybridbau entscheidest du je Baugruppe und probierst die Verbindung der
Materialien am Muster aus. [Bauwege und Varianten](../Documentation/Guides/Varianten.md)
vergleicht die Wege. Licht, Audio, HUD und Exoskelett sind separate Entscheidungen.

**Kann ich aus dem Projektprofil direkt eine fertige Ruestung drucken?**

Das [digitale Baupaket](../Documentation/Guides/Mjolnir-Baupaket.md) liefert
unter anderem parametrisierte Bauraeume und Komponentenproben. Fuer einen
konkreten Aufbau fehlen je nach Referenz noch passende Detailmodelle,
Anpassungen und reale Proben. Der
[Nachweisstatus](../Progress/Mjolnir-Readiness.md) zeigt offene Punkte. Der
[Bodenrahmen](../Documentation/Guides/Exoskelett.md#3a-neues-entwicklungsziel-ruestungslast-zum-boden)
ist ein Entwicklungsziel mit offenen realen Nachweisen.

## Kosten und Zeit

**Wie komme ich zu einem Budget fuer meinen Aufbau?**

Nutze den [Kostenleitfaden](../Documentation/Guides/Kosten.md) fuer Bedarf,
Bestand und Angebote. Im [Budget-Editor](../web/budget/) kannst du eine
eigene Stueckliste rechnen und als JSON herunterladen.

**Wie finde ich heraus, ob ich bis zum Termin fertig werde?**

Protokolliere zuerst eine Baugruppe. Trage freie Arbeitstermine, Maschinenzeit
und Wartezeit getrennt in den [Zeitplan](../Documentation/Guides/Zeitplan.md)
ein. Lege fest, wann du spaetestens ueber optionale Teile und Finish entscheidest.

## 3D-Druck

**Welches Filament passt zu meinem Teil?**

Vergleiche das Datenblatt des konkreten Filaments, dein Druckprofil und
die erwartete Beanspruchung. Drucke eine kleine Probe in der vorgesehenen
Orientierung und pruefe daran Naht, Befestigung und Finish. Die
[Materialuebersicht von Prusa](https://help.prusa3d.com/filament-material-guide)
hilft bei der Vorauswahl. Siehe auch [3D-Druck](../Documentation/Guides/3D-Druck.md).

**Wie viel Filament soll ich bestellen?**

Slice die gewaehlten Teile in deiner Groesse. Verwende den Verbrauch pro
Druckplatte und rechne getrennte Testdrucke und vorhandene Reste ein. Die
[Beispielrechnung](../Documentation/Guides/Kosten.md#filamentbedarf-und-rollenpreis)
zeigt, wie daraus die Zahl der zu kaufenden Rollen wird.

**Passt mein Helm auf meinen Drucker?**

Lade das angepasste Modell in den Slicer fuer deinen Drucker. Pruefe, ob
es in sinnvoller Ausrichtung inklusive Stuetze und Rand in den nutzbaren
Druckraum passt. Wenn du es teilen musst, lege die Naht so, dass du sie
bei der Montage erreichen kannst, und pruefe die Passung am Probestueck.

**Wo finde ich passende Dateien?**

Beginne bei den [STL-Quellen](../Resources/STL-Quellen.md). Vergleiche
Referenz, Dateiumfang, Nutzungsbedingungen und Skalierbarkeit. Klaere,
ob Helm und Visier im gewaehlten Paket enthalten sind und in welcher Form.
Teste die Passform vor dem Druck eines ganzen Satzes.

## Elektronik

**Brauche ich ein HUD oder mehrere Controller?**

Plane nach Funktion. Ein Lichtakzent und ein Display mit eingeblendeten
Informationen sind unterschiedliche Funktionen. Waehle Controller erst,
wenn Effekte, Display und Schnittstellen feststehen. Fuer die Planung
helfen [Beleuchtung](../Documentation/Guides/LED-Effekte.md) und
[HUD](../Documentation/Guides/Elektronik-HUD.md).

**Wie lange haelt meine Stromversorgung?**

Erfasse die Leistungsaufnahme im geplanten Betrieb, etwa mit den tatsaechlich
genutzten Licht- und Anzeigeeinstellungen. Schaetze die Laufzeit aus nutzbaren
Wh und gemessenen W und pruefe sie am fertigen Aufbau. Eine mAh-Angabe allein
liefert keine Betriebsdauer. Siehe
[Laufzeitrechnung](../Documentation/Guides/Elektronik-Strombudget.md#laufzeit-formel).

## Convention

**Was muss fuer meinen ersten Auftritt fertig sein?**

Eine passende Teilruestung kann fuer ein Treffen oder Fotos reichen. Lege
den Umfang nach Vorhaben und [aktuellen Veranstalterregeln](../Documentation/Guides/Convention-Regeln.md)
fest. Probiere Anlegen, Abnehmen, Sicht und Bewegungsraum in der tatsaechlichen
Kombination aus. Fuer ein statisches Exponat zaehlen auch Transport, Aufbau
und Standfestigkeit.

**Wie schwer wird die Ruestung?**

Wiege die montierten Baugruppen samt Polstern, Befestigungen, Visier und
gegebenenfalls Elektronik und Akku. Erfasse Unteranzug und Schuhwerk, wenn
du das gesamte getragene Gewicht wissen willst. Solange Baugruppen fehlen,
bleibt die Summe vorlaeufig. Wie sich die Last verteilt und wie gut du dich
bewegen kannst, zeigt erst die [Anprobe](../Documentation/Guides/Mjolnir-Massanpassung.md#reihenfolge-der-passproben).

**Wann hilft eine Begleitperson?**

Klaere anhand deiner Probe und der Veranstaltung, wobei du Hilfe brauchst,
etwa beim Anlegen, in dichtem Gedraenge oder beim Abnehmen von Teilen.
Sprecht vorher ab, wie ihr euch verstaendigt und wo ihr eine Pause machen
koennt. Wenn die Sicht zum Gehen nicht ausreicht, nimm den Helm dafuer ab.
Siehe [Absprachen fuer die Begleitung](../Documentation/Guides/Convention-Alltag.md#mit-begleitung-unterwegs).

**Wie plane ich Trinken, Pausen und Toilettengaenge?**

Probiere vorab, welche Teile du ablegen musst und ob du danach allein
wieder hineinkommst. Klaere, wo Teile sauber abgestellt werden koennen.
Plane Pausen mit abgenommenem Helm und zugaenglichem Getraenk. Die Abschnitte
[Pausen und Trinken](../Documentation/Guides/Convention-Alltag.md#pausen-essen-und-trinken)
und [Toilettenpause](../Documentation/Guides/Convention-Alltag.md#toilettenpause-mit-hueft--und-beinplatten)
liefern Ideen fuer die eigene Probe.

## Hilfe und Community

**Wo kann ich eine konkrete Baufrage stellen?**

Bei der [405th Infantry Division](https://www.405th.com/) findest du
Halo-Bauberichte und Austausch. [Animexx](https://www.animexx.de/) und die
[Community-Uebersicht](../Resources/Community.md) sind weitere Einstiege.
Nenne bei einer Frage Referenz, Material, Arbeitsschritt und den bisherigen
Versuch. Ein Foto der betroffenen Stelle und relevante Messwerte helfen bei der
Fehlersuche.
