#!/usr/bin/env python3
"""Validate the product source and generate the website data and shopping guide."""
import argparse
import csv
import datetime
import io
import json
from pathlib import Path
import re
from urllib.parse import urlsplit, parse_qs

ROOT = Path(__file__).resolve().parents[1]
PARTS = set('helm visier hud brust schulter arm hand bein stiefel akku exo'.split())
STATUS = {'candidate': 'Kandidat', 'alternative': 'Option / Alternative', 'specification': 'Produktspezifikation offen'}


def validate_electronics(plan, products, root):
    starter_ids = set()
    for entry in plan['starter']:
        key = entry['product']
        if key in starter_ids or key not in products:
            raise ValueError('Missing or duplicate starter item')
        if type(entry['qty']) is not int or not 1 <= entry['qty'] <= 999:
            raise ValueError('Invalid starter quantity')
        if type(entry['selected']) is not bool or not entry['note'].strip():
            raise ValueError('Missing starter choice or note')
        if not any(link['affiliate'] for link in products[key]['links']):
            raise ValueError('Starter part needs a supported Amazon.de search')
        starter_ids.add(key)
    if not starter_ids:
        raise ValueError('Missing starter parts')
    netlist = json.loads((root / 'Design/Electrical/Netlist.json').read_text())
    if plan['revision'] != netlist['revision']:
        raise ValueError('Electronics plan and schematic revisions differ')
    components = {item['ref']: item for item in netlist['components']}
    seen, codes, linked = set(), set(), set()
    for group in plan['groups']:
        refs = group['refs']
        unit = group.get('refs_per_unit', 1)
        if not refs or not group['check'].strip() or not group['label'].strip():
            raise ValueError('Missing electrical review information')
        if type(unit) is not int or unit < 1 or len(refs) % unit:
            raise ValueError('Invalid electrical component count')
        for ref in refs:
            if ref in seen or ref not in components:
                raise ValueError('Duplicate or missing electrical reference: ' + ref)
            seen.add(ref)
        kinds = {components[ref]['kind'] for ref in refs}
        if len(kinds) != 1 or (kinds == {'led'}) != (unit == 3) or unit not in (1, 3):
            raise ValueError('Only three LED channels form one RGB module')
        if 'product' in group:
            key = group['product']
            if key not in products or key in linked:
                raise ValueError('Unknown or duplicate catalog reference: ' + key)
            linked.add(key)
        if 'order_code' in group or 'url' in group:
            code = group.get('order_code', '')
            if not all(group['label'] in components[ref]['value'] for ref in refs):
                raise ValueError('Distributor part does not match the schematic: ' + group['label'])
            if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9/-]+', code) or code in codes:
                raise ValueError('Invalid or duplicate distributor code')
            codes.add(code)
            if not re.fullmatch(r'https://www\.digikey\.de/en/products/detail/[a-z0-9-]+/[A-Za-z0-9-]+/[0-9]+', group.get('url', '')):
                raise ValueError('Expected an untagged DigiKey product page')
            if not group.get('manufacturer', '').strip():
                raise ValueError('Missing component manufacturer')
    if starter_ids & linked:
        raise ValueError('Electrical review parts cannot be starter items')
    if seen != set(components):
        raise ValueError('Missing electrical references: ' + ', '.join(sorted(set(components) - seen)))


def csv_text(rows):
    output = io.StringIO()
    csv.writer(output, delimiter=';', lineterminator='\n').writerows(rows)
    return '\ufeff' + output.getvalue()


# Repository Markdown is ASCII. Leave the web catalog and CSV downloads in UTF-8.
MARKDOWN_ASCII = str.maketrans({
    '\xe4': 'ae', '\xf6': 'oe', '\xfc': 'ue', '\xdf': 'ss', '\xc4': 'Ae',
    '\xd6': 'Oe', '\xdc': 'Ue', '\xd7': 'x', '\u03a9': 'Ohm', '\xb5': 'u',
})


