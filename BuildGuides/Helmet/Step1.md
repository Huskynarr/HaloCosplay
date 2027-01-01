<a name="helmet-step-1-shell-visor-innenraum"></a>

# Helm Schritt 1 - Schale, Visier und Innenraum

Fuer die erste Probe reichen Karton, Massband, Lineal und eine Kopie der
Helmkontur. Fuer die gedruckte Schale brauchst du zusaetzlich ein
passendes Modell und einen Slicer.

Mit dem [Helmrechner](../../web/werkstatt/#helm) vergleichst du Breite und Tiefe der Schale mit dem Platzbedarf von Kopf, Brille und Polstern. Pruefe danach den Einstieg am Muster.

## Ziele

Baue eine Schale, die mit den vorgesehenen Polstern stabil sitzt, sich ohne
Haengenbleiben abnehmen laesst und direkte Sicht durch das Visier bietet.
Ein Cosplay-Helm dient als Kostuemteil und bietet keinen geprueften Kopf- oder
Augenschutz. Die [CPSC-Hinweise fuer Kostuemmasken](https://www.cpsc.gov/Newsroom/News-Releases/2013/Halloween-Safety-Tips-for-Selecting-Costumes-and-Decor)
geben Orientierung zu Sitz, Sicht und Belueftung.

**Projektstand.** Referenz, Koerpermasse und Optionen stehen im
[Projektprofil](../../Documentation/Guides/Mjolnir-Konfiguration.md). Die
Anleitung setzt keinen bestaetigten Musterbau voraus. Ein HUD ist optional.
**Dateibeispiel.** Der [Quellenkatalog](../../Resources/STL-Quellen.md#1-konkrete-modellkandidaten)
listet ein Chief-Paket von Galactic Armory in Varianten mit und ohne Helm.
Pruefe bei deiner Datei, welche Schalenteile, Verbinder und Visierhilfen
vorliegen. Innenmasse und Visierkontur am importierten Modell abnehmen.

**Visier selbst modellieren.** Im [Blender-Tutorial zum Master-Chief-Helm](https://www.youtube.com/watch?v=M8Yus7f_OAQ)
zeigt Masterj2001 in Folge 1, wie die Form des Visiers entsteht.
Vergleiche zuerst die Unterkante mit der Augenlinie deiner Vorlage.
Die [Zeitmarken und die Papierprobe](../../Documentation/References/Inspirationen.md#master-chiefs-visier-in-blender-modellieren)
helfen dir, diese Kante am eigenen Helm zu pruefen.

## Skalierung und Vorbereitung

[![Die Augenlinie und der Blick zum Boden verlaufen durch das Visier. Brille und Polster brauchen eigenen Platz.](../../Documentation/Guides/Skizzen/Helm.svg)](../../Documentation/Guides/Skizzen/Helm.svg)

1. **Am Kopf messen.** Mit der spaeter getragenen Brille, Haube oder Frisur
   messen. Umfang als Kontrollmass notieren. Zusaetzlich die groesste
   Kopfbreite samt Ohren, Stirn bis Hinterkopf, Scheitel bis Kinn und
   die Augenhoehe relativ zum Scheitel erfassen. Breite und Tiefe lassen
   sich mit zwei senkrecht gehaltenen Pappen und einem Lineal abnehmen.
   Brillenbuegel, Nasenspitze und den Weg von Kinn und Hinterkopf beim
   Aufsetzen beruecksichtigen. Die
   [Massanpassung](../../Documentation/Guides/Mjolnir-Massanpassung.md) hilft bei
   den Messpunkten.
2. **Im Modell messen.** Erst den
   [Importmassstab](../../Documentation/Guides/3D-Druck.md#modell-importieren-und-auf-mass-bringen)
   klaeren. Dann in Schnitten die engste Einstiegskontur, die Innenbreite an
   Stirn und Ohren, Tiefe und Hoehe sowie die Sichtoeffnung auf Augenhoehe
   messen. Die Dicke der tatsaechlichen Polster an ihren Kontaktstellen sowie
   den Platzbedarf von Brille und Einbauten eintragen. Platz fuer Polster und
   Einstieg laesst sich nicht mit einem gemeinsamen Umfangszuschlag bestimmen.
3. **Einheitlich skalieren und Achsen einzeln nachmessen.** Teile, die dieselbe
   Modellbasis haben, gemeinsam skalieren. Bei anderen Dateien das jeweilige
   Gegenmass kontrollieren. **Rechenbeispiel.** Sind an derselben Stelle
   160 mm Innenbreite gemessen und 168 mm erforderlich, ist der Faktor
   `168 / 160 = 1,05`. Bei aktuell 100 % entspricht das 105 %. Steht der
   Slicer bereits auf 80 %, ergibt der gleiche Faktor 84 %. Das Beispiel
   liefert nur ein Startmass fuer diese Stelle. Wenn Einstieg oder Tiefe
   weiterhin knapp sind oder der Visierausschnitt falsch sitzt, die betroffene
   Kontur gezielt anpassen. Nach jeder Aenderung Visierfalz, Steckfugen und
   nicht mit skalierbare Kaufteile erneut abgleichen.
4. **Mit kleinen Lehren beginnen.** Lehren am angepassten Modell abnehmen.
   Fuer die erste Annaeherung reichen stumpfkantige Pappschablonen. Fuer
   kritische Fugen folgen Probedrucke im Endmaterial.

| Lehre | Praktische Probe | Bei Abweichung |
| --- | --- | --- |
| Einstiegsring oder geteilte Lehre der unteren Oeffnung | Auf- und Absetzbewegung mit Brille und Haube langsam nachstellen. Kinn, Ohren und Hinterkopf muessen ohne Kraft passieren. | Hakt der Einstieg trotz ausreichendem Innenraum, Oeffnung oder abnehmbares Teil ueberarbeiten. |
| Ring in Stirn- und Ohrenhoehe mit Probe-Polstern | Auf der vorgesehenen Hoehe halten. Seitendruck und Druck auf Brillenbuegel pruefen. | Kontaktstellen, Innenkontur oder Polsterstaerke anpassen. |
| Frontschablone mit Visieroeffnung auf Sitzhoehe | Geradeaus, seitlich und nach unten auf Bodenmarkierungen schauen. Augenlage und Unterkante des Sichtfelds markieren. | Sitzhoehe oder Ausschnitt korrigieren, solange der volle Druck noch aussteht. |

## 3D-Druck des Helms

### Splitting

Kuppel, Gesichtsteil, Kiefer und Lueftungseinsaetze in der vorgesehenen
Endgroesse als Baugruppe pruefen. Vorhandene Teilungen auf Hoehenversatz,
Anschlag und Zugang zur Klebenaht pruefen. Passt der Helm in der gewaehlten
Lage samt Stuetzen und Brim in den
[realen Druckbereich](../../Documentation/Guides/3D-Druck.md#drucker-spezifikationen-h2c),
ist eine zusaetzliche Teilung optional. Bei einem neuen Schnitt
Visierauflage, Clipaufnahmen und Abnahmefuge moeglichst intakt lassen.
Eine Probe mit beiden Fugenseiten zeigt, ob die Segmente buendig sitzen.

### Druckeinstellungen

Mit einem [passenden Druckprofil](../../Documentation/Guides/3D-Druck.md#slicer-einstellungen-bambu-studio)
starten. Fuer die Kuppel Schichtstufen und Stuetzen vergleichen. Beim
Gesichtsteil die Lage nach der Qualitaet von Visierfalz und Lueftungsschlitzen
waehlen. In der Vorschau gezielt in Falz, Kinnkante und Clipaufnahmen
hineinzoomen. Polsterflaechen und Kabeldurchgaenge muessen zugaenglich bleiben.
Drucke zuerst ein kleines Stueck vom Visierfalz mit Clipaufnahme. Pruefe es mit
einem Stueck des vorgesehenen Visiermaterials und dem zugehoerigen Clip.

### Zusammenbau

1. An abgekuehlten Teilen Stuetzen entfernen und Kontaktkanten entgraten.
   Den Falz mit einer Visierprobe abgleichen, bevor du an der Auflage Material
   abtraegst.
2. Segmente auf dem Tisch ohne Klebstoff zusammenstecken. Mittellinie,
   Augenoeffnung, Kiefer und Nacken auf Symmetrie und Versatz pruefen. Den
   Visierumriss anhalten. Klaffende Fugen zuerst korrigieren.
3. Klebung an einem gedruckten Nahtmuster im gleichen Material testen.
   Klebstoff fuer den konkreten Kunststoff waehlen und Vorbereitung,
   Verarbeitung und Aushaertung nach Herstellerangaben ausfuehren. Siehe
   [Klebetechniken](../../Documentation/Guides/Klebetechniken.md).
4. Ausgehaertete Schale ausserhalb des Kopfs pruefen. Bei vorsichtigem Druck
   wie beim Anfassen und Aufsetzen soll keine Naht knacken oder aufgehen.
   Innen sollen keine scharfen Kanten oder losen Teile bleiben.

## Oberflaechenbearbeitung

Nahtueberstaende von Hand angleichen und den Materialabtrag an duennen
Kanten kontrollieren. An einem Reststueck pruefen, ob Schleifbild, Fueller
und Grundierung zusammenpassen. Die Schale mit seitlich einfallendem Licht
auf Wellen und Poren pruefen. Visierfalz, Clipsitz und Trennfuge aussparen,
wo Beschichtung die Passung veraendert. Das Finish folgt nach der
Passprobe in [Schritt 2](Step2.md#3-lackierung).

## Visor

### Vakuumformen

Ein klares, zur Schale passendes Fertigvisier ist der einfachste Ausgangspunkt
fuer die Sichtprobe. Bei einer eigenen tiefgezogenen Scheibe zuerst die
Visierauflage an der **fertig angepassten** Schale erfassen. Auflage und
Beschnittlinie getrennt markieren, damit der Rand an den Haltepunkten
ueberlappt. Eine Druckdatei fuer das Visier kann als Form- oder
Passreferenz dienen. Fuer die Sichtprobe brauchst du eine klare Scheibe.

Wenn eine Werkstatt vakuumformt, gib ihr die Zielkontur, die Positionen der
Clips und die benoetigte Sichtflaeche. Formmaterial, Entformbarkeit,
Plattenmaterial und Prozess nach Anlagen- und Materialvorgaben abstimmen.
Der [Formech-Leitfaden](https://formech-site.files.svdcdn.com/production/pdf/Vacuum-Forming-Guide-for-the-Classroom-Aug-24-v1.pdf?dm=1724841479)
erklaert Form, Entlueftung und Beschnitt. Am abgekuehlten Rohteil mit
Beschnittreserve den Sitz an der Schale pruefen. Durch die Sichtzone auf
ein Linienraster schauen. Wellen, Doppelkonturen oder Unschaerfen vor dem
endgueltigen Beschnitt klaeren. Die Umrissprobe noch einmal an allen Clips
anhalten und den Rand erst dann bis zur markierten Linie anpassen.

### Toenung

Zuerst die klare Scheibe in Einbaulage als Vergleich pruefen. Falls eine
Toennung gewuenscht ist, ein passendes getoentes Visier waehlen oder ein
materialvertraegliches Produkt an einem Reststueck nach Herstellerangaben
erproben. Konturen und Kontrast bei hellem und gedaempftem Licht mit der
klaren Variante vergleichen. Beim fertigen Visier die Sichtprobe
wiederholen. Bei zu geringer Sicht die klare Variante einsetzen.

### Einbau

Visier spannungsarm in die Auflage setzen und mit erreichbaren, abnehmbaren
Haltern sichern. Der Rand soll abgedeckt sein oder glatt anliegen. Das Visier
ausserhalb des Kopfs leicht in Ein- und Ausbaurichtung belasten und den Helm
neigen. Die Scheibe darf sich dabei nicht loesen oder in die Sichtzone
wandern. Einmal aus- und wieder einbauen. Die geplanten Luftwege an Visier
und Schale dabei frei lassen. Der [Luefter-Guide](../../Documentation/Guides/Elektronik-Luefter.md#helm-luft-zum-visier)
beschreibt die Luftfuehrung.

## Innenraum vorbereiten

### Polsterung

Mit abnehmbaren Polstern an Stirn, Scheitel, Seiten oder Hinterkopf
anfangen und die Auflagepunkte einzeln verschieben. Die Schale soll beim
Nicken weder rutschen noch ein Auge verdecken. Ein drueckender Brillenbuegel
oder ein harter Punkt an Ohr oder Schlaefe zeigt, wo die Auflage geaendert
werden muss. Polster von Sichtoeffnung und Luftwegen fernhalten. Falls ein
Kostuemverschluss vorgesehen ist, ihn mit den spaeter getragenen Handschuhen
greifen und oeffnen koennen. Auch mit Halsabschluss und Kragen testen.

### Platz reservieren fuer Elektronik

Den Platzbedarf der vorgesehenen Bauteile mit leichten Attrappen pruefen.
In einer zweiten Sitzprobe mit sicher befestigten, stromlosen Originalteilen
kontrollieren, ob sich die Gewichtsverteilung und der Sitz veraendern. Halter, Stecker und Kabelboegen mit abbilden. Luefter
und Halter duerfen weder die Oeffnung verengen noch den Kopf beruehren.
Kabel so fuehren, dass Brillenbuegel und Polster beim Absetzen frei bleiben.
Fuer ein optionales HUD zunaechst die Sichtzone mit einer Attrappe
kontrollieren. Montage und Abschaltprobe stehen in
[Schritt 2](Step2.md#oled-display-montieren).

## Passform-Check

Erst im Stand mit einer zweiten Person pruefen. Vergleiche die Sicht mit
und ohne Helm bei gleicher Kopfhaltung. Fuer die erste Bewegungsprobe
einen freien, ebenen Bereich nutzen.

- [ ] Einstieg und Absetzen gelingen ohne Kraft und ohne Haengenbleiben, auch mit Brille, Haube und vorgesehenem Kragen.
- [ ] Die Augen bleiben bei Nicken und Kopfrotation auf Hoehe der Oeffnung. Polster und Schalenkante druecken nicht.
- [ ] Markierungen vorne, seitlich und am Boden sind direkt erkennbar, auch bei gedaempftem Licht und ohne Elektronik.
- [ ] Das Visier sitzt fest und laesst sich zum Reinigen oder Austauschen wieder ausbauen. Luftwege bleiben mit Polstern frei.
- [ ] Das Innenraum-Muster laesst Platz fuer Kopf, Befestigungen und Steckwege. Keine lose Komponente kann in Richtung Gesicht geraten.

Wenn die Sicht fehlt, das Visier beschlaegt, der Helm drueckt oder sich
verkantet, Helm abnehmen und die betroffene Stelle nacharbeiten. Bei freier
Sicht, gutem Sitz und leichtem Absetzen geht es zu
[Schritt 2 - Elektronik und Finish](Step2.md).
