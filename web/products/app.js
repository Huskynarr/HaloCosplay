(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const data = window.SuitProductData, lib = window.SuitProducts;
  if (!data || !lib) return; // Static guide and downloads remain available.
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
  let countTimer;
  function render(typing = false) {
    const opts = options(), matches = lib.filter(data, opts);
    const count = matches.length + ' von ' + data.products.length + ' Einträgen';
    const announce = () => { if ($('#count').textContent !== count) $('#count').textContent = count; };
    clearTimeout(countTimer);
    if (typing) countTimer = setTimeout(announce, 250);
    else announce();
    $('#empty').hidden = matches.length !== 0;
    const context = [opts.guide && 'Anleitung: ' + opts.guide, opts.part && 'Rüstungsteil: ' + opts.part, opts.product && 'Produktauswahl: ' + opts.product].filter(Boolean);
    $('#context').hidden = !context.length;
    $('#context').textContent = context.join(' / ') + (context.length ? ' — Alle Einträge über „Filter zurücksetzen“.' : '');
    $('#cards').innerHTML = matches.map(p => {
      const sources = p.links.filter(l => l.checked_on).map(l => 'Quelle geprüft am ' + l.checked_on);
      const note = sources.join(' / ') || (p.links.every(l => l.kind === 'search')
        ? 'Wähle die genaue Variante im Shop aus.' : 'Eine erneute Quellenprüfung steht aus.');
      return '<article class="card" id="product-' + p.id + '">' +
        '<span class="badge ' + p.status + '">' + esc(lib.status[p.status]) + '</span>' +
        '<h2 id="name-' + p.id + '">' + esc(p.name) + '</h2><p>' + esc(p.compatibility) + '</p>' +
        '<p class="quantity-note">Planungsmenge ' + esc(p.quantity_note) + '</p>' +
        '<div class="links">' + p.links.map(l => lib.linkHTML(l, tag)).join('') + '</div>' +
        '<p class="verified">' + esc(note) + '</p><div class="guides">' +
        p.guides.map(g => '<a href="../index.html#' + esc(g) + '">' + esc(g.split('/').pop().replace('.md', '')) + '</a>').join('') +
        '</div><button class="add" type="button" data-add="' + p.id + '" aria-describedby="name-' + p.id + '"></button></article>';
    }).join('');
    updateCardButtons();
  }
  function updateCardButtons() {
    for (const button of $('#cards').querySelectorAll('[data-add]')) {
      const added = Boolean(quantities[button.dataset.add]);
      const card = button.closest('.card');
      if (button.textContent && card.classList.contains('chosen') === added) continue;
      card.classList.toggle('chosen', added);
      button.textContent = added ? 'Aus Merkliste entfernen' : 'Zur Merkliste hinzufügen';
    }
  }
  function clearStarterResult() {
    $('#sample-result').textContent = '';
    $('#review-selection').hidden = true;
  }
  function renderSelection({replace = false} = {}) {
    clearStarterResult();
    updateCardButtons();
    // Keep incomplete edits when another item changes, never across a file import.
    const drafts = replace ? [] : $('#selected').querySelectorAll('input:invalid');
    const groups = lib.groupedSelection(data, quantities);
    const count = Object.keys(quantities).length;
    $('#selection-count').textContent = count + (count === 1 ? ' Position' : ' Positionen') + ' · Preise offen';
    $('#selection-jump').textContent = 'Zur Merkliste · ' + count;
    $('#selected').innerHTML = Array.from(groups, ([supplier, items]) =>
      '<section class="source-group"><h3>' + esc(supplier) + '</h3>' +
      items.map(p => {
        const link = p.source.url ? lib.linkHTML({url:p.source.url, label:p.source.code || 'Amazon-Suche · Affiliate'}, tag) : '';
        return '<div class="selected-item"><strong>' + esc(p.name) + '</strong>' + link +
          (p.source.check ? '<p class="hint">' + esc(p.source.check) + '</p>' : '') +
          '<div class="selected-row"><label for="qty-' + p.id + '">Menge' +
          '<input id="qty-' + p.id + '" type="number" inputmode="numeric" min="1" max="999" step="1" required value="' + p.qty +
          '" data-qty="' + p.id + '" aria-label="Menge für ' + esc(p.name) + '" aria-describedby="error-' + p.id + '"></label>' +
          '<button type="button" data-remove="' + p.id + '" aria-label="Entfernen – ' + esc(p.name) + '">Entfernen</button></div>' +
          '<p class="quantity-error" role="status" id="error-' + p.id + '"></p></div>';
      }).join('') + '</section>').join('');
    for (const input of drafts) {
      const next = document.getElementById(input.id);
      if (next) next.closest('.selected-item').replaceWith(input.closest('.selected-item'));
    }
    ['export-json', 'export-csv', 'clear'].forEach(id => { $('#' + id).disabled = !count; });
  }
  // Only explicitly checked starter rows go into the standalone shopping list.
  const starter = data.electronics.starter;
  const starterItems = $('#starter-items');
  starterItems.innerHTML = starter.map(row => {
    const p = data.products.find(product => product.id === row.product);
    return '<div class="starter-item"><label for="starter-' + p.id + '"><input id="starter-' + p.id + '" type="checkbox" value="' + esc(p.id) + '"' +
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
    clearStarterResult();
  }
  starterItems.addEventListener('change', updateStarter);
  updateStarter();
  $('#starter-add').onclick = () => {
    for (const [id, qty] of Object.entries(starterQuantities())) {
      quantities[id] = Math.max(qty, quantities[id] || 0);
    }
    renderSelection();
    $('#review-selection').hidden = false;
    $('#sample-result').textContent = 'Auswahl übernommen. Bereits vorgemerkte Mengen bleiben erhalten.';
  };
  $('#starter-export').onclick = () => {
    download('HaloCosplay-Startliste.csv', lib.csv(lib.selection(data, starterQuantities())), 'text/csv;charset=utf-8');
  };
  const components = data.electronics.groups.filter(group => group.order_code);
  $('#component-list').innerHTML = components.map(group =>
    '<li><div><strong>' + group.refs.length + ' × ' + esc(group.label) + '</strong><br>' +
    esc(group.check) + '</div>' + lib.linkHTML({url:group.url, label:group.order_code}, tag) + '</li>').join('');
  function syncURL(event) {
    const opts = options();
    ['q', 'category', 'status', 'source'].forEach(key => opts[key] ? params.set(key, opts[key]) : params.delete(key));
    history.replaceState(null, '', location.pathname + (params.size ? '?' + params.toString() : ''));
    render(event?.type === 'input');
  }
  $('#search').addEventListener('input', syncURL);
  ['category', 'status', 'source'].forEach(id => $('#' + id).addEventListener('change', syncURL));
  $('#reset').onclick = () => { params = new URLSearchParams(); restoreFilters(); syncURL(); };
  window.addEventListener('popstate', () => { params = new URLSearchParams(location.search); restoreFilters(); render(); });
  $('#cards').addEventListener('click', event => {
    const button = event.target.closest('[data-add]'); if (!button) return;
    const id = button.dataset.add;
    if (quantities[id]) delete quantities[id]; else quantities[id] = 1;
    renderSelection();
  });
  const selected = $('#selected');
  selected.addEventListener('click', event => {
    const button = event.target.closest('[data-remove]');
    if (!button) return;
    const index = Array.from(selected.querySelectorAll('[data-remove]')).indexOf(button);
    delete quantities[button.dataset.remove];
    renderSelection();
    const remaining = selected.querySelectorAll('[data-remove]');
    (remaining[index] || remaining[index - 1] || $('#selection-title')).focus();
  });
  function showQuantityError(input) {
    const error = document.getElementById('error-' + input.dataset.qty);
    if (input.validity.valid) {
      input.removeAttribute('aria-invalid');
      error.textContent = '';
    } else if (!input.hasAttribute('aria-invalid')) {
      input.setAttribute('aria-invalid', 'true');
      error.textContent = 'Gib eine ganze Zahl von 1 bis 999 ein.';
    }
  }
  selected.addEventListener('input', event => {
    const input = event.target.closest('[data-qty]');
    if (!input || !input.validity.valid) return;
    quantities[input.dataset.qty] = input.valueAsNumber;
    showQuantityError(input);
  });
  selected.addEventListener('focusout', event => {
    if (event.target.matches('[data-qty]')) showQuantityError(event.target);
  });
  function exportSelection(format) {
    const invalid = selected.querySelector('input:invalid');
    if (invalid) {
      showQuantityError(invalid);
      invalid.focus();
      return;
    }
    const list = lib.selection(data, quantities);
    if (format === 'csv') download('HaloCosplay-Einkaufsmerkliste.csv', lib.csv(list), 'text/csv;charset=utf-8');
    else download('HaloCosplay-Einkaufsmerkliste.json', JSON.stringify(list, null, 2) + '\n', 'application/json');
  }
  function download(name, content, type) {
    const url = URL.createObjectURL(new Blob([content], {type}));
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  $('#export-json').onclick = () => exportSelection('json');
  $('#export-csv').onclick = () => exportSelection('csv');
  $('#clear').onclick = () => {
    quantities = Object.create(null);
    renderSelection();
    $('#selection-title').focus();
    $('#message').textContent = 'Auswahl geleert.';
  };
  $('#import').onclick = () => $('#file').click();
  $('#file').onchange = async event => {
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 1000000) throw new Error('Datei zu gross (maximal 1 MB).');
      const imported = JSON.parse(await file.text());
      const next = lib.importSelection(data, imported);
      quantities = next; renderSelection({replace: true});
      $('#message').textContent = 'Merkliste importiert. Produktinformationen stammen aus dem aktuellen Katalog.';
    } catch (error) { $('#message').textContent = 'Import fehlgeschlagen: ' + error.message; }
    finally { event.target.value = ''; }
  };
  restoreFilters();
  render();
  renderSelection();
  document.querySelectorAll('[data-interactive]').forEach(element => { element.hidden = false; });
  $('#catalog-fallback').hidden = true;
  // Handbuch links should open the requested items, even on a narrow screen.
  if (!location.hash && ['product', 'guide', 'part'].some(key => params.get(key))) {
    $('#context').scrollIntoView();
  }
})();
