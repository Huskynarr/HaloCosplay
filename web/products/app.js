(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const data = window.SuitProductData, lib = window.SuitProducts;
  if (!data || !lib) { $('#count').textContent = 'Katalog konnte nicht geladen werden. Einkaufsliste im Bauhandbuch verwenden.'; return; }
  const esc = lib.escape;
  let quantities = Object.create(null);
  let params = new URLSearchParams(location.search);
  const tag = data.affiliate.amazon_de_tag;
  $('#total').textContent = data.products.length;
  $('#catalog-date').textContent = 'Katalogstand ' + data.updated_on;
  $('#disclosure').textContent = 'Werbung · ' + data.affiliate.disclosure;
  data.categories.forEach(c => { const o = document.createElement('option'); o.value = c.id; o.textContent = c.label; $('#category').append(o); });
  function restoreFilters() {
    $('#search').value = params.get('q') || '';
    ['category', 'status', 'source'].forEach(key => { const select = $('#' + key); select.value = params.get(key) || ''; if (select.selectedIndex < 0) select.value = ''; });
  }
  function options() {
    return {q: $('#search').value, category: $('#category').value, status: $('#status').value, source: $('#source').value, guide: params.get('guide'), part: params.get('part'), product: params.get('product')};
  }
  function render() {
    const opts = options(), matches = lib.filter(data, opts);
    $('#count').textContent = matches.length + ' von ' + data.products.length + ' Einträgen';
    $('#empty').hidden = matches.length !== 0;
    const context = [opts.guide && 'Anleitung: ' + opts.guide, opts.part && 'Rüstungsteil: ' + opts.part, opts.product && 'Produktauswahl: ' + opts.product].filter(Boolean);
    $('#context').hidden = !context.length;
    $('#context').textContent = context.join(' / ') + (context.length ? ' — Alle Einträge über „Filter zurücksetzen“.' : '');
    $('#cards').innerHTML = matches.map(p => '<article class="card' + (quantities[p.id] ? ' chosen' : '') + '" id="product-' + p.id + '"><span class="badge ' + p.status + '">' + esc(lib.status[p.status]) + '</span><h2>' + esc(p.name) + '</h2><p>' + esc(p.compatibility) + '</p><p class="quantity-note">Planungsmenge: ' + esc(p.quantity_note) + '</p><div class="links">' + p.links.map(l => lib.linkHTML(l, tag)).join('') + '</div><p class="verified">' + esc(p.links.filter(l => l.checked_on).map(l => 'Quelle geprüft: ' + l.checked_on).join(' / ') || (p.links.every(l => l.kind === 'search') ? 'Shop-Suche: konkretes Produkt noch auszuwählen.' : 'Quelle hinterlegt; erneute Quellenprüfung offen.')) + '</p><div class="guides">' + p.guides.map(g => '<a href="../index.html#' + esc(g) + '">' + esc(g.split('/').pop().replace('.md', '')) + '</a>').join('') + '</div><button class="add" type="button" data-add="' + p.id + '" aria-pressed="' + Boolean(quantities[p.id]) + '">' + (quantities[p.id] ? 'Aus Merkliste entfernen' : 'Zur Merkliste hinzufügen') + '</button></article>').join('');
  }
  function renderSelection() {
    $('#sample-result').textContent = '';
    const groups = lib.groupedSelection(data, quantities);
    const count = Object.keys(quantities).length;
    $('#selection-count').textContent = count + ' Positionen · Preise offen';
    $('#selection-jump').textContent = 'Zur Merkliste · ' + count;
    $('#selected').innerHTML = Array.from(groups, ([supplier, items]) =>
      '<section class="source-group"><h3>' + esc(supplier) + '</h3>' +
      items.map(p => {
        const link = p.source.url ? lib.linkHTML({url:p.source.url, label:p.source.code || 'Amazon-Suche · Affiliate'}, tag) : '';
        return '<div class="selected-item"><strong>' + esc(p.name) + '</strong>' + link +
          (p.source.check ? '<p class="hint">' + esc(p.source.check) + '</p>' : '') +
          '<div class="selected-row"><label>Menge<input type="number" min="1" max="999" step="1" value="' + p.qty +
          '" data-qty="' + p.id + '" aria-label="Menge ' + esc(p.name) + '"></label><button type="button" data-remove="' +
          p.id + '" aria-label="' + esc(p.name) + ' entfernen">Entfernen</button></div></div>';
      }).join('') + '</section>').join('');
    ['export-json', 'export-csv', 'clear'].forEach(id => { $('#' + id).disabled = !count; });
  }
  // Only explicitly checked starter rows go into the standalone shopping list.
  const starter = data.electronics.starter;
  const starterItems = $('#starter-items');
  starterItems.innerHTML = starter.map(row => {
    const p = data.products.find(product => product.id === row.product);
    return '<div class="starter-item"><label><input type="checkbox" value="' + esc(p.id) + '"' +
      (row.selected ? ' checked' : '') + '><span><strong>' + row.qty + ' × ' + esc(p.name) +
      '</strong><span>' + esc(row.note) + '</span></span></label><div class="starter-links">' +
      p.links.map(link => lib.linkHTML(link, tag)).join('') + '</div></div>';
  }).join('');

  function starterQuantities() {
    const checked = Array.from(starterItems.querySelectorAll('input:checked'), input => input.value);
    return Object.fromEntries(starter.filter(row => checked.includes(row.product)).map(row => [row.product, row.qty]));
  }
  function updateStarter() {
    const count = Object.keys(starterQuantities()).length;
    $('#starter-count').textContent = count ? count + (count === 1 ? ' Position' : ' Positionen') + ' · Amazon.de' : 'Alles vorhanden';
    $('#starter-add').disabled = $('#starter-export').disabled = count === 0;
    $('#sample-result').textContent = '';
  }
  starterItems.addEventListener('change', updateStarter);
  updateStarter();
  $('#starter-add').onclick = () => {
    for (const [id, qty] of Object.entries(starterQuantities())) {
      quantities[id] = Math.max(qty, quantities[id] || 0);
    }
    render();
    renderSelection();
    $('#sample-result').textContent = 'Auswahl übernommen. Bereits vorgemerkte Mengen bleiben erhalten.';
  };
  $('#starter-export').onclick = () => {
    download('HaloCosplay-Startliste.csv', lib.csv(lib.selection(data, starterQuantities())), 'text/csv;charset=utf-8');
  };
  const components = data.electronics.groups.filter(group => group.order_code);
  $('#component-list').innerHTML = components.map(group =>
    '<li><div><strong>' + group.refs.length + ' × ' + esc(group.label) + '</strong><br>' +
    esc(group.check) + '</div>' + lib.linkHTML({url:group.url, label:group.order_code}, tag) + '</li>').join('');
  function syncURL() {
    const opts = options();
    ['q', 'category', 'status', 'source'].forEach(key => opts[key] ? params.set(key, opts[key]) : params.delete(key));
    history.replaceState(null, '', location.pathname + (params.size ? '?' + params.toString() : ''));
    render();
  }
  $('#search').addEventListener('input', syncURL);
  ['category', 'status', 'source'].forEach(id => $('#' + id).addEventListener('change', syncURL));
  $('#reset').onclick = () => { params = new URLSearchParams(); restoreFilters(); syncURL(); };
  window.addEventListener('popstate', () => { params = new URLSearchParams(location.search); restoreFilters(); render(); });
  $('#cards').addEventListener('click', event => {
    const button = event.target.closest('[data-add]'); if (!button) return;
    const id = button.dataset.add;
    if (quantities[id]) delete quantities[id]; else quantities[id] = 1;
    const added = Boolean(quantities[id]);
    button.setAttribute('aria-pressed',String(added));
    button.textContent = added ? 'Aus Merkliste entfernen' : 'Zur Merkliste hinzufügen';
    button.closest('.card').classList.toggle('chosen',added);
    renderSelection();
  });
  $('#selected').addEventListener('click', event => { const button = event.target.closest('[data-remove]'); if (button) { delete quantities[button.dataset.remove]; renderSelection(); render(); $('#selection-title').setAttribute('tabindex', '-1'); $('#selection-title').focus({preventScroll:true}); } });
  $('#selected').addEventListener('change', event => {
    const input = event.target.closest('[data-qty]'); if (!input) return;
    const value = Number(input.value);
    if (!Number.isInteger(value) || value < 1 || value > 999) { input.value = quantities[input.dataset.qty]; $('#message').textContent = 'Menge muss eine ganze Zahl von 1 bis 999 sein.'; return; }
    quantities[input.dataset.qty] = value; $('#message').textContent = '';
  });
  function download(name, content, type) {
    const url = URL.createObjectURL(new Blob([content], {type}));
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  $('#export-json').onclick = () => download('HaloCosplay-Einkaufsmerkliste.json', JSON.stringify(lib.selection(data, quantities), null, 2) + '\n', 'application/json');
  $('#export-csv').onclick = () => download('HaloCosplay-Einkaufsmerkliste.csv', lib.csv(lib.selection(data, quantities)), 'text/csv;charset=utf-8');
  $('#clear').onclick = () => { quantities = Object.create(null); render(); renderSelection(); $('#message').textContent = 'Auswahl geleert.'; };
  $('#import').onclick = () => $('#file').click();
  $('#file').onchange = async event => {
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 1000000) throw new Error('Datei zu gross (maximal 1 MB).');
      const imported = JSON.parse(await file.text());
      const next = lib.importSelection(data, imported);
      quantities = next; render(); renderSelection();
      $('#message').textContent = 'Merkliste importiert. Produktinformationen stammen aus dem aktuellen Katalog.';
    } catch (error) { $('#message').textContent = 'Import fehlgeschlagen: ' + error.message; }
    finally { event.target.value = ''; }
  };
  restoreFilters(); render(); renderSelection();
  // Handbuch links should open the requested items, even on a narrow screen.
  if (!location.hash && ['product', 'guide', 'part'].some(key => params.get(key))) {
    $('#context').scrollIntoView();
  }
})();