def electronics_outputs(data):
    plan = data['electronics']
    groups = plan['groups']
    rows = [['Status', 'Bezugsquelle', 'Herstellercode oder Funktion', 'Hersteller', 'Artikelnummer',
             'Anzahl im Plan', 'Referenzen', 'Pr\xfcfpunkt', 'Produktseite']]
    for group in groups:
        rows.append(['Nur pr\xfcfen', 'DigiKey' if 'url' in group else 'Offen', group['label'],
                     group.get('manufacturer', ''), group.get('order_code', ''),
                     len(group['refs']) // group.get('refs_per_unit', 1), ', '.join(group['refs']),
                     group['check'], group.get('url', '')])
    distributor = [['DigiKey-Artikelnummer', 'Menge', 'Hersteller', 'Bauteil', 'Status', 'Pr\xfcfpunkt', 'Produktseite']]
    for group in groups:
        if 'order_code' in group:
            distributor.append([group['order_code'], len(group['refs']), group['manufacturer'],
                                group['label'], 'Nur pr\xfcfen', group['check'], group['url']])
    products = {p['id']: p for p in data['products']}
    lines = [
        '## Elektronik mit wenigen Bestellungen', '',
        '**Erste Tischprobe** - Ein [Noctua NF-A4x10 5V PWM](https://www.noctua.at/en/products/nf-a4x10-5v-pwm/specifications) '
        'bringt den USB-A-Adapter mit. Zuerst eine vorhandene 5-V-USB-A-Quelle testen. '
        'Einen zweiten Luefter erst nach dem Luftwegtest einplanen. [Startliste anpassen und exportieren](../web/products/#elektronik).', '',
        '| Bedarf | Teil | Vorhandenes nutzen | Amazon.de |', '| --- | --- | --- | --- |']
    for entry in plan['starter']:
        product = products[entry['product']]
        link = next(link for link in product['links'] if link['affiliate'])
        label = 'Vorauswahl' if entry['selected'] else 'Bei Bedarf'
        lines.append(f"| {label} | {entry['qty']} x {product['name']} | {entry['note']} | [Suche / Affiliate]({link['url']}) |")
    lines += ['', '## Effektlicht fuer spaeter', '',
        '**Effektlicht zurueckstellen.** Beim LDD-350L bedeutet ein offener DIM-Eingang EIN. '
        'Die Abschaltung beim Ausfall der 5-V-Steuerung ist ungeklaert. '
        '[Fehlerfall und Pruefschritte](../Design/Electrical/README.md) / '
        '[DigiKey-Abgleich](DigiKey-Pruefliste.csv) / [Gesamte Pruefliste](Elektronik-Pruefliste.csv)', '',
        'Die Tabelle fasst Bauteile aus `' + plan['revision'] + '` fuer eine gemeinsame Anfrage zusammen. '
        'Mengen gelten fuer den gesamten Schaltplan. Vorhandene Teile abziehen. '
        'Die beiden Lichtpaare sind enthalten. Preise, Bestand, Versand und Eignung bleiben zu pruefen.', '',
        '| Bauteil | Anzahl | Referenzen | DigiKey ohne Partnercode | Vor Bestellung klaeren |',
        '| --- | ---: | --- | --- | --- |']
    for group in groups:
        if 'order_code' in group:
            lines.append(f"| {group['label']} | {len(group['refs'])} | {', '.join(group['refs'])} | "
                         f"[{group['order_code']}]({group['url']}) | {group['check']} |")
    lines += ['', 'Zu den offenen Positionen gehoeren Sicherungen, Schalter, Temperaturabschaltung, '
              'Steckverbinder, Kuehlung und Controller. Die CSV zaehlt auch Schaltplananschluesse. '
              'Vier Luefteranschluesse bedeuten zum Beispiel keine Bestellung von vier Lueftern.', '']
    return lines, csv_text(rows), csv_text(distributor)


def validate(data, root=ROOT):
    if data.get('schema_version') != 1:
        raise ValueError('Unsupported catalog schema')
    datetime.date.fromisoformat(data['updated_on'])
    tag = data['affiliate']['amazon_de_tag']
    if not re.fullmatch(r'[a-z0-9-]+-21', tag):
        raise ValueError('Invalid Amazon DE tag')
    categories = [c['id'] for c in data['categories']]
    if len(categories) != len(set(categories)):
        raise ValueError('Duplicate category')
    ids = set()
    for p in data['products']:
        if not re.fullmatch(r'[a-z0-9-]+', p['id']) or p['id'] in ids:
            raise ValueError('Invalid or duplicate product ID')
        ids.add(p['id'])
        if p['category'] not in categories or p['status'] not in STATUS:
            raise ValueError('Unknown category/status')
        if p.get('price_eur') is not None:
            raise ValueError('Catalog does not contain verified price quotes')
        for key in ('name', 'compatibility', 'quantity_note'):
            if not isinstance(p[key], str) or not p[key].strip():
                raise ValueError('Missing product text')
        if not set(p['parts']).issubset(PARTS):
            raise ValueError('Unknown armor part')
        for guide in p['guides']:
            path = (root / guide).resolve()
            if not path.is_relative_to(root.resolve()) or not path.is_file() or path.suffix != '.md':
                raise ValueError('Missing/invalid guide: ' + guide)
        if not p['links']:
            raise ValueError('Product needs a source or search link')
        for link in p['links']:
            u = urlsplit(link['url'])
            if u.scheme != 'https' or not u.hostname or u.username or u.password or u.port not in (None, 443):
                raise ValueError('Unsafe source URL')
            if link['kind'] not in ('manufacturer', 'datasheet', 'search'):
                raise ValueError('Unknown source kind')
            amazon = u.hostname in ('amazon.de', 'www.amazon.de')
            params = parse_qs(u.query)
            if amazon:
                if not link['affiliate'] or link['kind'] != 'search' or u.path != '/s' or params.get('tag') != [tag] or not params.get('k'):
                    raise ValueError('Amazon must be a labelled, tagged search')
            elif link['affiliate'] or 'tag' in params:
                raise ValueError('Affiliate only supported for Amazon DE')
            if link['checked_on']:
                if link['kind'] == 'search':
                    raise ValueError('Search is not a verified offer')
                if datetime.date.fromisoformat(link['checked_on']) > datetime.date.fromisoformat(data['updated_on']):
                    raise ValueError('Source check cannot be in the future')
    validate_electronics(data['electronics'], {p['id']: p for p in data['products']}, root)
    return data

