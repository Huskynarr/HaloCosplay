/* The Markdown sources use ASCII by convention. Restore only reviewed words in
 * rendered prose. A global ue/ss replacement would corrupt terms like Quelle,
 * bauen or Masse (weight). Never rewrite paths, identifiers or code examples. */
const guideText = (() => {
  const forms = `
abdrücken abgekühlt abgekühlte abgekühlten abgelöste abgestützt abgestützte abgestützten abgänge abkühlen
ablösbarem ablösbaren ablüftung abnäher abnähern abschließen abschält abschätzen abstände abstützen absätze
abträgst abträgt abwägen aktualität andrücken aneinanderstoßen anfängst anfühlen anlageflächen annäherung
anschließen anschließend anschläge anschlägt anschlüsse anstoßen anstoßende anstößt anzulösen arbeitsfläche
arbeitsflächen arbeitsgänge arbeitsschutzbehörde armlänge aufgeblähte aufgenähte aufhängegurt aufhängelänge
aufhängen aufhängepunkt aufhängung aufhängungen auflagefläche auflageflächen aufreißt aufräumen aufträgen
augenhöhe augenöffnung ausdrücklich ausdrücklicher ausfälle ausfällt ausführen ausführung ausfüllbares
ausfüllen ausgefüllte ausgefülltes ausgehärtet ausgehärtete ausgehärteten ausgeprägte ausgerüsteten
ausgewählt ausgewählten ausgänge aushärten aushärtende aushärtezeit aushärtung auslösekennlinie auslösen
auslösung ausschließlich auswählbares auswählen auswählst außen außenbreite außenform außenlänge außenmaß
außenmaße außenseite außenseiten außenwirkung außer außerdem außerhalb bandführung bandrücken barfuß
baumförmige bauraumhülle bauraumhüllen bauraummaße bauräume beeinträchtigen beinaufhängung beinaufhängungen
beinhüllen beinrüstung belüftung benötigen benötigt benötigte benötigten benötigter berücksichtige
berücksichtigen berücksichtigt berühren berührt berührung berührungseffekt berührungsstelle beschlägt
beschädigen beschädigte beschädigtes beschädigung beschädigungen bestätigt bestätigte bestätigten bestücken
beträgen bettfläche betätigen betätigungsweg bewegungseinschränkung bezugsmöglichkeiten bogenlänge
brillenbügel bänder bügel bündig bündigem dafür darüber dateiprüfungen deckflächen detailoberflächen
direktverstärkung druckarbeitsplätze druckgebühr drucknähte druckrüstung druckteilwände drücken drückender
drückt durchführen durchgängen dämpfen dämpft dünn dünnem dünnen dünneren dünneres dünnes dünnstellen dürfen
düse düsen düsendurchmesser düsengröße düsennebel düsenprofil effektlüfter eigenständig eigenständige
einfließen einfädeln einfädelung einführrichtung eingefädelten eingeschränkt eingeschränkter einhängen
einreißt einschließlich einschlüsse einschnüren einschränkt einträge endaushärtung endgröße endgültig
endgültige endgültigen engpässe enthält entlüftung entzündlichen ergänze ergänzen ergänzende ergänzungen
erhält erhöhung erklärt erklärung erläutert erwärmung farbablösungen farbverläufe fertigungsmaßen fließt
fläche flächen flächenprobe flächensumme flächenverbindung flüssigen formschlüssiger freiräume
frontverschlüssen frontöffnung früh frühen frühere früheren früherer fuß fußspitze fädle fällt förderweg
füge fügeleiste fügen fügt fühlen fühlst führe führen führt führung führungslasche führungslaschen
führungsstiften füllen füller füllerstellen füllst für fürs füße füßen ganzkörper ganzkörpermechanik
gasförmige gedränge gedämpftem geführt geführtem geführter gegenmaß gegenstück gegenstücke gegenstücken
gegenwärtig gegenüber gegenüberliegenden gehäuse gehören gehört geklärt gekrümmte gekrümmten
gelenkanschlüsse gelenkzwischenräumen gelöst gelöste gemäß genügen genügt geprüft geprüfte geprüften
geprüfter gerät geräte geräteanleitung gerätegröße geräts geräusch gerüsteten gerüsteter geschätzte
geschützt geschützten geschütztes gespräch gesäß getränk getrübter getöntes gewählte gewähltem gewählten
gewähltes gewünscht gewünschte gewünschten gezählt geändert geöffnet geöffnete geöffneten geöffneter geübt
gleichmäßig gleichmäßige gleichmäßiger gleitflächen gliedmaß gliedmaßen glätten große großen grundflächen
größe größen größer größere größeren größte größten größter grün grüner grünton gurtführung gurtlänge
gurtlängen gültiger gürtel gürtelumfang güten handfläche handrücken handrückenplatte heißen heißkleber
heißluftgerät heißt helmlüfter herstellermaße hinzufügen hitzebeständige hitzebeständigen hochgedrückt
hälfte hälften hält hältst hände händen hänge hängen hängenbleiben hängende hängenden hängt härtegrad häufig
häufige höchste höhe höhen höhenversatz höher hüft hüftaufhängung hüftbeugepunkt hüftbreite hüfte hüftgurt
hüftplatte hüftplatten hüftverschluss hüllen importmaßstab innenführung innenmaße kabelbögen kabeldurchgänge
kampagnenrüstung kantenlänge kantenprüfung kanäle kanälen katalogeinträge kaufteilmaß kaufteilmaße
klappergeräusche klebefläche klebeflächen klebenähte klebenähten klebestoß kläre klären klärt klärung
knöchel knöchelhöhe knöchelmitte komfortlüftung kompatibilität kompatibilitätsbeispiel kompatibilitätsliste
konstantstromkanäle kontaktfläche kontaktflächen kontrollmaß kopföffnung kostenabschätzung kostenansätze
kostüm kostümaufnahmen kostümbau kostümhelm kostümlicht kostümmasken kostüms kostümschalen kostümscheibe
kostümteil kostümverschluss kreisförmig krümmung können könnt körnung körper körperachsen körpergewicht
körpergröße körpermaß körpermaße körpermaßen körperprofil körperproportionen körperregion körperseitig
körpertypen kühlen kühlkörper kühlprobe kühlung kühlweste kürze kürzel kürzen kürzeren ladegerät lautstärke
leitungsüberwachung lichtverhältnisse lufteinlässe luftführung länge längeneinheit länger längere längs
längsteilung lärm lässt läuft lösbare lösbaren lösbarer lösbares löse lösekraft löselasche lösen lösend
lösende lösepunkte löst lösungen lösungsmitteln lücke lüfter lüfterausgang lüftereinstellung lüfterentwurf
lüftergitter lüfterguide lüftern lüfterregelung lüftung lüftungsblenden lüftungseinsätze lüftungsschlitze
lüftungsschlitzen lüftungsöffnung magnetflächen magnetführung magnetgröße materialstärke
materialverträgliches materialübersicht maß maßanpassung maßaufnahme maßband maßgeblich maßkontrolle
maßnahme maßnahmen maßstab maßzeichnung mitprüfen mitzählen modellmaß modulübersicht montageflächen
montagekräfte möglich mögliche möglichem möglichen möglicher möglichst müssen nachträglich nahtlänge
nahtüberstände nächste nächsten nächster nächstes nähen näher nähte nähten nähzeug nötig nötigen nützlich
nützlicher oberarmlänge oberfläche oberflächen oberflächenbearbeitung oberflächenbehandlung
oberflächenkombination oberflächenvorbereitung oberflächlich oberkörper oberschenkellänge
oberschenkelrüstung ohrenhöhe originalgröße papierstück passbestätigung persönlich plattengröße plattenlänge
polsterflächen polsterränder polsterstärke polsterstücke probebändern probestück probestücke prüfe prüfen
prüfende prüfer prüffolge prüfkopie prüfschritten prüfst prüfstreifen prüft prüfung prüfungen qualität
querschnittsveränderung referenzentwürfe referenzgemäße referenzmaß regelmäßig regelmäßige reibungswärme
reißen reißt reißverschlüsse resetprüfung reststück reststücke ränder rändern räumlich rücken rückenauslässe
rückeneffekt rückeneffekte rückenform rückenlicht rückenmodule rückenplatte rückenschale rückenteil
rückfahrt rückfall rückhaltung rückkopplung rückmeldung rückseite rückstandsfrei rückstellung
rückstellverhalten rückstände rückwand rückweg rückwärts rüstung rüstungen rüstungs rüstungsbau
rüstungsbefestigung rüstungsfamilie rüstungsmasse rüstungsmodell rüstungspixel rüstungsplanung
rüstungsreferenz rüstungsschalen rüstungssketches rüstungsteile rüstungsträger rüstungstyp rüstungsvarianten
sanitätsdienst schalenlänge schalenlängen schalenmaße schalennähten schalenstück schaltblätter schichthöhe
schließe schließen schließfuge schließfunktion schließstelle schließt schließweg schläfe schlägt
schnellübersicht schnittfläche schnittflächen schnürsenkel schnürsenkelsteg schräg schräge schuhgröße
schutzausrüstung schutzmaßnahmen schweiß schweißmanagement schweißränder schweißspuren schwäche schwächerem
schätze schätzung schürze schütze schützen schützenden segmentlängen seitenführungen seitenwände
selbstüberschneidungen seriengerät sichtfläche sichtflächen sichtstörung sichtöffnung sitzfläche sitzhöhe
softwareabhängigkeiten spannhöhe spannungsschätzung sprachverständlichkeit sprachverstärker sprüde sprühen
sprühlack sprühnebel sprühstrahl späte später spätere späteren späterer spätestens spülabfall spülturm
stahlgegenstück standfläche startmaß stationäre stationären stationärer steckflächen stoß stoßnaht strömt
strömung ständer stärke stören störende störgeräusche störung stößt stück stücken stückliste stücklisten
stückzahl stütz stützabstand stütze stützen stützentfernung stützmaterial stützprofil stützreste stützspur
stützspuren tatsächlich tatsächliche tatsächlichen tatsächlicher teilrüstung teilungsnähte testfläche
teststück teststücken textilaufhängungen textilstücke textilträger toilettengänge torsohöhe torsolüftung
tragfähigkeit treiberausgänge trennflächen träger trägergurte trägers trägertextil trägst trüben tönnung
tönung tönungsfolie türen umfänge unabhängig unauffälliger unbestätigte unbestückten ungeprüfte ungeprüfter
ungestützt ungestützte ungewöhnlicher ungleichmäßig ungleichmäßige unschärfen unteranzüge unterarmlänge
untergründe unverändert unveränderter unvollständige verbindungsstücke verdünne verdünnung verfälscht
verfügbar verfügbarer vergrößere vergrößern vergrößert verhält verhältnis verjüngten verkürzen verkürzt
verkürzung verlängerungen verschließen verschlussüberwachung verschlüsse verschlüssen verständigt
verständlich verständliche verständlichkeit verstärkte verstärkten verstärkung versuchsgröße versäubern
verträglich verträglichen veränderbar verändere verändern verändert veränderte veröffentlichung visierfläche
visierstück visiertönung visieröffnung vollständig vollständige vollständigen vollständiger vorfuß
vorführablauf vorführung vorgetönten vorgetönter vorgänger vorläufig vorläufige vorwärtiges vorwärts
wandstärke wegfällt wegführen weiterführende weiße widerstände wofür wächst wähle wählen wählt während wände
wärme wärmeabgabe wärmebelastung wärmeeintrag wärmeformen wärmeleistung wärmeprobe wärmeverarbeitung
wärmeverteilung wölbung würde zielmaße zufälligen zugehörigen zugehörigkeit zugänglich zugängliche
zugänglichem zugänglichkeit zulässige zulässt zunächst zurück zurückfedert zurücknehmen zusammendrückt
zusammenführen zusammengehörenden zusammengehörige zusammenhängenden zusammenhängt zuschläge zustände
zusätzlich zusätzliche zusätzlichem zusätzlichen zwischenräume zwischenstück zähle zählen zählst zählt züge
zündquellen ähnlich ähnlicher ändere ändern änderst änderung änderungen ärmel äußeren äußersten öffenbare
öffne öffnen öffnende öffnenden öffnender öffnest öffnet öffnung öffnungsansichten öffnungsfuge
öffnungsmechanik öffnungsrichtung öffnungsseite öffnungsweg öffnungsweite übe übelkeit üben über
überarbeiten überarbeitet überarbeitung überarbeitungsfenster überblickst überein übergang übergangsstelle
übergeben übergänge übergängen überhang überhaupt überhänge überlackierbar überlackierbarkeit überlackieren
überlackierfenster überlapp überlappen überlappende überlappt überlappten überlappung überlappungen
überlappungsnähte überlassen übernehmen übernimm übernimmst übernimmt übernommen übernommenen überprüfst
überschrieben überschuss übersicht überstand überstrichenen übertragbar übertragbare übertrage übertragen
üblichen übrig verbindungsbänder großeinkauf materialverträglichkeit rüstungsvorlage vorgetöntes
schubdüsen stromglättung radiallüfter verstärker kabelführung kostümgürtel günstiger kühler lösung
stärken weitergeführt händler
`;
  const words = new Map();
  for (const word of forms.trim().split(/\s+/)) {
    const ascii = word.replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss');
    words.set(ascii, word);
    words.set(ascii[0].toUpperCase() + ascii.slice(1), word[0].toUpperCase() + word.slice(1));
  }
  return text => text.replace(/\b[a-zA-Z]+\b/g, word => words.get(word) || word);
})();
if (typeof module === 'object' && module.exports) module.exports = guideText;
