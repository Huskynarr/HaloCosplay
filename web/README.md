# Halo Master Chief Cosplay Guide - Web-App

Durchklickbare Web-Version der Guides. Die App liest die Markdown-Dateien des
Repos live ein (per fetch zur Laufzeit) und rendert sie in einer Halo/HUD-Optik.
Fortschritt und Einkaufshaken werden ueber LocalStorage im Browser gespeichert.

## Lokal testen

Die App MUSS ueber einen Webserver laufen, nicht per file://, weil sie fetch
nutzt. Im Repo-Root starten:

    python3 -m http.server

Dann im Browser oeffnen:

    http://localhost:8000/web/

## Werkstattanleitungen und Sitemap

Die Auswahl in `articleGroups` am Ende von [content.js](content.js) ordnet
jeder Bauanleitung eine Adresse, einen Titel und eine Kurzbeschreibung zu.
Die Inhalte bleiben in den verlinkten Markdown-Dateien. Die Seiten unter
[anleitungen/](anleitungen/) lassen sich ohne JavaScript lesen. In der
App fuehren dieselben Themen zu den bisherigen Lesezeichen mit Fortschritt.

Die Gliederung nach Themen mit Kurzbeschreibungen und der maschinenlesbare
Index orientieren sich an der [Beispielsammlung von Flowith](https://github.com/flowith-ai/awesome-gpt-6.3-astra).
Der [JSONL-Index](anleitungen/index.jsonl) enthaelt pro Zeile eine Anleitung
mit Titel, Thema, Quelle, Kurzbeschreibung, URL und direkten Links zu den
Ueberschriften der Ebenen 2 und 3. Suche z.B. mit
`rg -i 'armbeuge' web/anleitungen/index.jsonl`. Alle Inhalte kommen aus diesem
Projekt. Der [Skalierungsrechner](skalierung/) veranschaulicht das Beispiel
im [Druckkapitel](../Documentation/Guides/3D-Druck.md) mit eigenen Messwerten.

Die [Werkstatt](werkstatt/) erzeugt Papierbahnen fuer Unterarm, Oberarm,
Schienbein und Oberschenkel,
berechnet den Bedarf an EVA, Filament und Gurtband und vergleicht den Platz
im Helm mit Kopf und Polstern. Messwerte und Eintraege aus dem Bauprotokoll
lassen sich als lokale JSON-Datei sichern und wieder laden. Beim A4-Druck der
Bahn Hochformat, 100 % und keine Seitenanpassung waehlen. Vor dem Abpausen
die 100-mm-Linie je Blatt nachmessen. Die Messstreifen im separaten PDF sind im Querformat.
Die Werkstatt sichert die vier Masssaetze, den ausgewaehlten Koerperteil
und das Protokoll im JSON-Format 2. Beim Laden von Version 1 werden fuer
die drei neuen Koerperteile die Beispielwerte eingesetzt. Fotos und
Belege gehoeren separat zur Datei. Das Protokoll speichert nur ihre Namen.

Nach Aenderungen an einer dieser Anleitungen ab Repository-Wurzel ausfuehren
und die geaenderten HTML-Dateien, den JSONL-Index und die Sitemap mit einchecken.

    node tools/suit_articles.cjs
    python3 tools/suit_sitemap.py

Die vier Themenuebersichten stehen in [suit_topics.cjs](../tools/suit_topics.cjs).
Bei geaenderten Titeln, Gruppen oder neuen Seiten die Vorschaubilder mit den
lokalen Schriften und dem Chromium der Browsertests neu erzeugen. Die ersten
beiden Befehle installieren die Testumgebung bei Bedarf.

    npm install --no-save --prefix build/browser playwright@1.62.1
    node build/browser/node_modules/playwright/cli.js install chromium --only-shell
    NODE_PATH="$PWD/build/browser/node_modules" node tools/suit_previews.cjs

Die erzeugten `vorschau.png` liegen neben der jeweiligen `index.html`.
Diese Bilder mit einchecken. Nach jeder Aenderung die Ausgabe pruefen.

    node --test Tests/Automation/articles.test.cjs
    NODE_PATH="$PWD/build/browser/node_modules" node Tests/Browser/smoke.cjs

Der Generator verwendet die vorhandene lokale Marked-Version. Bei einer
entfernten Seite auch deren alten Ausgabeordner entfernen. Der Test
prueft den Stand der HTML-Dateien, Links und Sprungmarken. Die Sitemap
enthaelt nur kanonische HTML-Adressen, keine Markdown-Dateien oder
Weiterleitungen.

Die deutschen Markdown-Quellen bleiben ASCII. Die Webansicht setzt
eindeutige Wortformen aus [orthography.js](orthography.js) in Fliesstext
mit Umlauten und Eszett. Neue Schreibweisen bei Bedarf ergaenzen.
Mehrdeutige Woerter wie Masse und Massen fuer das Gewicht beibehalten,
fuer Abmessungen z.B. Messwerte schreiben. Codebeispiele und Linkziele
werden nicht umgeschrieben.

Die Druckvorlage liegt unter `Documentation/Guides/Unterarm-Passprobe.svg`.
Bei einer Aenderung die PDF-Datei in A4 quer neu exportieren, z.B. mit
`cairosvg Documentation/Guides/Unterarm-Passprobe.svg -o Documentation/Guides/Unterarm-Passprobe.pdf`.
Die Kontrolllinie ist 100 mm lang, die Streifen je 260 mm.

## Deploy

Der Deploy erfolgt automatisch via `.github/workflows/pages.yml` bei jedem push
auf den Branch main. In den Repo-Settings unter Pages muss als Source
"GitHub Actions" ausgewaehlt sein.

### Sichtbarkeit nach dem Deploy pruefen

1. Die [Sitemap](https://huskynarr.is-a.dev/HaloCosplay/sitemap.xml) und eine
   neue Anleitung oeffnen. Die kanonische Adresse muss den Unterpfad
   `/HaloCosplay/` einschliessen. Bei einem geteilten Artikel auch die
   angegebene `og:image`-Adresse abrufen.
2. Google sucht die [robots.txt am Host-Stamm](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)
   unter `https://huskynarr.is-a.dev/robots.txt`. Die Kopie im Projektordner
   gilt dort nicht. Wer den Host verwaltet, kann in der zentralen Datei
   die Zeile `Sitemap: https://huskynarr.is-a.dev/HaloCosplay/sitemap.xml`
   ergaenzen. Andere Projekte auf dem Host mit beruecksichtigen.
3. Mit Zugriff auf eine passende Search-Console-Property die
   [Sitemap einreichen](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
   und das letzte Lesedatum sowie Verarbeitungsfehler kontrollieren.
   Fuer einen Artikel und eine Themenuebersicht in der
   [URL-Pruefung](https://support.google.com/webmasters/answer/9012289) den
   Live-Abruf und separat den Indexstand samt von Google gewaehlter URL
   vergleichen. Ein erfolgreicher Abruf garantiert keine Indexierung.
4. Im Leistungsbericht die Seiten nach `/HaloCosplay/web/anleitungen/`
   filtern. Fuer eine einzelne Seite Suchanfragen, Impressionen und Klicks
   fuer zwei gleich lange Zeitraeume vergleichen. Bei vielen Impressionen
   und wenigen Klicks pruefen, ob Titel und Einstieg die Suchfrage treffen.
   Die [Core Web Vitals](https://support.google.com/webmasters/answer/9205520)
   beruhen auf echten Besuchen. Fehlen dort Daten, lokale Messungen als
   Labortests ausweisen.

## LocalStorage

Fortschritt (abgehakte Schritte und Einkaufshaken) wird nur im jeweiligen
Browser gespeichert. Wechselst du Browser oder Geraet, ist der Stand nicht
vorhanden. Ein "Reset"-Knopf in der App loescht den gespeicherten Stand wieder.

## Hinweis

Die Markdown-Dateien bleiben die Single Source of Truth. Die Web-App rendert sie
nur - inhaltliche Aenderungen erfolgen weiterhin in den .md-Dateien des Repos.

## Sicherheit der Darstellung

- **Markdown ist nicht vertrauenswuerdig:** Jede Anleitung wird mit `marked`
  gerendert und danach mit DOMPurify bereinigt ([guide.js](guide.js)). Fehlt der
  Sanitizer, wird nichts eingefuegt. Formulare, Skripte, Styles, `id`, `class`
  und Inline-Handler aus Markdown werden entfernt; nur Aufgaben-Checkboxen bleiben.
- **Feste lokale Bibliotheken:** `marked` und DOMPurify liegen mit Version und
  SHA-256 in [vendor/](vendor/README.md); jsdelivr wird nicht mehr geladen.
- **Adressen:** Nur repo-relative `.md`-Pfade ohne `..`, Schema oder fuehrenden
  Schraegstrich werden geladen. Ungueltige oder fehlerhaft kodierte Adressen
  zeigen "Nicht gefunden".
- **Abschnittslinks:** `#abschnitt` und `Guide.md#abschnitt` werden zu
  `#Pfad/Guide.md#abschnitt` und springen innerhalb der App zur Ueberschrift.
- **Content-Security-Policy:** Jede Seite setzt per `<meta>` eine CSP ohne
  `unsafe-inline` fuer Skripte. Neue externe Hosts oder Inline-Handler muessen
  dort eingetragen bzw. vermieden werden. Das Inline-Skript des Cortana-Viewers
  ist per SHA-256 freigegeben; nach einer Aenderung nennt
  `node --test Tests/Automation/guide.test.cjs` den neuen Hash.
- **Lokal ausgeliefert:** Gemeinsame Stile aus `theme.css`, lokale Schriften
  und die statische Helmzeichnung. Hinweise zu den Bibliotheken stehen
  in [vendor/README.md](vendor/README.md). Die Ansicht `#ruestungsteile` verbindet Material, Kapitel und
  Produkte. Alte Lesezeichen mit `#3d-viewer` oeffnen dieselbe Teileauswahl.
- **Offline:** `sw.js` im Repository-Wurzelverzeichnis speichert nach dem ersten
  Online-Besuch die Seite, den Konfigurator, Budget, Katalog, Werkstatt, Skizzen und alle Guides aus
  `content.js`. Online wird immer zuerst das Netz gefragt; der Speicher dient nur
  als Rueckfall bei fehlendem oder haengendem Netz (zum Beispiel in der Messehalle).
  PDFs, STL- und CAD-Dateien werden nicht gespeichert. Neue Dateien, die die
  Hauptseite direkt laedt, in die Liste `SHELL` in `sw.js` eintragen.
  Beim direkten Start im Konfigurator laesst sich die Offline-Kopie ueber
  den Schalter `Offline vorbereiten` bewusst anlegen. Die Messwerte bleiben
  getrennt. Das Speichern der Profile im Browser ist eine eigene Entscheidung.
- **Lokale Ausgabe:** Seiten mit `data-local-only` laden kein externes SDK.

## V4-Baukasten

V4 ist der Standard fuer neue Browserprofile. Bestehende V1-V3-Auswahl bleibt
erhalten. Die Haken dokumentieren Lesefortschritt, keine physische Bauabnahme.
Der Nachweisbericht im V4-Baukasten bleibt davon unabhaengig. Die separate
[Messeanzeige](../Code/Exhibition/README.md) arbeitet auch ohne Internet.

## Profile und Stuecklisten

- [Profil-Konfigurator](configurator/index.html): mehrere Profile, leere Messfelder,
  explizites Demobeispiel und JSON-Import/-Export. Lokale Speicherung nur nach Wahl.
  Browserkopien aus einem aelteren Formularstand werden angepasst; die unveraenderte
  oder unlesbare Kopie bleibt als herunterladbare Sicherung, bis die Speicherung
  ausgeschaltet wird.
- [Stuecklisten-Editor](budget/index.html): eigene Mengen, Budgetpreise und Zielmassen;
  JSON-Dateien fuer `tools/suit_budget.py`. Keine automatische Preissuche.

Beide Seiten benoetigen fuer lokale JSON-Referenzen einen HTTP-Server wie oben.
Sie versenden keine Formulardaten. Ein Export bleibt ein Entwicklungsprofil,
keine Druck-, Sicherheits- oder Zulassungsfreigabe.

## Fehlererfassung mit Sentry

Hinweis zur lokalen Ausgabe: Der folgende Abschnitt beschreibt die fruehere
Einbindung. Die lokalen Einstiegsseiten deaktivieren die Fehleruebertragung.

Seit 2026-11-19 verwenden Bauhandbuch, Konfigurator, Budgetplaner, Produktkatalog
und Cortana-Viewer die gemeinsame [Initialisierung](monitoring.js). Sentry-Projekt:
`gardenpiratez/halocosplay-frontend`, Projekt-ID `57`, Plattform `javascript`,
Server `https://logging.gardenpiratez.de`. Die vollstaendige oeffentliche DSN
steht in `monitoring.js`; der Hostname allein ist keine DSN. Der API-Token aus
`~/.config/sentry-token` dient ausschliesslich der Administration und wird weder
versioniert noch an Browser oder GitHub Pages uebergeben.

Das offizielle Fehler-Bundle `11.14.0` wird asynchron von Sentrys CDN geladen:
feste Version, offizieller SHA-384-Integritaetshash, anonyme CORS-Anfrage, kein
Referrer. Unbehandelte JavaScript-Fehler und Promise-Rejections werden erfasst;
bis zum SDK-Start werden maximal 20 Fehler gepuffert. Ein blockiertes CDN oder
eine fehlgeschlagene Initialisierung verhindert nicht die Nutzung der App.
Ladefehler von Anleitungen, Konfigurator-Schema und den beiden Budgetbeispielen
werden auch nach ihrer Fehlerbehandlung gemeldet. Validierungsfehler beim Import
eigener Dateien, ein bereits eingefuegtes Nebelmodul und gewoehnliche BLE-Abbrueche
werden nicht eigens gemeldet.

Die Konfiguration aktiviert ausschliesslich Fehlererfassung: keine Replay-,
Tracing-, Sitzungs-, Konsolen- oder Klickaufzeichnung. Automatisches Sammeln
von Benutzerdaten, Cookies, HTTP-Headern/-Bodies und lokalen Stackvariablen ist
abgeschaltet. `beforeSend` entfernt zudem Benutzer, Extras, Breadcrumbs und
Kontexte; gemeldet werden Fehlertext/Stack und die Seitenadresse ohne Query
und Hash. Stackdatei-URLs werden ebenfalls bereinigt. Profilobjekte,
Formularwerte und LocalStorage werden nicht ausgelesen oder angehaengt.
Fehlermeldungen selbst sollten deshalb weiterhin keine privaten Eingaben
enthalten. Die separate Offline-Messeanzeige laedt kein Sentry.

Auf oeffentlichen HTTPS-Seiten ist die Umgebung `production`. Lokal, per HTTP
und bei `file://` wird standardmaessig weder das SDK geladen noch ein Ereignis
gesendet. Ein gezielter lokaler Test kann vor `monitoring.js` setzen:

```js
window.HaloMonitoringOptions = {enabled: true, environment: 'development'};
```

Nach dem SDK-Start laesst sich ein einzelner Testfehler senden:

```js
HaloMonitoring.captureException(new Error('HaloCosplay Sentry test'), 'manual-test');
await Sentry.flush(5000);
```

`window.HaloMonitoringOptions = {enabled: false}` vor der Initialisierung
deaktiviert das Monitoring. Ohne geladene Integration ist die Erfassungsfunktion
ein No-op. Die vorhandenen Dateien werden unminifiziert ausgeliefert;
zusaetzliche Source-Map-Uploads und ein API-Token im Deploy sind nicht notwendig.

Automatisierte Pruefung ohne Netzwerk oder Token:
`node --test Tests/Automation/monitoring.test.cjs`.
Die Sentry-Konfiguration folgt den offiziellen
[CDN-Bundles](https://docs.sentry.io/platforms/javascript/install/loader/#cdn),
[Optionen](https://docs.sentry.io/platforms/javascript/configuration/options/)
und [Integrationen](https://docs.sentry.io/platforms/javascript/configuration/integrations/).
