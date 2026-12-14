# Detailmodelle: Quellen, Auswahl und Import

Katalogstand 09.09.2026. Produktbeschreibungen erneut geprueft am 14.12.2026.
Der [Referenzkatalog](../Documentation/References/ArmorReferenceLibrary.json)
ordnet Modelle und Bilder den Profilwerten `chief-infinite`, `mark-vii` und
`custom` zu. Die verlinkten Modellangebote wurden anhand der jeweiligen
Anbieterseiten geprueft. Kaufdateien wurden nicht bezogen, geoeffnet oder auf
Vollstaendigkeit und Passform getestet.

## 1. Konkrete Modellkandidaten

| Referenz | Quelle | Belegter Angebotsumfang | Vor dem Einsatz offen |
| --- | --- | --- | --- |
| chief-infinite | [Galactic Armory: Infinite Master Chief Armor](https://galacticarmory.net/products/infinite-master-chief-armor-3d-print-files) | Armor Only oder Armor + Helmet. Getrennte Druckteile, flexible Anschlussvarianten und Lueftungsvarianten laut Anbieter | Exakte Dateiliste, Visierherstellung, Revision, individuelle Passform, Platz im Helm |
| chief-infinite | [Nikko Industries: Halo Infinite Master Chief Armor](https://www.nikkoindustries.com/products/halo-infinite-master-chief-armor) | Nach Koerperteilen getrennte Ruestung | Helm-/Visierumfang und vollstaendige Dateiliste nicht aus der Beschreibung ableitbar |
| mark-vii | [Nikko Industries: Halo MK7 Full Armor](https://www.nikkoindustries.com/products/halo-mk7-full-armor) | Als volle Ruestung angebotene STL-Dateien, nach Koerperteilen getrennt | Konkrete Schulter-/Knievariante, Helm-/Visierumfang, Passform gegen Guide pruefen |
| custom | Projektbezogene Quelle | Erst nach Festlegung der Ruestungsvariante | Alle Bauteile, Rechte und Varianten dokumentieren |

### Was sollte ich vor dem Kauf fragen?

Wenn du einen Chief-Helm mit eigener Belueftung planst, schau dir bei Galactic
Armory die Variante **Armor + Helmet** an. Beim Mark-VII-Angebot von Nikko
bleibt der Helmumfang in der Beschreibung unklar. Frag gezielt nach den
Teilen, die du sonst selbst modellieren oder zukaufen muesstest.

> Ich plane den Helm mit Brille und einem separat eingesetzten Visier.
> Welche Dateien enthaelt die gewaehlte Variante genau? Gibt es die Schale
> auch ungeteilt, einen Visierrahmen und eine Schablone oder Tiefziehform?
> Koennt ihr mir die Innenbreite auf Augenhoehe und eine Ansicht von unten
> mit den Trennfugen zeigen?

Ein Bild mit goldener Scheibe sagt wenig darueber aus, wie du das Visier
aus einem transparenten Material herstellst und befestigst. Kalkuliere
Material und Halter mit ein. Bei der Ruestung helfen Nahaufnahmen von
Handruecken, Schulterkappen und Knien beim Vergleich mit deiner Referenz.

Nikko beschreibt persoenliche Nutzung und schliesst kommerziellen Druck aus.
Galactic Armory verweist fuer kommerzielle Nutzung auf eine gesonderte
Mitgliedschaft. Die konkreten Bedingungen zum bezogenen Modellstand gehoeren
in das lokale Assetregister. Daraus folgt keine pauschale Freigabe fuer Verkauf,
Weitergabe oder einen gesponserten Ausstellungsauftritt.

Uebernimm den Preis der gewaehlten Variante in die [Stueckliste](../web/budget/).
Halte neben dem Betrag das Datum und den genauen Paketnamen fest.

### Wie pruefe ich den ersten Import?

1. **Innenraum isolieren.** Blende lose Anbauteile und weitere Helmvarianten
   aus. Setze Visier und Halter an ihre spaetere Position. Lege einen
   Querschnitt durch die Brillenbuegel und miss von Innenwand zu Innenwand.
   Wiederhole das am engsten Durchlass. Beruecksichtige im
   [Helmrechner](../web/werkstatt/#helm) die noch fehlenden Polster.
2. **Druckbett pruefen.** Richte das groesste Segment nach dem Skalieren im
   Slicer aus. Kontrolliere in der ersten Schicht, ob Haftungsrand und
   Stuetzen innerhalb der nutzbaren Flaeche liegen. Schau bei geteilten
   Schalen nach, ob eine Klebenaht durch die Visieraufnahme laeuft.
3. **Die teure Stelle zuerst testen.** Schneide in der Arbeitskopie einen
   schmalen Abschnitt um die engste Stelle heraus. Drucke beide Seiten
   einer geplanten Fuge mit und verbinde sie provisorisch. Halte die
   vorgesehene Polsterung hinein und probiere den Einstieg mit Brille.
   Bleibt der Buegel an einer Lasche haengen, markiere diesen Kontakt vor
   einer weiteren [Skalierung](../Documentation/Guides/3D-Druck.md).

## 2. Offizielle Formreferenz getrennt vom Druckmodell

- [Mark-VII-Cosplay-Guide](https://www.halowaypoint.com/news/official-cosplay-guide-mark-vii):
  offizielle Bild- und Materialreferenz. Download-Links unter
  [CosplayGuides](CosplayGuides/README.md); Kapitelzuordnung in
  [Authentizitaet-Referenz](../Documentation/Guides/Authentizitaet-Referenz.md).
- [Kolby Jukes: Master Chief, Halo Infinite](https://kolbyjukes.artstation.com/projects/OyBR0w):
  Bildquelle des Originalmodellautors fuer Chief; kein freies druckbares Modell.
- [Halo Waypoint: Season-5-Varianten](https://www.halowaypoint.com/news/customization-overview-season-5):
  Kampagnen-Chief und Multiplayer-Kit unterscheiden sich unter anderem bei der 117.

Eine Halo-3-Mark-VI-Datei ist kein Infinite-Mark-VI-GEN3-Modell. Ein Mark-VII-Guide
legt keine Chief-Geometrie fest. Reine Sammelsuchen, unbestaetigte Reuploads und
angebliche kostenlose Komplettpakete werden hier nicht als gepruefte
Beschaffung gefuehrt. Der Katalog hat derzeit keinen als vollstaendig und
referenzpassend geprueften kostenlosen Komplettsatz.

## 3. Lokales Assetregister anlegen

Die Befehle werden im Repository-Verzeichnis ausgefuehrt. Fuer ein Projekt mit
anderer Referenz wird der Profilwert entsprechend ersetzt.

```bash
python3 tools/suit_assets.py --init build/Suit-A/assets.json --project Suit-A --reference chief-infinite
python3 tools/suit_assets.py --manifest build/Suit-A/assets.json
```

Ein leeres Register ist absichtlich unvollstaendig. Bei fehlenden Dateien oder
Nachweisen endet die Pruefung mit Exitcode 2. Jede der 23 Teil-IDs muss genau
einmal vorkommen. Pfade werden relativ zum Verzeichnis der Registerdatei
aufgeloest; absolute Pfade und Verweise ausserhalb dieses Verzeichnisses werden
abgewiesen.

| Feld pro Teil | Eintrag |
| --- | --- |
| id / revision | Stabile Bauteil-ID aus dem Katalog und eigener Dateistand |
| kind | `mesh`; fuer `undersuit` und `neck_seal` alternativ `pattern` |
| source_url / license_note | Konkrete HTTP(S)-Quelle und lokale Dokumentation der Nutzungsbedingungen |
| reference_views | Liste konkreter Bild-IDs oder Seiten-/Ansichtsbezeichnungen |
| native_path / native_sha256 | Editierbare CAD-/Musterquelle und SHA-256; z.B. `models/helmet-r1.blend` |
| mesh_path / mesh_sha256 | STL-Pruefexport und SHA-256; bei `pattern` nicht erforderlich |
| unit_scale_mm | Millimeter je STL-Koordinateneinheit; bei Millimeterexport `1`, nicht pauschal raten |
| notes | Paketbestand, Anpassungen, Bezugsdatum und offene Fragen |

Fuer eine aus STLs aufgebaute Arbeitsdatei das importierte Modell im nativen
Format des Editors speichern; der STL-Download allein ist keine editierbare
CAD-Quelldatei im Register. Ein Teil aus mehreren Komponenten erhaelt eine
native Baugruppe und einen gemeinsamen STL-Pruefexport. Weitere Original- und
Druckdateien bleiben mit Dateinamen in `notes` dokumentiert. Der Checker erfasst
nur die beiden eingetragenen Dateien.

Der Bericht nennt berechnete Pruefsummen, falls diese noch fehlen; sie koennen
nach Abgleich in das Register uebernommen werden. Fuer die Ablage des Berichts:

```bash
python3 tools/suit_assets.py --manifest build/Suit-A/assets.json --report build/Suit-A/asset-report.json
```

Der Checker prueft Existenz/Hash der Quelldatei und bei STL die Struktur,
endliche Koordinaten, Flaechen, Abmessungen und exakte Kantenpaarung. Er
interpretiert die native Datei nicht und prueft weder Selbstschnitte noch
Wanddicken, Originaltreue oder Festigkeit. `fabrication_approved` und
`authenticity_verified` bleiben daher immer `false`. Aktuelle Grenzen: maximal
100 MiB je Datei und 300.000 Dreiecke pro Pruefexport; hochaufgeloeste Originale
koennen ausserhalb dieses Pruefexports lokal aufbewahrt werden.

Download-Archive und unveraenderte Originaldateien bleiben lokal unter
`build/Suit-A/`. Der Ordner ist von Git ausgeschlossen. Auch lizenzierte Kaufdateien
gehoeren ohne ausdrueckliche Weitergaberechte nicht in ein oeffentliches Repo.
Der private lokale Bestand benoetigt eine eigene Sicherung, da `build/` kein
Archivierungsdienst ist. Oeffentlich bleiben Quellenkatalog, Werkzeuge und
leere Vorlagen.

## 4. Ein konkreter Importablauf

1. Paketname, Anbieter-URL, Bezugsdatum, Version und Nutzungsbedingungen erfassen.
   Downloadarchiv unveraendert aufbewahren. Eine separate Arbeitskopie anlegen.
2. Dateien den 23 Bauteil-IDs zuordnen. Fehlende Haende, Hals, Unteranzug und Visier
   ausdruecklich offen lassen; die Bezeichnung "Full Armor" ersetzt die Inventur
   nicht. Mehrere Dateien fuer ein Teil bleiben im nativen Baugruppendokument und in
   `notes` als Satz nachvollziehbar; die Teil-ID wird nicht dupliziert.
3. Einheit und Original-Abmessungen im Modellprogramm pruefen. STL enthaelt
   normalerweise keine eindeutige Laengeneinheit; keine 20%- oder 100%-Annahme
   aus dem Dateinamen ableiten.
4. Front, Ruecken und Gelenkanschluesse gemeinsam laden. Urspruengliche
   Skalierungsunterschiede messen; keine pauschale 97,78%-Korrektur anwenden.
5. Jedes Segment an die benoetigte Innengeometrie anpassen. Laenge, Breite und
   Tiefe getrennt pruefen. Gravierungen und Wanddicken nach der Anpassung
   kontrollieren. Keine globale Standardskalierung nach Koerpergroesse.
6. Offene Kanten, invertierte Flaechen, Selbstdurchdringungen, duenne Waende und
   nicht passende Anschlussstellen pruefen. Automatische Reparaturen mit der
   Originalkopie vergleichen und erst dann uebernehmen.
7. Druckraum des tatsaechlichen Druckers, Duese und gewaehltes Material eintragen.
   Druckschnitte an unauffaellige oder vorgesehene Fugen legen; Servicefugen von
   spaeter zu verklebenden Drucknaehten unterscheiden.
8. Kurze Passringe und Verbindungsmuster drucken. Erst nach deren Auswertung den
   Helm/Torso/Schulter-Musterbau beginnen. Proben im Material und in der
   Orientierung des spaeteren Bauteils herstellen.
9. Jede Aenderung mit neuem Dateistand und Pruefsumme erfassen. Hersteller-
   Varianten, eigene Reparaturen und persoenliche Anpassungen getrennt benennen.

Es gibt hier keinen vorgeschriebenen Drucker, kein universelles Infill-Limit
und keine von einem Softwaretest belegte Materialfestigkeit. Kosmetische Schalen
und tragende Beschlaege erfordern unterschiedliche Konstruktion und Erprobung.
Fuer den gestalterischen Ablauf gilt
[Mjolnir-Detailgestaltung](../Documentation/Guides/Mjolnir-Detailgestaltung.md).
