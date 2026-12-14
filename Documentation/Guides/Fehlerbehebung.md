# Fehler an der Cosplay-Ruestung finden und beheben

Stell fest, wann der Fehler zum ersten Mal auftritt. Passt die Fuge
bereits auf dem Tisch nicht, pruefst du zuerst die Teile. Tritt der
Fehler erst am Koerper auf, vergleiche die Schale mit und ohne ihre
Aufhaengung. Veraendere pro Versuch eine Sache und behalte ein Muster
des letzten funktionierenden Zustands.

## Die Haelften der Druckschale passen nicht zusammen

Lege die Teile ohne Kleber aneinander. Richte eine markante Kante und
die Mitte der Naht aus. Fixiere sie lose mit Krepp. Vergleiche die beiden
Enden und schau von innen gegen das Licht.

| Beobachtung | Naechster Versuch |
| --- | --- |
| Die Fuge schliesst nur unter Druck. | Loese das Krepp und lege die Schnittkante auf die Kontur aus dem Modell. Steht ein Ende hoch, pruefe Verzug und Drucklage. |
| Der Versatz wird zum Ende hin immer groesser. | Vergleiche Dateistand, Einheit und die Skalierung beider Segmente im Slicer. Pruefe auch, ob das linke und rechte Teil vertauscht sind. |
| Nur die Seite am Druckbett klemmt. | Vergleiche die untersten Schichten mit der Wand darueber. Drucke den Rand als kurzen Abschnitt mit korrigierter erster Schicht. |
| Ohne Passstift liegt die Naht sauber an. | Pruefe den Sitz einzeln. Markiere am Stift die Einstecktiefe und vergleiche sie mit der Aufnahme. Suche nach Resten von Stuetzmaterial. |
| Eine Schicht trennt sich beim Anpassen. | Lege das Teil beiseite. Untersuche am Probedruck, wo die Trennung zur Druckrichtung liegt. Vergleiche Profil, Materialzustand und Schichtbild. |

Bei einer sichtbaren Stufe im Visierfalz lohnt sich eine
[zweite Drucklage](3D-Druck.md#druckorientierung) fuer diesen Ausschnitt.
Vergleiche, bei welcher Lage du die Stuetzen entfernen kannst, ohne die
Auflagekante zu beschaedigen.

## Die EVA-Naht reisst beim Oeffnen

Wiederhole die Bewegung mit einem gebogenen Reststueck. Sieh dir beide
Seiten der offenen Fuge an.

- **Kleber nur auf einer Seite.** Vergleiche die beiden Oberflaechen.
  Pruefe, ob die Platte auf einer Seite eine andere Haut, Staub oder
  eine Beschichtung hat. Wiederhole die [Klebeprobe](Klebetechniken.md#klebeprobe-anlegen-und-beurteilen)
  mit der vorgesehenen Vorbereitung.
- **Schaum neben der Naht gerissen.** Beobachte, ob die gesamte Bewegung
  an einem kurzen Einschnitt endet. Verlege die Oeffnung an eine andere
  Kante oder vergroessere am Papiermuster den Bereich, der sich bewegen darf.
- **Die Naht steht schon ohne Bewegung offen.** Lege die Segmente einzeln
  an die Vorlage. Stimmen die Radien nicht ueberein, korrigiere die
  [Form und die Schnittwinkel](Foam-Bau.md) vor dem naechsten Klebeversuch.

## Der Lack platzt ab oder wird an einer Kante blank

[![Abgehobene Beschichtung links, Abrieb an einer Kontaktstelle rechts.](Skizzen/Lack.svg)](Skizzen/Lack.svg)

Ziehe einen weichen Papierstreifen zwischen den montierten Teilen durch.
Klemmt er beim Beugen, suche am Nachbarteil nach der passenden Abriebspur.
Pruefe die Ueberlappung zuerst mit einem unlackierten Muster. Eine weitere
Lackschicht nimmt an dieser Stelle noch mehr Platz weg.

Laesst sich die Farbe auch am unbewegten Reststueck loesen, beschichte
drei Reste derselben Platte. Lass den ersten nach der Grundierung, den
zweiten nach der Farbe und den dritten nach dem Klarlack stehen. Vergleiche
die Muster nach der jeweils vorgesehenen Aushaertung in derselben Biegung.
So kannst du den [Lackaufbau](Lackierung-Finishing.md) ab der ersten
fehlerhaften Schicht erneut pruefen.

## Helm und Schalen passen einzeln

Beginne mit der [Anprobe nach Koerperregion](Anfaengerfehler.md).
Wenn zwei Schalen gegeneinander schlagen, markiere die erste Beruehrung
auf beiden Kanten. Wiederhole die Bewegung mit nur einer Schale am Gurt.
Wandert schon diese, pruefe die [Aufhaengung](Unteranzug-Befestigung.md),
bevor du Material von der anderen abschneidest.

## Das Visier beschlaegt oder spiegelt

Bleib stehen und nimm den Helm ab. Pruefe die Sicht im Sitzen und mit
Begleitung erneut. Schalte Effektlicht und Anzeige aus. Verschwindet die
Stoerung sofort, decke am abgesetzten Helm nacheinander die Lichtquellen
ab. Ein Lichtreflex braucht eine andere Korrektur als Feuchtigkeit.

Vergleiche bei Beschlag die [Luftwege](Elektronik-Luefter.md) am leeren
Helm und mit eingesetzten Polstern. Pruefe auch die Austritte hinten
mit dem Kragen in Position. Verwende nur fuer die konkrete Scheibe und
Beschichtung freigegebene Pflegemittel. Bei eingeschraenkter direkter Sicht
bleibt der Helm ab.

## Die Elektronik funktioniert nur ausserhalb der Ruestung

Teste das betroffene Modul ungetragen an der Werkbank. Schalte den Aufbau
vor Aenderungen aus. Vergleiche mit dem letzten funktionierenden Aufbau,
einschliesslich Kabeln und Steckern. Bei Beschaedigung oder ungewoehnlicher
Erwaermung den Versuch abbrechen und die [Sicherheitshinweise](Sicherheit.md)
beachten.

| Symptom | So grenzt du es ein |
| --- | --- |
| Display bleibt schwarz | Vergleiche Modulrevision, Schnittstellenmodus und Anschlussplan mit der Herstellerdemo. Der [HUD-Code](Elektronik-HUD.md) erwartet eine bestimmte Schnittstelle. |
| Rechner startet beim Einschalten der Effekte neu | Pruefe im [Strombudget](Elektronik-Strombudget.md), welche Verbraucher sich eine Versorgung teilen und wann sie gleichzeitig anlaufen. |
| LEDs flackern | Vergleiche einen konstanten Effekt am einzelnen Modul mit dem Gesamtsystem. Notiere, ob die Stoerung mit Helligkeit, Kabelweg oder Bewegung zusammenhaengt. |
| Luefter klappert | Pruefe am stromlosen Modul, ob Gitter, Polster oder Leitung ans Laufrad reichen. Vergleiche die Befestigung am Tisch und an der Schale. |
| Stimme brummt oder pfeift | Vergleiche das [Audiomodul](Elektronik-Audio.md) einzeln und zusammen mit dem Luefter. Pruefe Mikrofonlage und Abstand zum Lautsprecher, bevor du den Einbau aenderst. |

Halte fest, womit sich der Fehler wiederholen liess. Teste nach der
Korrektur denselben Ablauf und anschliessend das [Ablegen des Kostuems](Checklisten.md).
