/* Chapters shared across build paths. A file keeps its reading progress
 * when a reader changes paths. */
function chapter(title, name, sub) {
  return {title, file: name.includes('/') ? name : 'Documentation/Guides/' + name + '.md', sub};
}
const beginner = chapter('Erstes Teil ohne Vorkenntnisse', 'Einsteiger', 'Papier, Schere, EVA und Klett');
const start = chapter('Erste Passprobe aus Papier', 'Start-Hier', 'Unterarm und Handschuh');
const reference = chapter('Master Chief oder Mark VII?', 'Authentizitaet-Referenz', 'Halo Infinite, Vorlagen und Farbvergleich');
const measuring = chapter('Körpermaße und Messblatt', 'Mjolnir-Massanpassung');
const fit = chapter('Torso und Gelenke anpassen', 'BuildGuides/Armor/Step1.md');
const assembly = chapter('Schalen montieren und anprobieren', 'BuildGuides/Armor/Step2.md');
const helmet = chapter('Helmöffnung und Visier', 'BuildGuides/Helmet/Step1.md');
const lining = chapter('Helmpolster und Einbauten', 'BuildGuides/Helmet/Step2.md');
const fastening = chapter('Unteranzug und Gurte', 'Unteranzug-Befestigung');
const paint = chapter('Lackieren und Gebrauchsspuren', 'Lackierung-Finishing', 'Finish, Weathering');
const safety = chapter('Werkstatt, Sicht und Hitze', 'Sicherheit');
const checklist = chapter('Anprobe und Packliste', 'Checklisten');
const electronics = chapter('Platz für Licht, Luft und Ton', 'Mjolnir-Elektronik');
const integration = chapter('Einbauorte und Luftwege', 'Mjolnir-Einbauplan');
const setup = chapter('Eigenes Profil anlegen', 'Mjolnir-Konfiguration');
const parts = chapter('Anleitungen nach Bauteil', 'BuildGuide');

