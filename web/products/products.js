/* Shared catalog logic: no network requests, no storage, no automatic purchases. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SuitProducts = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const status = {candidate: 'Kandidat', alternative: 'Option / Alternative', specification: 'Produktspezifikation offen'};
  function normalize(s) {
    return String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function escape(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c])); }
  function affiliate(url, tag) {
    try { const u = new URL(url); return u.protocol === 'https:' && !u.username && !u.password && !u.port && ['amazon.de', 'www.amazon.de'].includes(u.hostname) && u.searchParams.getAll('tag').length === 1 && u.searchParams.get('tag') === tag; } catch { return false; }
  }
  function linkHTML(link, tag) {
    let u;
    try { u = new URL(link.url); } catch { return ''; }
    if (u.protocol !== 'https:' || u.username || u.password) return '';
    const ad = affiliate(u.href, tag);
    const label = link.kind === 'search' ? (ad ? 'Amazon-Suche · Affiliate' : 'Shop-Suche') : link.label;
    return '<a href="' + escape(u.href) + '" target="_blank" rel="noopener noreferrer' + (ad ? ' sponsored nofollow' : '') + '">' + escape(label) + ' ↗</a>';
  }
  function filter(data, options = {}) {
    const terms = normalize(options.q || '').trim().split(/\s+/).filter(Boolean);
    return data.products.filter(p => (!options.category || p.category === options.category) &&
      (!options.status || p.status === options.status) && (!options.guide || p.guides.includes(options.guide)) &&
      (!options.part || p.parts.includes(options.part)) && (!options.product || p.id === options.product) &&
      (!options.source || p.links.some(l => options.source === 'direct' ? l.kind !== 'search' : l.kind === 'search')) &&
      terms.every(t => normalize([p.name, p.compatibility, p.category, data.categories.find(c => c.id === p.category)?.label || '', ...p.guides].join(' ')).includes(t)));
  }
  // Match exact electrical parts first. A tagged search is never a verified offer.
  function sourceFor(data, product) {
    const group = data.electronics.groups.find(row => row.product === product.id);
    if (group?.order_code) {
      return {supplier:'DigiKey · nur prüfen', code:group.order_code, url:group.url, check:group.check};
    }
    const search = product.links.find(link => link.kind === 'search' &&
      affiliate(link.url, data.affiliate.amazon_de_tag));
    if (search) return {supplier:'Amazon.de · Affiliate-Suche', url:search.url, code:'', check:''};
    return {supplier:'Bezugsquelle offen', url:'', code:'', check:group?.check || ''};
  }
  function groupedSelection(data, quantities) {
    const groups = new Map();
    for (const item of selection(data, quantities).items) {
      const key = item.source.supplier;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    return groups;
  }
  function selection(data, quantities) {
    const items = [];
    for (const [id, qty] of Object.entries(quantities)) {
      const p = data.products.find(p => p.id === id);
      if (!p || !Number.isSafeInteger(qty) || qty < 1 || qty > 999) throw new Error('Unbekanntes Produkt oder Menge ausserhalb 1 bis 999.');
      items.push({id, name: p.name, qty, price_eur: null, status: p.status, compatibility: p.compatibility, links: p.links, source: sourceFor(data, p)});
    }
    return {schema_version: 1, kind: 'halo_product_selection', catalog_date: data.updated_on, currency: 'EUR', prices: 'unknown_not_quotes', items};
  }
  function importSelection(data, input) {
    if (!input || input.schema_version !== 1 || input.kind !== 'halo_product_selection' || !Array.isArray(input.items) || input.items.length > data.products.length) throw new Error('Keine gueltige Katalog-Merkliste.');
    const quantities = Object.create(null);
    for (const item of input.items) {
      if (!item || typeof item.id !== 'string' || Object.hasOwn(quantities, item.id)) throw new Error('Ungueltige oder doppelte Produktkennung.');
      quantities[item.id] = item.qty;
    }
    selection(data, quantities); // Ignore imported URLs/text/prices; use only trusted catalog data.
    return quantities;
  }
  function csv(list) {
    const cell = v => '"' + String(v ?? '').replace(/^[\s]*[=+@-]/, "'$&").replace(/"/g, '""') + '"';
    const rows = [['ID', 'Produkt', 'Menge', 'Preis EUR (offen)', 'Status', 'Kompatibilitaet', 'Quellen', 'Bezugsweg', 'Artikelnummer', 'Link', 'Prüfpunkt']];
    const items = [...list.items].sort((a,b) => (a.source?.supplier || '').localeCompare(b.source?.supplier || '', 'de'));
    for (const p of items) {
      const sources = p.links.map(l => l.url + (l.affiliate ? ' (Affiliate)' : '')).join(' | ');
      rows.push([p.id, p.name, p.qty, '', status[p.status], p.compatibility, sources,
        p.source?.supplier, p.source?.code, p.source?.url, p.source?.check]);
    }
    return '\uFEFF' + rows.map(row => row.map(cell).join(';')).join('\r\n') + '\r\n';
  }
  return {status, normalize, escape, affiliate, linkHTML, filter, selection, groupedSelection, importSelection, csv};
});
