# Halo-Cosplay selber bauen

[Zum ersten Mal Cosplay bauen](Documentation/Guides/Einsteiger.md) mit
einer offenen Unterarmplatte aus Papier und zwei Klettbaendern.
Fuer alle 20 Bausaetze gibt es bebilderte Bauplaene als PDF.

| Projekt | Erste Probe |
| --- | --- |
| Master Chief oder eigener Spartan | [Mark VI GEN3 und Mark VII vergleichen](Documentation/Guides/Authentizitaet-Referenz.md) |
| Gebieter aus Halo 2 Anniversary | [Kopfprofil, Kiefer und Schulter anpassen](Documentation/Guides/Gebieter.md) |
| Energieschwert, Needler und weitere Requisiten | [Griff mit Handschuh testen](Documentation/Guides/Waffen-Prop.md) |
| Covenant Type-32 Ghost und Warthog | [Standmodell aus Karton bauen](Documentation/Guides/Fahrzeuge.md) |

Die [CAD-Werkstatt](Design/Workshop/README.md) enthaelt eigene
[STEP-Baugruppen, STL-Dateien und Schablonen](web/modelle/dateien/)
fuer alle vier Projekte. In der [Modelluebersicht](https://huskynarr.is-a.dev/HaloCosplay/web/modelle/)
kannst du die Teile drehen und die PETG-Schaetzungen vergleichen.

Das [Instagram-Verzeichnis](Documentation/References/Instagram.md) ordnet die
Beitraege nach Motiv. Die [Werkstattproben](Documentation/References/Inspirationen.md)
zeigen, welche Details sich auf die eigene Ruestung uebertragen lassen.

## MJOLNIR fuer Spartans

Mit einer [Unterarmschale aus Papier](Documentation/Guides/Start-Hier.md)
pruefst du die Bewegungsfreiheit und den Einstieg mit Handschuhen.
Fuer die ganze [Master-Chief-Ruestung](Documentation/Guides/Komplett-Walkthrough.md)
stimmst du Helm, Torso, Schultern und Beine vor dem Lackieren aufeinander ab.

| Was willst du bauen? | Passende Anleitung |
| --- | --- |
| Ruestung aus EVA-Foam | [Schnittmuster uebertragen und Naehte formen](Documentation/Guides/Foam-Bau.md) |
| Helm aus dem 3D-Drucker | [Innenmasse, Augenlinie und Visier pruefen](BuildGuides/Helmet/Step1.md) |
| Bewegliche Schulterplatten | [Unteranzug, Gurte und Verschluesse](Documentation/Guides/Unteranzug-Befestigung.md) |
| Gedruckte und flexible Teile kombinieren | [Bauweisen vergleichen](Documentation/Guides/Varianten.md) und [Lackproben anlegen](Documentation/Guides/Lackierung-Finishing.md) |
| Luefter, Licht oder Ton | [Einbauorte und Bedienung ausprobieren](Documentation/Guides/Mjolnir-Elektronik.md) |

## Erste Passprobe am Unterarm

1. Drucke die [Messstreifen](Documentation/Guides/Unterarm-Passprobe.pdf)
   auf A4 quer bei 100 % aus. Miss die Kontrolllinie nach und lege die
   Ringe ueber den spaeteren Aermel.
2. Gib die beiden Umfaenge und den Abstand der Ringmitten in die
   [Werkstatt](https://huskynarr.is-a.dev/HaloCosplay/web/werkstatt/#schnitt)
   ein. Drucke die Papierbahn auf A4 hoch. Probiere sie mit Handschuh an.
3. Halte die erste Kollision und die geaenderte Kante im
   [Bauprotokoll](https://huskynarr.is-a.dev/HaloCosplay/web/werkstatt/#protokoll)
   fest. Sichere den Stand als JSON-Datei.

Die Werkstatt berechnet auch **Oberarm, Schienbein und Oberschenkel**.
Die [Bewegungsprobe](BuildGuides/Armor/Step2.md) zeigt, wo du bei Schuh,
Knie und Schulter auf die Nachbarteile achten musst.

Mit dem [Hybrid-Beispiel im Budgetplaner](https://huskynarr.is-a.dev/HaloCosplay/web/budget/)
kannst du den Einkauf fuer EVA-Schalen und einen PETG-Helm durchrechnen.
Der [Kostenleitfaden](Documentation/Guides/Kosten.md) erklaert, welche
Materialien, Werkzeuge und Preise dabei angenommen werden.

## Was liefert das digitale MJOLNIR-Baupaket fuer V4?

**Stand:** Erzeugbares digitales Baupaket mit Referenzkatalog, parametrischem
Bauraum-CAD, sechs Komponentenproben, Modelldateipruefung, Technikrechnungen und
Elektronikbeispielen. Vollstaendige Halo-Detailmodelle und nachgewiesene tragende
Mechanik fehlen weiterhin. Ein ausgefuelltes Profil erzeugt keine fertige
Druckruestung; reale Pass-, Last- und Funktionstests bleiben erforderlich.

## Produkte und Einkaufslinks

Der [interaktive Produktkatalog](web/products/) verbindet 52 Produkte und
Spezifikationen mit Baugruppen und Anleitungen. Herstellerquellen, gekennzeichnete
Amazon-Affiliate-Suchen und Kompatibilitaetshinweise sind zentral gepflegt.
Eigene Merklisten lassen sich mit Mengen als JSON oder CSV exportieren.
Preise bleiben bis zum konkreten Angebot offen. Die
[Einkaufsliste](Materials/Einkaufsliste-Links.md) ist die erzeugte Markdown-Ausgabe.

## Eigenes Projekt starten

1. [Konfiguration und Mehrprofil-Workflow](Documentation/Guides/Mjolnir-Konfiguration.md)
   lesen oder den [Profil-Konfigurator](web/configurator/) oeffnen.
2. Ein leeres Profil anlegen; unbekannte Masse bleiben `null`.
3. Referenz, Material, Trage-/Ausstellungsbetrieb und optionale Technik auswaehlen.
4. [Messdefinitionen](Documentation/Guides/Mjolnir-Massanpassung.md) verwenden und
   jedes Projekt in ein eigenes Ausgabeverzeichnis rechnen.
5. [Baupaket erzeugen](Documentation/Guides/Mjolnir-Baupaket.md) und die
   [Prototypenfolge](BuildGuides/Armor/Mjolnir-Prototypen.md) am realen Aufbau pruefen.

Ab Repository-Wurzel mit Python 3.11+:

```bash
python3 tools/suit_fit.py --init build/MySuit.local.json --name "My Suit"
# Profil ausfuellen; danach ohne synthetische Ergaenzungen rechnen:
python3 tools/suit_project.py --profile build/MySuit.local.json --out build/MySuit-r1
```

Fuer die reine Demonstration ohne eigene Masse:

```bash
python3 tools/suit_project.py --profile Design/Parametric/Profiles/Demo.json --concept --out build/WorkshopDemo
```

`Template.json` enthaelt 32 leere Messfelder. `Demo.json` ist ausdruecklich
synthetisch. Mit `--concept` duerfen fehlende Masse fuer eine Konzeptansicht
ergaenzt werden; diese Herkunft bleibt sichtbar. Ohne die Option stoppt die
Berechnung bei fehlenden Werten. Private Profile und Berichte unter `build/`
halten; dieser Ordner wird nicht versioniert.

![Technische 2D-Draufsicht des synthetischen Oeffnungsbeispiels](Design/Parametric/Generated/OpeningEnvelope.svg)

## Konfigurierbare Entscheidungen

| Auswahl | Moeglichkeiten | Wirkung und Grenze |
| --- | --- | --- |
| Ruestungsreferenz | Chief / Infinite Mark VI GEN3, Mark VII, eigene Referenz | Eindeutiger Planungsbezug; keine automatische Detailmodellbeschaffung |
| Materialweg | Hybrid, Foam, 3D-Druck | Dokumentiert den Bauweg; Wandstaerke und Befestigungen separat auslegen |
| Einsatz | Getragen, Ausstellung, beides | Legt den Projektumfang fest; reale Abnahme je Einsatz erforderlich |
| Ausstattung | Exoskelett, HUD, Licht, Audio jeweils optional | Keine feste Elektronikpflicht; Aktivierung ersetzt keine Integration |
| Passform | Eigene mm-Werte und einstellbare Zuschlaege | Laenge, Breite, Tiefe und Seiten bleiben unabhaengig |

Das mechanische Basiskonzept verwendet vormontierte Baugruppen: Seitenfluegel
ausfahren, Frontschalen aufklappen, Einstieg und Handverschluesse. Die
Anziehstation haelt ausschliesslich ungetragene Ruestung. Der eigene Traeger
verteilt Ruestungsgewicht auf den Koerper; ein optionales Hueft-Exoskelett
ist ein separat anzupassendes System.

Die am 2026-11-17 gewaehlte Entwicklungsrichtung ist ein
[lasttragender Bodenrahmen](Documentation/Guides/Exoskelett.md#3a-neues-entwicklungsziel-ruestungslast-zum-boden)
mit beweglichen Beinen und tragenden Fussaufnahmen. Dafuer liegen Architektur
und Prueffolge vor; tragende Detailkonstruktion und Gehversuche stehen aus.
Das [Visierkonzept](Documentation/Guides/Elektronik-AR-Display.md#11-neue-referenz-diy-brille-und-spiegel-hud)
ergaenzt einen optischen Versuch mit Display, Abbildungsoptik und Combiner.

## Bau und Technik

- [Digitales Baupaket: Dateien, Modellimport und Baufolge](Documentation/Guides/Mjolnir-Baupaket.md)
- [Sechs Einbaumodelle und elektrische Schaltplaene](Documentation/Guides/Mjolnir-CAD-Schaltplaene.md)
- [Einbauorte: Akkus, Luft, Kamera, Audio und Highpower-RGB](Documentation/Guides/Mjolnir-Einbauplan.md)
- [Aufklappbare Arme/Beine und selbststaendiges Anlegen](Documentation/Guides/Mjolnir-Selbstanziehen.md)
- [Acht bewegliche Clamshell-Bauraumhuellen](Design/Clamshell/README.md)
- [X01-Mechanik als Konzeptgeometrie, nicht bemessen](Design/Exo/README.md)
- [LED-Kuehlkoerper und gemessene Luftwege berechnen](Design/Thermal/README.md)
- [Detailgestaltung, Unteranzug, Visier und Finish](Documentation/Guides/Mjolnir-Detailgestaltung.md)
- [Sechs editierbare CAD-Komponentenproben inklusive Magnethalter](Design/Components/README.md)
- [Strom-, Laufzeit-, Scharnier- und Staenderauslegung](Documentation/Guides/Mjolnir-Technik-Auslegung.md)
- [Systementwurf und Baugruppen](Documentation/Guides/Mjolnir-Systementwurf.md)
- [Einstieg, Verriegelung und Anziehstation](Documentation/Guides/Mjolnir-Einstieg.md)
- [Parametrisches CAD und eigene Ausgabe](Design/Parametric/README.md)
- [Ruestungsreferenz und optische Abnahme](Documentation/Guides/Authentizitaet-Referenz.md)
- [Fertigungsplan und Schnittstellen](Documentation/Guides/Mjolnir-Fertigung.md)
- [Exoskelett und eigener Traeger](Documentation/Guides/Exoskelett.md)
- [Elektronik und optionale Aktorik](Documentation/Guides/Mjolnir-Elektronik.md)
- [Bezahlbare Hardware fuer einen ersten Prototyp](Materials/Mjolnir-Einkauf-Prototyp.md)
- [Budget-Editor mit JSON-Import/-Export](web/budget/) und [Beispiel-BOM](Materials/Mjolnir-BOM.md)
- [Messebetrieb](Documentation/Guides/Mjolnir-Messebetrieb.md) und [Zusatzbudget](Materials/Mjolnir-Messebudget.md)
- [Nachweisstatus](Progress/Mjolnir-Readiness.md) und [reale Abnahmeprotokolle](Tests/TestReports/Mjolnir-Abnahme.md)
- [Offline-Messeanzeige](Code/Exhibition/README.md)
- [Sender im Anzug und optionale Roboter-/Drohnenbegleitung](Documentation/Guides/Begleitroboter-Integration.md)
- [Hardwareliste fuer das Begleitsystem](Materials/Mjolnir-Begleitsystem.md)

Die mitgelieferte BOM ist ein editierbares Beispiel, kein automatisch passendes
Angebot fuer jedes Profil. Mengen, Ausstattung, Preise und Zielmassen nach dem
eigenen Entwurf anpassen. Testberichte gehoeren jeweils zum geprueften Projekt
und zur dokumentierten Revision. Softwarepruefungen sind keine Hardwarefreigabe.

## Web-Version und lokale Nutzung

[Web-Version](https://huskynarr.is-a.dev/HaloCosplay/) mit Guides,
[Konfigurator](web/configurator/) und lokaler Fortschrittsverwaltung.
Der Konfigurator unterstuetzt mehrere Profile, JSON-Import/-Export und
optionales Speichern im Browser. Die Bedienung ist in
[Konfiguration](Documentation/Guides/Mjolnir-Konfiguration.md) beschrieben.
Technische Start-/Deploy-Hinweise: [web/README.md](web/README.md).

## Weitere Material- und Technikreferenzen

V1 (Foam), V2 (3D-Druck/Hybrid) und V3 (erweiterte Technik) sind historische
Guide-Kategorien. Sie sind keine Pflichtpakete und keine Garantie, dass Module
ohne Umbau kompatibel sind. Material, Referenz und Elektronik werden fuer jedes
Projekt getrennt entschieden.

- [Inspirationen fuer dein Halo-Cosplay](Documentation/References/Inspirationen.md) mit Videos, CAD-Werkzeugen und Elektronikquellen
- [Dokumentationshub](Documentation/README.md)
- [Varianten und Bauwege](Documentation/Guides/Varianten.md)
- [Komplett-Walkthrough](Documentation/Guides/Komplett-Walkthrough.md)
- [Projektaufgaben](Documentation/TODO.md)
- [STL-Quellen](Resources/STL-Quellen.md)
- [Materialsammlung](Materials/ShoppingList.md)
- [Sicherheit](Documentation/Guides/Sicherheit.md) und [Convention-Regeln](Documentation/Guides/Convention-Regeln.md)

## Projektstruktur und Pruefung

`Documentation/` enthaelt die Guides, `BuildGuides/` die Bauphasen, `Design/`
Profile und CAD, `Materials/` Budgetvorlagen, `Code/` Elektronikbeispiele,
`tools/` Generatoren und `Tests/` Softwaretests sowie physische Protokolle.

```bash
python3 tools/suit_budget.py --check
python3 -m unittest discover -s Tests/Automation -v
```

FAQ und Kontakt: [Support](Support/FAQ.md), [Kontakt](Support/Contact.md).
Community: [405th Infantry Division](https://www.405th.com/),
[RPF](https://www.therpf.com/).

## Optionaler Duesennebel

`build.fog_system` waehlt `none`, `pmi-cloud`, `external` oder `water-mist`. Bestehende Profile erhalten `none`. Der [Nebelmodul-Guide](Documentation/Guides/Elektronik-Schubduesen.md) beschreibt Arbeitsbasis, Fluid, Einkauf und Tests. Die Auswahl ist eine Planungsangabe; sie steuert kein Geraet.