def outputs(data):
    encoded = json.dumps(data, ensure_ascii=True, indent=2).replace('<', '\\u003c')
    js = '// Generated by tools/suit_catalog.py. Edit Materials/ProductCatalog.json.\n'
    js += '(function(root) { var data = ' + encoded + ';\nif (typeof module === "object" && module.exports) module.exports = data;\nelse root.SuitProductData = data;\n})(typeof globalThis !== "undefined" ? globalThis : this);\n'
    lines = ['# Produktkatalog und Einkaufslinks', '', '<!-- Generated by tools/suit_catalog.py; edit Materials/ProductCatalog.json. -->', '',
             '[Interaktiven Produktkatalog oeffnen](../web/products/index.html)', '',
             'Herstellerquellen, technische Auswahlkriterien und Shop-Suchen fuer den konfigurierbaren Aufbau. Kandidaten sind nicht als Gesamtsystem erprobt. Alternativen nicht automatisch gemeinsam bestellen. Mengen sind Planungsangaben; finale CAD-Masse, Schnittstellen und reale Tests bestimmen die Auswahl.', '',
             '**Keine aktuellen Preisangebote:** Preise, Versand, Einfuhrkosten und Verfuegbarkeit im Shop pruefen. Bestehende Budgetbereiche sind Planungswerte. Eine Amazon-Suche bestaetigt weder Artikelidentitaet noch Kompatibilitaet.', '',
             '**Werbung / Affiliate:** ' + data['affiliate']['disclosure'], '',
             'Ein Quelldatum bezeichnet einen geprueften Seiteninhalt, keine Hardwarefreigabe. Ohne Datum steht die erneute Quellenpruefung aus.', '']
    electronics, checklist, distributor = electronics_outputs(data)
    lines.extend(electronics)
    for category in data['categories']:
        lines += ['## ' + category['label'], '', '| Produkt und Status | Auswahl / Menge | Quellen |', '| --- | --- | --- |']
        for p in data['products']:
            if p['category'] != category['id']:
                continue
            links = ' / '.join('[' + l['label'] + '](' + l['url'] + ')' + (' (Quelle: ' + l['checked_on'] + ')' if l['checked_on'] else '') for l in p['links'])
            guides = ' / '.join('[' + Path(g).stem + '](../' + g + ')' for g in p['guides'])
            lines += [f"| **{p['name']}** - {STATUS[p['status']]} | {p['compatibility']} Menge: {p['quantity_note']}. | {links}<br>{guides} |"]
        lines += ['']
    lines += ['## Pflege', '', 'Die zentrale Quelle ist [ProductCatalog.json](ProductCatalog.json). Nach Aenderungen `python tools/suit_catalog.py` im Repository ausfuehren. `--check` erkennt veraltete Ausgaben. Suchlinks bleiben Suchlinks; ungepruefte ASINs und Schaetzpreise werden nicht als Angebote veroeffentlicht.', '', 'Die Merkliste des Webkatalogs ist eine eigene Datei mit unbekannten Preisen (`null`). Sie ist kein Import fuer den Budgetplaner. Verifizierte Angebotspreise separat im Budgetplaner eintragen.', '']
    return {ROOT / 'web/products/catalog.js': js, ROOT / 'Materials/Elektronik-Pruefliste.csv': checklist,
            ROOT / 'Materials/DigiKey-Pruefliste.csv': distributor,
            ROOT / 'Materials/Einkaufsliste-Links.md': '\n'.join(lines).translate(MARKDOWN_ASCII)}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    data = validate(json.loads((ROOT / 'Materials/ProductCatalog.json').read_text()))
    for path, content in outputs(data).items():
        if args.check:
            if not path.exists() or path.read_text() != content:
                raise SystemExit('Stale generated catalog: ' + str(path.relative_to(ROOT)))
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(content)
    print(f"Product catalog OK: {len(data['products'])} entries")

if __name__ == '__main__':
    main()