const CONTENT = {
  journeys: {
    V4: {
      label: 'V4 · Projektprofil',
      tag: 'Plane deine MJOLNIR-Rüstung mit Körpermaßen, Material und Ausstattung. Das Baupaket liefert einfache Hüllen für Passproben. Detailmodelle und Tests am realen Aufbau stehen noch aus.',
      steps: [
        setup, reference, measuring, chapter('Baupaket erzeugen', 'Mjolnir-Baupaket'),
        chapter('Prototypen planen', 'BuildGuides/Armor/Mjolnir-Prototypen.md'),
        safety, fit, chapter('Einstieg und Verschlüsse', 'Mjolnir-Einstieg'),
        chapter('Selbst an- und ausziehen', 'Mjolnir-Selbstanziehen'),
        chapter('Details der Spielvorlage', 'Mjolnir-Detailgestaltung'),
        chapter('Teile für die Fertigung vorbereiten', 'Mjolnir-Fertigung'),
        assembly, chapter('Was wurde bisher geprüft?', 'Progress/Mjolnir-Readiness.md'),
        chapter('Ausstellung und Messe', 'Mjolnir-Messebetrieb'), checklist,
      ],
    },
    V1: {
      label: 'V1 · EVA-Foam',
      tag: 'Teste den Schnitt am Unterarm. Übertrage ihn auf Schaumstoff und prüfe Naht und Verschluss beim Beugen, bevor du die Oberfläche versiegelst.',
      steps: [
        start, reference, measuring, safety, chapter('EVA-Foam schneiden und formen', 'Foam-Bau'),
        chapter('Kleber und Nahtprobe', 'Klebetechniken'), fastening, fit, helmet,
        chapter('Wenn die Rüstung drückt', 'Anfaengerfehler'), paint, checklist,
      ],
    },
    V2: {
      label: 'V2 · 3D-Druck und Hybrid',
      tag: 'Prüfe die Innenmaße deiner Datei am Körper. Drucke zuerst den engsten Abschnitt und plane die Teilung von Helm und Rüstung.',
      steps: [
        reference, measuring, chapter('STL-Dateien auswählen', 'Resources/STL-Quellen.md'),
        fit, safety, chapter('3D-Druck und Skalierung', '3D-Druck'), helmet, fastening,
        assembly, lining, paint, checklist,
      ],
    },
    V3: {
      label: 'V3 · Optionale Technik',
      tag: 'Du hast schon eine passende Schale? Probiere aus, wo Schalter, Lüfter und Kabel Platz finden und wie du den Helm mit den Einbauten absetzen kannst.',
      steps: [
        electronics, safety, chapter('Funktionen und Abhängigkeiten', 'V3-Systemarchitektur'),
        integration, chapter('Leistung und Akkulaufzeit', 'Elektronik-Strombudget'),
        chapter('Verkabelung und Steckverbindungen', 'Elektronik-Verdrahtung'),
        chapter('Lüfter im Helm', 'Elektronik-Luefter'), lining,
        chapter('Sicht und optionale Anzeigen', 'Mjolnir-Helmintegration'), checklist,
      ],
    },
  },

  // Full library, grouped (variant-agnostic). Every entry points at a real file.
  categories: [
    {
      name: "Figuren, Requisiten und Fahrzeuge",
      items: [
        reference,
        chapter('Der Gebieter', 'Gebieter', 'Sangheili, Arbiter, Inquisidor, Halo 2 Anniversary'),
        chapter('Waffen als Requisiten', 'Waffen-Prop', 'Energieschwert, Needler, MA5, MA40, SMG'),
        chapter('Fahrzeugmodelle', 'Fahrzeuge', 'Warthog und Covenant Type-32 Ghost'),
        chapter('Instagram-Funde nach Motiv', 'Documentation/References/Instagram.md', 'Spartans, Sangheili, Schuhmagnete, Fidlock, Fahrzeuge und Fremdreferenzen'),
      ],
    },
    {
      name: "Bauteile und Vorlagen",
      items: [
        { title: "Rüstungsteile", file: "ruestungsteile", sub: "Bauteile, Material und Anleitungen" },
        chapter('Inspirationen', 'Documentation/References/Inspirationen.md', 'Blender, Masterj2001, Visier, Mark V, Stiefel, TPU, Handschuh, Iron Man, Iron Doom, SolidCraft, PartBuddy und Elektronik'),
        { title: "Offizielle Cosplay-Guides", file: "cosplay-guides", sub: "Mark VII aus Halo Infinite, Ansichten und Details" },
      ],
    },
    {
      name: "Planung",
      items: [
        beginner, start, parts, setup, measuring,
        chapter('Fragen vor dem ersten Bau', 'Support/FAQ.md'),
        chapter('Systementwurf', 'Mjolnir-Systementwurf'),
        chapter('Prototypen planen', 'BuildGuides/Armor/Mjolnir-Prototypen.md'),
        chapter('Nachweise und offene Tests', 'Progress/Mjolnir-Readiness.md'),
        { title: "Digitales Baupaket", file: "Documentation/Guides/Mjolnir-Baupaket.md", sub: "CAD, Modelle, Budget und Bauprotokolle gemeinsam erzeugen" },
        { title: "Profilkonfigurator", file: "profile-configurator", sub: "Mehrere Profile, Maße und Bauoptionen" },
        { title: "Budgetplaner", file: "budget-planner", sub: "Ausstattung und Kosten konfigurieren" },
        { title: "Ganze Rüstung anprobieren", file: "Documentation/Guides/Komplett-Walkthrough.md" },
        { title: "Foam oder 3D-Druck?", file: "Documentation/Guides/Varianten.md" },
        { title: "Kosten", file: "Documentation/Guides/Kosten.md" },
        { title: "Zeitplan", file: "Documentation/Guides/Zeitplan.md" },
        { title: "Passform korrigieren", file: "Documentation/Guides/Anfaengerfehler.md" },
        { title: "TODO-Liste", file: "Documentation/TODO.md" },
      ],
    },
    {
      name: "Bau",
      items: [
        helmet, lining, fit, assembly,
        chapter('Einstieg und Verschlüsse', 'Mjolnir-Einstieg'),
        chapter('Teile für die Fertigung vorbereiten', 'Mjolnir-Fertigung'),
        chapter('Parametrische Modelle', 'Design/Parametric/README.md'),
        { title: "Aufklappbare Arm- und Beinschalen", file: "Design/Clamshell/README.md" },
        { title: "Selbstständiges Anlegen", file: "Documentation/Guides/Mjolnir-Selbstanziehen.md" },
        { title: "Originalgetreue Details", file: "Documentation/Guides/Mjolnir-Detailgestaltung.md" },
        { title: "CAD-Komponentenproben", file: "Design/Components/README.md" },
        { title: "EVA-Foam schneiden und formen", file: "Documentation/Guides/Foam-Bau.md" },
        { title: "3D-Druck und Skalierung", file: "Documentation/Guides/3D-Druck.md" },
        { title: "Klebetechniken", file: "Documentation/Guides/Klebetechniken.md" },
        { title: "Lackierung + Finishing", file: "Documentation/Guides/Lackierung-Finishing.md" },
        { title: "Unteranzug + Befestigung", file: "Documentation/Guides/Unteranzug-Befestigung.md" },
        { title: "Exoskelett als Konzept", file: "Documentation/Guides/Exoskelett.md" },
        { title: "Exoskelett-Eigenbau (X01)", file: "Documentation/Guides/Exoskelett-Eigenbau.md" },
      ],
    },
    {
      name: "Elektronik",
      items: [
        electronics, integration,
        chapter('Optik, Kamera und Audio im Helm', 'Mjolnir-Helmintegration'),
        { title: "Highpower-RGB", file: "Documentation/Guides/Mjolnir-Lichtmodule.md" },
        { title: "Wärme und Luft rechnen", file: "Design/Thermal/README.md" },
        { title: "Technik auslegen", file: "Documentation/Guides/Mjolnir-Technik-Auslegung.md" },
        { title: "Elektronikübersicht", file: "Documentation/Guides/ElectronicsGuide.md" },
        { title: "Technik im Zusammenspiel", file: "Documentation/Guides/V3-Systemarchitektur.md" },
        { title: "HUD", file: "Documentation/Guides/Elektronik-HUD.md" },
        { title: "AR-Display", file: "Documentation/Guides/Elektronik-AR-Display.md" },
        { title: "Schubdüsen und Nebel", file: "Documentation/Guides/Elektronik-Schubduesen.md" },
        { title: "Begleit-Roboter", file: "Documentation/Guides/Begleitroboter-Integration.md" },
        { title: "LED-Effekte", file: "Documentation/Guides/LED-Effekte.md" },
        { title: "Strombudget + Batterie", file: "Documentation/Guides/Elektronik-Strombudget.md" },
        { title: "Verdrahtung", file: "Documentation/Guides/Elektronik-Verdrahtung.md" },
        { title: "Lüfter", file: "Documentation/Guides/Elektronik-Luefter.md" },
        { title: "Audio / Voice", file: "Documentation/Guides/Elektronik-Audio.md" },
        { title: "Sprachsteuerung (Pi 5)", file: "Documentation/Guides/Elektronik-Sprachsteuerung.md" },
        { title: "Cortana-Chip (Konzept)", file: "Documentation/Guides/Elektronik-Cortana-Chip.md" },
        { title: "Cortana-Chip Viewer", file: "cortana-viewer", sub: "Web-BLE-Anzeige für den Chip" },
        { title: "Indoor-Navigation (Gamescom/IFA)", file: "Documentation/Guides/Elektronik-Indoor-Navigation.md" },
        { title: "Show- und Praxis-Module", file: "Documentation/Guides/Elektronik-Show-Praxis-Module.md" },
        { title: "Autostart (Pi)", file: "Documentation/Guides/Elektronik-Autostart.md" },
        { title: "Codeübersicht", file: "Code/README.md" },
      ],
    },
    {
      name: "Material + Einkauf",
      items: [
        { title: "Nebeltechnik und OEM-Systeme", file: "Documentation/Guides/Mjolnir-Nebeltechnik.md" },
        { title: "CAD und Schaltpläne", file: "Documentation/Guides/Mjolnir-CAD-Schaltplaene.md" },
        { title: "Interaktiver Produktkatalog", file: "product-catalog" },
        { title: "Einkaufsliste mit Links", file: "Materials/Einkaufsliste-Links.md" },
        chapter('Einkauf für den Prototyp', 'Materials/Mjolnir-Einkauf-Prototyp.md'),
        chapter('Beispiel für eine Stückliste', 'Materials/Mjolnir-BOM.md'),
        { title: "Komponentenliste", file: "Materials/ShoppingList.md" },
        { title: "Material und Werkzeug", file: "Documentation/Guides/Materialien.md" },
        chapter('Schuhabdeckung', 'Materials/Shoes.md', 'Schuhe, Magnete, Klett und freies Abrollen'),
        { title: "STL-Quellen", file: "Resources/STL-Quellen.md" },
      ],
    },
    {
      name: "Sicherheit + Convention",
      items: [
        { title: "Sicherheit", file: "Documentation/Guides/Sicherheit.md" },
        { title: "Anprobe und Packliste", file: "Documentation/Guides/Checklisten.md" },
        chapter('Ausstellung und Messe', 'Mjolnir-Messebetrieb'),
        chapter('Messeanzeige', 'Code/Exhibition/README.md'),
        { title: "Convention-Regeln", file: "Documentation/Guides/Convention-Regeln.md" },
        { title: "Convention-Alltag", file: "Documentation/Guides/Convention-Alltag.md" },
        { title: "Transport", file: "Documentation/Guides/Transport.md" },
        { title: "Fotoshooting", file: "Documentation/Guides/Fotoshooting.md" },
        { title: "Pflege + Wartung", file: "Documentation/Guides/Pflege-Wartung.md" },
        { title: "Fehlerbehebung", file: "Documentation/Guides/Fehlerbehebung.md" },
      ],
    },
    {
      name: "Referenz",
      items: [
        { title: "Glossar", file: "Documentation/Guides/Glossar.md" },
        { title: "Muster spiegeln und dokumentieren", file: "Documentation/Guides/Best-Practices.md" },
        { title: "Weitere Werkstatttechniken", file: "Documentation/Guides/Praxis-Tipps-Fortgeschritten.md" },
        { title: "LED-Visor-Forschung", file: "Documentation/Guides/LED-Visor-Forschung.md" },
        { title: "Ideen + Erweiterungen", file: "Design/Designs/IdeasReferences.md" },
      ],
    },
  ],
};

