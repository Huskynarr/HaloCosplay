'use strict';
// Short routes through the library. Each entry answers a different workshop question.
module.exports = [
  {
    slug: 'helm-bauen', title: 'Halo-Helm vom Pappmodell bis zum Visier',
    description: 'Prüfe Einstieg, Augenlinie und Sicht, bevor du den ganzen Helm druckst. Entscheide danach, wo Polster, Luftkanäle und Anzeige Platz haben.',
    intro: 'Zeichne den kleinsten Durchlass auf Karton und schneide ihn aus. Wenn du mit Brille nur schräg durchkommst, brauchst du auch für diese Bewegung Platz im Helm. Die Außenbreite einer STL sagt darüber wenig aus.',
    steps: [
      ['mark-vi-mark-vii', 'Welche Wangen und welche Visierkante gehören zu meiner Vorlage?'],
      ['helm', 'Wie groß müssen Öffnung und Sichtfeld sein?'],
      ['stl-dateien', 'Was enthält ein Modellpaket mit Helm?'],
      ['3d-druck', 'Welchen Querschnitt drucke ich vor der ganzen Schale?'],
      ['helminnenraum', 'Wie verändere ich mit Polstern die Augenhöhe?'],
      ['helmluefter', 'Warum beschlägt das Visier trotz laufendem Lüfter?'],
      ['helmtechnik-einbau', 'Wo bleibt Platz für Brille, Stecker und Halter?'],
      ['pflege', 'Wann muss ich den Visiereinsatz wechseln?'],
    ],
  },
  {
    slug: 'ruestung-anpassen', title: 'MJOLNIR-Rüstung anpassen und befestigen',
    description: 'Passe Unterarm, Brustpanzer, Schultern und Beine mit Papier und Probegurten an. Behebe Kollisionen vor dem Verkleben und Lackieren.',
    intro: 'Wähle die Bewegung, die dir im Kostüm am schwersten fällt. Probiere sie mit einer einzelnen Schale und dann mit dem Nachbarteil. Hebt sich erst jetzt die Brust beim Greifen, markiere die Berührungsstelle an der Schulter.',
    steps: [
      ['unterarmschale', 'Wie finde ich den freien Bereich zwischen Handschuh und Armbeuge?'],
      ['masse-nehmen', 'Wo brauche ich Breite und Tiefe zusätzlich zum Umfang?'],
      ['torso', 'Wie prüfe ich Brust und Rücken im Sitzen?'],
      ['befestigung', 'Wie bewegt sich die Schulter unabhängig vom Oberarm?'],
      ['schuhabdeckung', 'Wie halte ich Sohle und Ballenfalte frei?'],
      ['anziehen', 'Welchen Verschluss erreiche ich mit der freien Hand?'],
      ['montage', 'Wie prüfe ich die Teile zusammen am Rohbau?'],
      ['passform', 'Was ändere ich bei Druckstellen und verrutschten Schalen?'],
    ],
  },
  {
    slug: 'material-werkzeug', title: 'Material und Werkzeug für Halo-Cosplay auswählen',
    description: 'Vergleiche EVA-Foam, Druckteile und Hybridbau. Plane Materialproben, Einkaufsmengen und die passende Oberfläche für deine Schalen.',
    intro: 'Lege zwei Reste des späteren Materials bereit. Einer bleibt zum Vergleichen unbehandelt. Am zweiten baust du die geplante Naht samt Grundierung und Farbe auf. Biege beide so weit wie beim Anziehen.',
    steps: [
      ['foam-oder-3d-druck', 'Wann kombiniere ich eine flexible Basis mit starren Details?'],
      ['material', 'Welches Werkzeug brauche ich für das erste Muster?'],
      ['eva-foam', 'Wie schneide ich zwei passende Nahtkanten?'],
      ['kleben', 'Woran erkenne ich, welche Schicht sich löst?'],
      ['lackierung', 'Wie prüfe ich den Farbton mit dem späteren Klarlack?'],
      ['kosten', 'Wie viele Platten oder Filamentrollen muss ich nachkaufen?'],
      ['bauzeit', 'Wann kann ich trotz Wartezeiten weiterbauen?'],
    ],
  },
  {
    slug: 'technik-planen', title: 'Lüfter, Licht und Elektronik für Halo-Cosplay',
    description: 'Teste eine Funktion nach der anderen. Plane Leistungsbedarf, Trennstellen und Bedienung am Kostüm, bevor du die Module endgültig einbaust.',
    intro: 'Beginne mit einem konkreten Problem. Bei Beschlag teste zuerst einen freien Luftweg am Visier. Bei schlecht sichtbarer Beleuchtung vergleiche zwei Helligkeitsstufen auf Fotos aus derselben Entfernung.',
    steps: [
      ['elektronik', 'Welche Funktion hilft bei meinem Auftritt?'],
      ['einbauplan', 'Wo kollidiert das Modul mit Schalen oder Polstern?'],
      ['verkabelung', 'Welche Verbindung löse ich beim Ausziehen zuerst?'],
      ['akkulaufzeit', 'Wie lange reicht die Energie bei Fotopausen?'],
      ['hud', 'Was kann die vorhandene Software anzeigen?'],
      ['helmtechnik', 'Was funktioniert noch, wenn die Showelektronik ausfällt?'],
      ['nachweise', 'Welche Tests fehlen für einen realen Aufbau?'],
    ],
  },
];
