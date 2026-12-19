"""Catalog source integrity and regression checks for generated deliverables."""
import copy
import csv
import importlib.util
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location('suit_catalog', ROOT / 'tools/suit_catalog.py')
catalog = importlib.util.module_from_spec(spec)
spec.loader.exec_module(catalog)

class ProductCatalogTests(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((ROOT / 'Materials/ProductCatalog.json').read_text())

    def test_generated_files_match_and_all_sources_validate(self):
        catalog.validate(self.data)
        for path, content in catalog.outputs(self.data).items():
            self.assertEqual(path.read_text(), content)
            if path.suffix == '.md':
                self.assertTrue(content.isascii())

    def test_electronics_checklist_counts_packages_and_marks_review_only(self):
        path = ROOT / 'Materials/Elektronik-Pruefliste.csv'
        with path.open(encoding='utf-8-sig', newline='') as stream:
            rows = list(csv.DictReader(stream, delimiter=';'))
        self.assertTrue(all(row['Status'] == 'Nur pr\xfcfen' for row in rows))
        self.assertEqual(len([row for row in rows if row['Bezugsquelle'] == 'DigiKey']), 6)
        counts = {row['Herstellercode oder Funktion']: int(row['Anzahl im Plan']) for row in rows}
        self.assertEqual(counts['RGB-Stars'], 4)
        self.assertEqual(counts['LDD-350L'], 6)
        self.assertEqual(counts['10 k\u03a9'], 7)
        self.assertEqual(counts['L\xfcfteranschl\xfcsse'], 4)

    def test_two_supplier_plan_keeps_starter_separate(self):
        plan = self.data['electronics']
        self.assertEqual({row['product'] for row in plan['starter'] if row['selected']}, {'fan', 'fan-guard'})
        with (ROOT / 'Materials/DigiKey-Pruefliste.csv').open(encoding='utf-8-sig', newline='') as stream:
            rows = list(csv.DictReader(stream, delimiter=';'))
        expected = {group['order_code']: len(group['refs']) for group in plan['groups'] if 'order_code' in group}
        self.assertEqual({row['DigiKey-Artikelnummer']: int(row['Menge']) for row in rows}, expected)
        self.assertTrue(all(row['Status'] == 'Nur pr\xfcfen' for row in rows))
        for field, value in [('product', 'fan-guard'), ('product', 'ldd'), ('product', 'buck'),
                             ('product', 'missing'), ('qty', True), ('qty', 0), ('selected', 'yes')]:
            with self.subTest(field=field, value=value):
                data = copy.deepcopy(self.data)
                data['electronics']['starter'][0][field] = value
                with self.assertRaises(ValueError):
                    catalog.validate(data)

    def test_reject_stale_duplicate_or_misleading_review_groups(self):
        for edit in ('revision', 'missing', 'duplicate', 'mismatch', 'tag', 'wrong host', 'wrong count'):
            with self.subTest(edit=edit):
                data = copy.deepcopy(self.data)
                plan = data['electronics']
                row = plan['groups'][0]
                if edit == 'revision':
                    plan['revision'] = 'outdated'
                if edit == 'missing':
                    plan['groups'].pop()
                if edit == 'duplicate':
                    row['refs'].append(row['refs'][0])
                if edit == 'mismatch':
                    row['label'] = 'LDD-350L'
                if edit == 'tag':
                    row['url'] += '?tag=huskynarr-21'
                if edit == 'wrong host':
                    row['url'] = row['url'].replace('digikey.de', 'digikey.de.invalid')
                if edit == 'wrong count':
                    plan['groups'][-1]['refs_per_unit'] = 1
                with self.assertRaises(ValueError):
                    catalog.validate(data)

    def test_duplicate_and_missing_references_rejected(self):
        self.data['products'].append(copy.deepcopy(self.data['products'][0]))
        with self.assertRaises(ValueError): catalog.validate(self.data)
        self.data['products'].pop()
        self.data['products'][0]['guides'] = ['../not-a-guide.md']
        with self.assertRaises(ValueError): catalog.validate(self.data)

    def test_unknown_prices_not_silently_replaced_with_zero(self):
        self.data['products'][0]['price_eur'] = 0
        with self.assertRaises(ValueError): catalog.validate(self.data)

    def test_amazon_search_not_promoted_to_unverified_direct_offer(self):
        link = next(l for p in self.data['products'] for l in p['links'] if l['affiliate'])
        link['url'] = 'https://www.amazon.de/dp/B012345678?tag=huskynarr-21'
        with self.assertRaises(ValueError): catalog.validate(self.data)

    def test_source_dates_and_affiliate_host_checked(self):
        link = next(l for p in self.data['products'] for l in p['links'] if l['affiliate'])
        link['url'] = link['url'].replace('amazon.de', 'amazon.de.example.org')
        with self.assertRaises(ValueError): catalog.validate(self.data)

    def test_all_body_parts_and_major_technical_domains_covered(self):
        self.assertEqual(set().union(*(set(p['parts']) for p in self.data['products'])), catalog.PARTS)
        self.assertEqual({p['category'] for p in self.data['products']}, {c['id'] for c in self.data['categories']})
        self.assertNotIn('amazon.de/dp/', (ROOT / 'web/app.js').read_text())

if __name__ == '__main__':
    unittest.main()
