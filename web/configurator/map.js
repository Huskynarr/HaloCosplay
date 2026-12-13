/* One static drawing and equivalent buttons. Values only flow from the active profile. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const areas = {
    body: ['Körpergröße', 'Maße und Passprobe', 'Mjolnir-Massanpassung'],
    head: ['Kopf', 'Helm und Sichtfeld', 'Mjolnir-Helmintegration'],
    torso: ['Oberkörper', 'Einbau und Luftwege', 'Mjolnir-Einbauplan'],
    arms: ['Arme', 'Maße und Passprobe', 'Mjolnir-Massanpassung'],
    legs: ['Beine', 'Einstieg und Tragesystem', 'Mjolnir-Einstieg'],
    boots: ['Schuhe', 'Schuhe und Passform', 'Shoes']
  };
  let active, result;
  let format;
  const zones = [], rows = [];
  function text(el, str) {
    if (el.textContent !== str) el.textContent = str;
  }
  function edit(key) {
    const input = $('measurements_mm-' + key);
    input.focus({preventScroll:true});
    input.scrollIntoView({block:'center'});
  }
  function select(id) {
    if (active === id) return;
    active = id;
    for (const {key, button, piece, lines} of zones) {
      button.setAttribute('aria-pressed', key === id);
      piece.classList.toggle('selected', key === id);
      lines.forEach(el => el.classList.toggle('selected', key === id));
    }
    const [title, topic, file] = areas[id];
    $('area').textContent = title;
    $('topic').href = '../#' + (id === 'boots' ? 'Materials/Shoes' : 'Documentation/Guides/' + file) + '.md';
    $('topic').textContent = topic + ' ↗';
    $('topic').setAttribute('aria-label', topic + ' (neuer Tab)');
    rows.length = 0;
    $('values').replaceChildren(...result.groups[id].fields.map(({key,label}) => {
      const item = document.createElement('li'), button = document.createElement('button');
      const span = document.createElement('span');
      rows.push(span);
      button.type = 'button';
      button.append(label, span);
      button.onclick = () => edit(key);
      item.append(button);
      return item;
    }));
    details();
  }
  function details() {
    const group = result.groups[active];
    text($('area-state'), areas[active][0] + ' · ' + group.valid + ' erfasst · ' + group.missing + ' offen' + (group.invalid ? ' · ' + group.invalid + ' fehlerhaft' : ''));
    group.fields.forEach(({state,value}, i) => {
      const row = rows[i];
      if (row.className !== state) row.className = state;
      text(row, state === 'valid' ? (format ??= new Intl.NumberFormat('de-DE', {maximumFractionDigits:20})).format(value) + ' mm' : state === 'missing' ? 'offen' : 'prüfen');
    });
    text($('enter'), group.invalid ? 'Fehler prüfen' : group.missing ? 'Maß eintragen' : 'Maße bearbeiten');
  }
  function init() {
    document.querySelectorAll('.zone').forEach(button => {
      const key = button.dataset.zone;
      zones.push({key, button, count:button.querySelector('small'),
        piece:document.querySelector('[data-piece="' + key + '"]'),
        lines:document.querySelectorAll('[data-lead="' + key + '"]')});
      button.onclick = () => select(key);
    });
    $('enter').onclick = () => {
      const {fields, invalid} = result.groups[active];
      edit((fields.find(f => f.state === (invalid ? 'invalid' : 'missing')) || fields[0]).key);
    };
    document.querySelector('.blueprint').addEventListener('click', event => {
      const piece = event.target.closest('[data-piece],[data-lead]');
      if (piece) select(piece.dataset.piece || piece.dataset.lead);
    });
    pathNote();
    window.addEventListener('storage', pathNote);
    window.addEventListener('pageshow', pathNote);
  }
  function pathNote() {
    let path;
    try { path = localStorage.getItem('mfm:variant'); } catch { /* local storage unavailable */ }
    $('path-note').textContent = ['V1','V2','V3'].includes(path)
      ? 'Lesepfad ' + path + ' ist eine historische Referenz. Deine Profiloptionen bleiben unabhängig davon.'
      : 'Lesepfad V4 · Die Auswahl im Handbuch ändert deine Profilwerte nicht.';
  }
  function update(profile, regions, labels) {
    for (const {key,button,piece,count} of zones) {
      const g = regions.groups[key], prev = result?.groups[key];
      if (prev && g.valid === prev.valid && g.invalid === prev.invalid) continue;
      text(count, g.valid + ' / ' + g.total + (g.invalid ? ' !' : ''));
      button.setAttribute('aria-description', g.valid + ' erfasst, ' + g.missing + ' offen, ' + g.invalid + ' fehlerhaft');
      piece.classList.toggle('complete', g.valid === g.total);
    }
    result = regions;
    text($('count-map'), regions.valid + ' von ' + regions.total + ' Maßen erfasst');
    text($('ref'), labels[profile.build.armor_reference]);
    text($('material'), labels[profile.build.material]);
    text($('mode'), labels[profile.build.operating_mode]);
    if (active) details();
    else select('head');
  }
  window.ProfileMap = {init, update};
}());