// Files whose tables get a persistent "acquired" checkbox column.
const SHOPPING_FILES = new Set([
  "Materials/Einkaufsliste-Links.md",
  "Materials/ShoppingList.md",
]);

// Published reading pages. Each topic has one address across all four paths.
const articleGroups = {
  'Figuren, Requisiten und Fahrzeuge': [
    ['mark-vi-mark-vii', 'Authentizitaet-Referenz', 'Mark VI oder Mark VII als Cosplay-Vorlage?', 'Vergleiche Master Chief und deinen eigenen Spartan aus Halo Infinite. Teste Schulterform und Markierungen und finde die passenden Seiten im Mark-VII-Guide.', '2026-12-28'],
    ['gebieter', 'Gebieter', 'Der Gebieter als Cosplay aus Halo 2 Anniversary', 'Zeichne das Kopfprofil des Sangheili auf Karton. Prüfe mit vier Papierkiefern, wie viel du siehst und wo der Helm beim Drehen die Schulter berührt.', '2026-12-28'],
    ['requisiten', 'Waffen-Prop', 'Energieschwert, Needler und weitere Halo-Requisiten', 'Teste den Griff mit Handschuh und Armschale. Plane weiche Attrappen aus EVA-Foam für Fotos und kläre vor dem Bau die Regeln deiner Veranstaltung.', '2026-12-28'],
    ['fahrzeuge', 'Fahrzeuge', 'Ghost und Warthog als Halo-Modelle bauen', 'Übertrage die Proportionen des Covenant Type-32 Ghost und des Warthog auf Karton. Baue Standmodelle und finde den Kamerawinkel für deine Fotoszene.', '2026-12-28'],
    ['instagram', 'Documentation/References/Instagram.md', 'Halo-Cosplay auf Instagram nach Bauteil und Motiv', 'Finde Vorbilder für den Gebieter, Spartan-Rüstungen, Schuhabdeckungen, Requisiten und Fahrzeuge. Mit Links zu den Beiträgen und passenden Werkstattproben.', '2026-12-26'],
  ],
  'Einstieg und Planung': [
    ['erster-bau', 'Einsteiger', 'Halo-Cosplay für Anfänger mit Papier und EVA-Foam', 'Baue deine erste Unterarmplatte mit Schere und Klett. Mit Messbeispiel, A4-Schnittmuster und optionaler Gurtprobe für den 3D-Druck mit PETG.', '2026-12-28'],
    ['unterarmschale', 'Start-Hier', 'Erste Unterarmschale aus Papier bauen', 'Mit der A4-Druckvorlage prüfst du am Unterarm, wie lang deine Schiene sein darf und ob du für den Handschuh eine seitliche Öffnung brauchst.', '2026-12-28'],
    ['master-chief-ruestung', 'Komplett-Walkthrough', 'Master-Chief-Rüstung Schritt für Schritt bauen', 'Stimme Helm, Brust, Schultern und Beine aufeinander ab. Die Anprobe zeigt vor dem Lackieren, wo beim Sitzen oder Greifen Platz fehlt.'],
    ['inspirationen', 'Documentation/References/Inspirationen.md', 'Inspirationen für dein Halo-Cosplay', 'Modelliere Master Chiefs Visier mit dem Blender-Tutorial oder teste die Öffnung auf Papier. Weitere Ideen für Stiefel, Handschuhe und Rückenplatten.', '2026-12-28'],
    ['foam-oder-3d-druck', 'Varianten', 'EVA-Foam oder 3D-Druck für die Rüstung?', 'Vergleiche Foam, Druck und Hybridbau für Helm, Schulter, Unterarm und Knie. So findest du den passenden Einstieg in die Bauwege V1 bis V4.'],
    ['kosten', 'Kosten', 'Was kostet eine Halo-Rüstung?', 'Berechne an Beispielen für Schaumstoff und Filament, was du verbrauchst und was du tatsächlich kaufen musst. Berücksichtige Werkzeug und Fehlversuche.'],
    ['bauzeit', 'Zeitplan', 'Wie lange dauert der Bau einer Cosplay-Rüstung?', 'Plane am Beispiel zweier Unterarmschalen, wie sich Handarbeit, Druckzeit, Liefertermine und Wartezeiten auf deinen Kalender auswirken.'],
    ['material', 'Materialien', 'Material und Werkzeug für die erste Rüstung', 'Welche Reste, Werkzeuge und Verschlüsse brauchst du für eine Probe aus EVA-Foam oder Filament? Prüfe den Bedarf vor dem Einkauf.'],
    ['fragen', 'Support/FAQ.md', 'Häufige Fragen zum Halo-Cosplay', 'Antworten zu Materialwahl, Druckdateien, Kosten und optionaler Technik. Finde die passende Anleitung für den nächsten Schritt an deiner Rüstung.'],
  ],
  'Körpermaße und V4-Profil': [
    ['masse-nehmen', 'Mjolnir-Massanpassung', 'Körpermaße für die Rüstung nehmen', 'Miss Kopf, Torso, Arme, Beine und Schuhe für dein Cosplay. Das Messblatt und ein Rechenbeispiel helfen bei Polsterung und Innenmaßen.'],
    ['projektprofil', 'Mjolnir-Konfiguration', 'Das V4-Profil für deine MJOLNIR-Rüstung', 'Richte ein eigenes Profil mit Körpermaßen, Material und Ausstattung ein. Sichere die Daten lokal und verwende sie für das digitale Baupaket.'],
    ['baupaket', 'Mjolnir-Baupaket', 'MJOLNIR-Baupaket aus dem Profil erzeugen', 'Erzeuge mit Python Modelle für Passproben, Teilelisten und Prüfblätter. Erfahre, welche CAD-Daten vorliegen und welche Details du noch konstruieren musst.'],
    ['prototypen', 'BuildGuides/Armor/Mjolnir-Prototypen.md', 'Passproben für Torso, Arm und Bein planen', 'Vergleiche Pappmodell, einzelne Teststücke und den montierten Rohbau. Halte die Ergebnisse je Bauteil fest, bevor du die zweite Seite baust.'],
    ['fertigung', 'Mjolnir-Fertigung', 'MJOLNIR-Teile für die Fertigung vorbereiten', 'Ordne Druckteile, Werkstoffe und Verbindungen einer Modellversion zu und prüfe vor dem Zuschnitt, welche Maße und Probestücke noch fehlen.'],
    ['nachweise', 'Progress/Mjolnir-Readiness.md', 'Welche Praxistests stehen im Beispielprojekt aus?', 'Prüfstand des V4-Beispiels für Passform, Sicht, Ausstieg, Technik und Messebetrieb. Hier siehst du, welche Nachweise noch offen sind.'],
  ],
  'EVA-Foam und 3D-Druck': [
    ['eva-foam', 'Foam-Bau', 'EVA-Foam schneiden und zur Rüstung formen', 'Baue eine Unterarmschale mit Papierschablone und EVA-Foam. Prüfe Schnittwinkel, Klebenaht und Passform, bevor du Brust und Rücken zuschneidest.'],
    ['kleben', 'Klebetechniken', 'EVA-Foam und Druckteile kleben', 'Wähle Kleber für deine Materialpaarung und teste die Naht an Reststücken. Erkenne, ob Klebefläche, Schaum oder Verbindung nachgeben.'],
    ['3d-druck', '3D-Druck', 'Cosplay-Rüstung für den 3D-Druck skalieren', 'Prüfe die Innenmaße deiner STL, teile große Helmschalen und vergleiche Drucklagen. Mit einem Beispiel für den Bauraum des Bambu Lab H2C.'],
    ['stl-dateien', 'Resources/STL-Quellen.md', 'STL-Dateien für Master Chief und Mark VII auswählen', 'Vergleiche den Lieferumfang von Helm und Rüstung, prüfe die Nutzungsbedingungen und kontrolliere Maßstab und Bauteile beim Import.'],
  ],
  'Helm, Rüstung und Befestigung': [
    ['helm', 'BuildGuides/Helmet/Step1.md', 'Halo-Helm bauen und das Visier anpassen', 'Teste Kopfdurchlass, Augenhöhe und Sicht mit einfachen Schablonen. Plane Teilung, Visierauflage und Polster für deine Helmschale.', '2026-12-28'],
    ['helminnenraum', 'BuildGuides/Helmet/Step2.md', 'Helm auspolstern und Einbauten prüfen', 'Stimme Polster, Visier und Lackierung aufeinander ab. Prüfe bei optionaler Beleuchtung, Lüftung und Anzeige auch die Sicht und das Absetzen.'],
    ['torso', 'BuildGuides/Armor/Step1.md', 'Torso und Gliedmaßen für die Rüstung anpassen', 'Markiere Gelenke und Gurtpositionen auf dem Unteranzug. Teste mit Karton und kurzen Druckproben, wo deine Schalen Bewegungsraum brauchen.'],
    ['montage', 'BuildGuides/Armor/Step2.md', 'Gedruckte Rüstungsteile montieren', 'Setze die Rohteile zusammen und prüfe vor dem Finish, wie Schulter, Brust, Knie und Schienbein beim Anziehen und Bewegen zusammenspielen.'],
    ['befestigung', 'Unteranzug-Befestigung', 'Rüstung am Unteranzug und an Gurten befestigen', 'Finde die Gurtführung für Brust und Beine, hänge Schulter und Oberarm getrennt auf und teste die Verschlüsse mit Handschuhen.'],
    ['schuhabdeckung', 'Materials/Shoes.md', 'Schuhabdeckungen für die Halo-Rüstung bauen', 'Passe Zehenkappe und Ferse an deinen Schuh an. Teste mit einer Papierprobe die Ballenfalte und vergleiche Klett und Magnet an der Zierlasche.', '2026-12-28'],
    ['einstieg', 'Mjolnir-Einstieg', 'Einstieg und Verschlüsse der Rüstung planen', 'Plane die Öffnung von Torso, Armen und Beinen. Prüfe am Muster, ob Hände, Kopf und Schuhe beim Anziehen genug Platz haben.'],
    ['anziehen', 'Mjolnir-Selbstanziehen', 'Die Rüstung selbst anziehen und ablegen', 'Teste Verschlüsse mit der freien Hand, lege die Reihenfolge der Schalen fest und probiere das Abnehmen der letzten Armschiene.'],
    ['details', 'Mjolnir-Detailgestaltung', 'Panellinien und Details der Halo-Rüstung übertragen', 'Vergleiche deine Vorlage mit Helm, Brustpanzer und Gliedmaßen. Plane Fugen, weiche Übergänge und sichtbare Markierungen vor dem Lackieren.'],
  ],
  'Passform und Oberfläche': [
    ['passform', 'Anfaengerfehler', 'Was tun, wenn die Rüstung drückt oder rutscht?', 'Grenze Passprobleme an Schulter, Unterarm, Helm und Knie ein. Vergleiche Schale, Aufhängung und Nachbarteile, bevor du eine Kante kürzt.'],
    ['fehlersuche', 'Fehlerbehebung', 'Fehler an Schalen, Lack und Einbauten beheben', 'Prüfe, warum Druckteile klemmen, EVA-Nähte reißen oder Farbe abplatzt. Grenze auch Beschlag, Lichtreflexe und Montagefehler im Helm ein.'],
    ['werkstattproben', 'Praxis-Tipps-Fortgeschritten', 'Acht Werkstattproben für eine tragbare Rüstung', 'Finde die Ursache für Lackrisse, Beschlag und klappernde Schalen. Vergleiche Passform, Beweglichkeit und Oberflächen an einzelnen Rüstungsteilen.'],
    ['schnittmuster', 'Best-Practices', 'Schnittmuster spiegeln und Gurte markieren', 'Übertrage die Schulterhaube auf die zweite Seite. Mit markierten Laschen, Gurtmaßen und Fotos findest du den Sitz nach dem Lackieren wieder.'],
    ['lackierung', 'Lackierung-Finishing', 'Rüstung lackieren und Gebrauchsspuren malen', 'Bereite gedruckte Schalen und flexiblen EVA-Foam für den Lack vor. Vergleiche Farbproben und setze Schatten und Kantenabrieb nach der Spielvorlage.'],
  ],
  'Licht, Ton und Anzeige': [
    ['elektronik', 'Mjolnir-Elektronik', 'Lüfter, Licht und Ton im Cosplay planen', 'Teste die Einbauorte im Rohbau mit Attrappen. Prüfe, ob du Schalter und Stecker erreichst und den Helm ohne Hilfe der Elektronik absetzen kannst.', '2026-12-28'],
    ['hud', 'Elektronik-HUD', 'Ein HUD im Halo-Helm planen und prüfen', 'Was leistet der Anzeigecode für das SSD1309? Vergleiche Lichtdetail und ablesbares HUD und prüfe mit einer Kartonschablone den Platz hinter dem Visier.'],
    ['helmtechnik', 'V3-Systemarchitektur', 'Wie arbeiten HUD, Lüftung und Licht zusammen?', 'Ordne die optionalen V3-Module nach Funktion, Stromversorgung und Bedienung. Prüfe am Beispiel des Helms, welche Geräte voneinander abhängen.'],
    ['einbauplan', 'Mjolnir-Einbauplan', 'Platz für Elektronik in der Rüstung finden', 'Ordne Bauteile den Schalen zu und prüfe mit Attrappen, wo Kabel, Anschlüsse und Luftwege beim Anlegen frei bleiben.'],
    ['akkulaufzeit', 'Elektronik-Strombudget', 'Strombedarf und Akkulaufzeit im Cosplay berechnen', 'Rechne mit Wattstunden und gemessener Leistung. Vergleiche Licht, Lüfter und Rechner getrennt und prüfe die Laufzeit am realen Aufbau.'],
    ['verkabelung', 'Elektronik-Verdrahtung', 'Kabel und Steckverbindungen im Kostüm planen', 'Markiere Trennstellen und Kabellängen am Rohbau. Prüfe, wie sich jedes Modul abnehmen lässt und wo die Leitungen beim Bewegen ziehen.'],
    ['helmluefter', 'Elektronik-Luefter', 'Helmlüfter gegen beschlagene Visiere testen', 'Verfolge die Luft vom Einlass über die Visierkante bis zum Auslass. Vergleiche Beschlag und Geräusch mit eingesetzten Polstern.'],
    ['helmtechnik-einbau', 'Mjolnir-Helmintegration', 'Display, Kamera und Audio im Helm anordnen', 'Plane die Einbauorte im Helm mit Platz für Sicht, Brille und Polster. Prüfe zunächst die Optik und das Absetzen mit Attrappen.'],
  ],
  'Anprobe und Convention': [
    ['sicherheit', 'Sicherheit', 'Sicherheit bei Anprobe und Hitze im Cosplay', 'Bereite Werkstatt und erste Anprobe vor. Prüfe Sicht und Ausstieg mit Begleitung und erkenne, wann du bei Hitze Hilfe holen musst.'],
    ['checkliste', 'Checklisten', 'Checkliste für Anprobe und Convention', 'Gehe Rohbau, Sicht, Verschlüsse und Beweglichkeit durch. Die Packliste hilft bei der Vorbereitung der Fahrt und beim Aufbau in der Umkleide.'],
    ['transport', 'Transport', 'Rüstung und Helm für die Convention verpacken', 'Prüfe die Kistengröße am Rohbau, schütze die Visierfläche und verpacke Schalen, Polster und Gurte in der Reihenfolge für die Umkleide.'],
    ['convention', 'Convention-Alltag', 'Mit Halo-Rüstung zur Convention', 'Spiele Einlass, Fotopausen und Umziehen vorab durch. Plane mit deiner Begleitung, welche Teile du für Getränke und Toilettenpausen ablegen musst.'],
    ['pflege', 'Pflege-Wartung', 'Cosplay-Rüstung reinigen und Schäden reparieren', 'Finde die Ursache für Lackabrieb, lose Bänder und beschädigte Nähte. Prüfe das Visier nach dem Reinigen und wiederhole die Anprobe.'],
    ['messe', 'Mjolnir-Messebetrieb', 'Halo-Rüstung als Exponat und auf der Messe', 'Plane Aufbau, Vorführung, Umziehen und Abbau getrennt. Prüfe Stand und Zugänglichkeit der Rüstung und halte offene Tests fest.'],
    ['veranstaltungsregeln', 'Convention-Regeln', 'Cosplay-Regeln für deine Veranstaltung prüfen', 'Finde die Regeln für deinen Termin, dokumentiere Rückfragen und lege fest, welche Ausrüstung du vor dem Einlass abnehmen kannst.'],
  ],
};
const ARTICLES = Object.entries(articleGroups).flatMap(([group, entries]) =>
  entries.map(([slug, name, title, description, edition]) => ({group, slug, file: chapter(title, name).file, title, description, ...(edition ? {edition} : {})})));

if (typeof module === 'object' && module.exports) module.exports = {ARTICLES, CONTENT};
