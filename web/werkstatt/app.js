'use strict';
(() => {
  const el = id => document.getElementById(id);
  const links = [...el('tabs').querySelectorAll('a')];
  function route() {
    const current = links.find(a => a.hash === location.hash) || links[0];
    for (const link of links) {
      el(link.hash.slice(1)).hidden = link !== current;
      if (link === current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    if (location.hash === '#erste-platte' && piece.value !== 'open') {
      piece.value = 'open';
      piece.onchange();
    }
    if (location.hash) el('tabs').scrollIntoView();
  }
  window.addEventListener('hashchange', route);
  const format = new Intl.NumberFormat('de-DE',{maximumFractionDigits:2});
  const mm = n => format.format(n) + ' mm';

  const piece = el('piece');
  const sections = [...el('paper').querySelectorAll('[data-piece]')];
  const inputGroup = value => value === 'open' ? 'forearm' : value;
  function selectPiece() {
    el('open-tips').hidden = piece.value !== 'open';
    el('round-tips').hidden = piece.value === 'open';
    for (const section of sections) {
      section.hidden = section.disabled = section.dataset.piece !== inputGroup(piece.value);
    }
  }

  function sheet(v) {
    const [rings, distances] = {
      forearm:[[v.a,v.b],[v.height]],
      arm:[[v.armA,v.armB],[v.armHeight]],
      calf:[[v.calfA,v.calfB,v.calfC],[v.calfLower,v.calfUpper]],
      thigh:[[v.thighA,v.thighB],[v.thighHeight]]
    }[inputGroup(piece.value)];
    const open = piece.value === 'open';
    const pages = open ? openPlate(v.a,v.b,v.height) : patternPages(rings,distances);
    el('preview').replaceChildren();
    el('downloads').replaceChildren();
    el('print-actions').hidden = !pages;
    if (open && !pages) return 'Diese Platte passt nicht auf A4. Prüfe, ob die Umfänge in Millimetern stimmen. Zeichne auf größerem Papier die halben Umfänge als Breiten ein.';
    if (!pages) return 'Die Bahn passt nicht auf A4. Prüfe die Messwerte und verbinde die Ringe auf größerem Papier.';
    const name = piece.selectedOptions[0].textContent;
    for (const [i,panel] of pages.entries()) {
      const {a,b,height,from,to,path,count,y,slant,first} = panel;
      const title = open ? 'Unterarm offen · 1 Platte · A zur Hand, B zum Ellenbogen' : name + ' · ' + from + '–' + to + ' · ' + count + ' gleiche Bahnen · Blatt ' + (i+1) + '/' + pages.length;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 210 297" role="img" aria-label="${title}">
        <rect width="210" height="297" fill="white"/>
        <g fill="#152e3d" font-family="sans-serif" font-size="4">
          <text x="15" y="16" font-weight="bold" font-size="5">${title}</text>
          <text x="15" y="24">${open ? `Breite A ${mm(a/2)} · Breite B ${mm(b/2)} · Länge ${mm(height)}` : `${from} ${mm(a)} · ${to} ${mm(b)} · Abstand ${mm(height)} · ohne Nahtzugabe`}</text>
          <path d="${path}" fill="none" stroke="#132b39" stroke-width=".32"/>
          <path d="M105 ${y}v${slant}" stroke="#526b74" stroke-dasharray="3 2" stroke-width=".25"/>
          <text x="105" y="${y-3}" text-anchor="middle">${first === 'A' ? from : to}</text>
          <text x="105" y="${y+slant+5}" text-anchor="middle">${first === 'A' ? to : from}</text>
          <path d="M15 276v6m0-3h100m0-3v6" stroke="#132b39" stroke-width=".32" fill="none"/>
          <text x="120" y="280">100 mm · A4 bei 100 %</text>
        </g></svg>`;
      el('preview').insertAdjacentHTML('beforeend',svg);
      const button = document.createElement('button');
      button.type = 'button';
      if (!i) button.id = 'save-svg';
      button.textContent = 'SVG ' + from + '–' + to;
      button.onclick = () => download(name + '-' + from + '-' + to + '.svg',svg,'image/svg+xml');
      el('downloads').append(button);
    }
    if (open) return 'Eine Platte. Breite an der Hand ' + mm(v.a/2) + ', am Ellenbogen ' + mm(v.b/2) + ', Länge ' + mm(v.height) + '.';
    return pages[0].count + ' Bahnen je Abschnitt. ' + pages.map(p =>
      p.from + '–' + p.to + ' hat eine Längskante von ' + mm(p.slant) + '.').join(' ');
  }

  const calculators = {
    paper: sheet,
    plates({width,length,pw,pl,count,stock}) {
      const plan = sheets(width,length,pw,pl,count,stock);
      if (!plan) return 'Das Rechteck passt in keiner der beiden Richtungen auf die Platte. Prüfe Teilung oder Plattengröße.';
      return plan.perSheet + ' Stück pro Platte' + (plan.rotate ? ' bei gedrehtem Zuschnitt' : '') +
        '. Platten insgesamt ' + plan.total + ', davon neu zu kaufen ' + plan.buy + '.';
    },
    rolls({weight,samples,stock,unit}) {
      const {need,rolls} = filament(weight,samples,stock,unit);
      return 'Zukauf ' + format.format(need) + ' g. Ganze Rollen zum Bestellen ' + rolls + '.';
    },
    clearance(v) {
      const w = helmet(v.width,v.head,v.left,v.right);
      const d = helmet(v.depth,v.face,v.back,v.front);
      const diff = n => n < 0 ? 'es fehlen ' + mm(-n) : mm(n) + ' übrig';
      return 'Breite – ' + diff(w) + '. Tiefe – ' + diff(d) + '. ' + (Math.min(w,d) <= 0 ?
        'Überarbeite die Innenkontur und prüfe die Polster am Muster.' : 'Prüfe die Abstände am Muster mit aufgesetzter Brille.');
    },
    straps({way,fold,extra,count,stock}) {
      const order = bands(way,fold,extra,count,stock);
      return count + ' × ' + mm(order.cut) + ' ergeben ' + mm(order.total) + '. Für ganze fehlende Bänder brauchst du noch ' + mm(order.buy) + '.';
    },
  };
  const names = Object.keys(calculators);
  const fields = id => [...el(id).querySelectorAll('input')];
  function number(input, raw) {
    if (typeof raw !== 'string' || !/^\d{1,6}$/.test(raw.trim())) return null;
    const min = ['stock','samples','left','right','back','front','fold','extra'].includes(input.name) ? 0 : 1;
    const max = input.form.id === 'paper' ? 1000 : 999999;
    return Number(raw) >= min && Number(raw) <= max ? Number(raw) : null;
  }
  function calculate(id) {
    const values = {};
    for (const input of fields(id)) {
      if (input.matches(':disabled')) continue;
      const value = number(input, input.value);
      if (value === null) {
        input.setCustomValidity(id === 'paper' ? 'Ganze Millimeter von 1 bis 1000 eintragen.' : 'Ganze Zahl im Bereich des Feldes eintragen.');
        input.reportValidity();
        return;
      }
      values[input.name] = value;
    }
    el(id).querySelector('output').value = calculators[id](values);
  }
  piece.onchange = () => {
    selectPiece();
    el('preview').replaceChildren();
    el('print-actions').hidden = true;
    el('paper').querySelector('output').value = 'Bitte neue Werte prüfen und berechnen.';
    calculate('paper');
  };
  selectPiece();
  for (const id of names) {
    const form = el(id);
    for (const field of fields(id)) {
      field.inputMode = 'numeric';
      field.autocomplete = 'off';
    }
    form.addEventListener('input', event => {
      event.target.setCustomValidity('');
      form.querySelector('output').value = 'Werte geändert. Bitte neu berechnen.';
      if (id === 'paper') {
        el('preview').replaceChildren();
        el('print-actions').hidden = true;
      }
    });
    form.addEventListener('submit', event => {event.preventDefault(); calculate(id);});
    calculate(id);
  }

  function download(name, body, type) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([body], {type}));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }
  el('print').onclick = () => window.print();

  const record = el('record');
  const statuses = [...record.elements.status.options].map(opt => opt.value);
  const today = () => {
    const date = new Date();
    record.elements.date.valueAsNumber = Date.UTC(date.getFullYear(),date.getMonth(),date.getDate());
  };
  let entries = [];
  function renderEntries() {
    el('entries').replaceChildren();
    el('progress').textContent = entries.length + ' Einträge im aktuellen Projekt';
    entries.forEach((item,i) => {
      const li = document.createElement('li');
      const h = document.createElement('h3');
      h.textContent = item.part + ' · ' + item.status;
      const p = document.createElement('p');
      p.textContent = [item.date,item.layers,item.notes,
        item.grams && format.format(Number(item.grams)) + ' g',
        item.paid && format.format(Number(item.paid)) + ' €', item.evidence].filter(Boolean).join('\n');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Eintrag entfernen';
      button.onclick = () => {
        if (confirm('Eintrag zu „' + item.part + '“ entfernen?')) {entries.splice(i,1); renderEntries();}
      };
      li.append(h,p,button);
      el('entries').append(li);
    });
  }
  record.onsubmit = event => {
    event.preventDefault();
    const item = Object.fromEntries(new FormData(record));
    for (const key of ['grams','paid']) {
      if (item[key] !== '') item[key] = String(Number(item[key]));
    }
    if (!item.part.trim() || !item.notes.trim()) {
      el('progress').textContent = 'Bitte Teil und Beobachtung ergänzen.';
      return;
    }
    if (entries.length >= 100) {el('progress').textContent = '100 Einträge erreicht. Sichere das Projekt und beginne eine neue Datei.';return;}
    entries.unshift(item);
    record.reset(); today(); renderEntries();
  };
  el('save').onclick = () => {
    const values = {};
    for (const id of names) {
      const invalid = fields(id).find(input => number(input,input.value) === null);
      if (invalid) {
        if (id === 'paper') {
          piece.value = invalid.closest('fieldset').dataset.piece;
          piece.onchange();
        }
        location.hash = el(id).closest('section').id;
        el('message').textContent = 'Bitte zuerst die Angaben im Bereich ' + el(id).closest('section').querySelector('h2').textContent + ' prüfen.';
        return;
      }
      values[id] = Object.fromEntries(fields(id).map(input => [input.name,input.value]));
    }
    download('Halo-Werkstatt.json',JSON.stringify({version:2,piece:piece.value,values,entries},null,2),'application/json');
    el('message').textContent = 'Download mit ' + entries.length + ' Einträgen gestartet.';
  };
  el('load').onchange = async event => {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    try {
      if (file.size > 3000000) throw Error();
      const project = JSON.parse(await file.text());
      if (![1,2].includes(project.version) || !Array.isArray(project.entries) || project.entries.length > 100) throw Error();
      const selected = project.version === 1 ? 'forearm' : project.piece;
      if (!sections.some(section => section.dataset.piece === inputGroup(selected))) throw Error();
      const values = [];
      for (const id of names) for (const input of fields(id)) {
        const legacy = project.version === 1 && id === 'paper' && input.closest('fieldset').dataset.piece !== 'forearm';
        const value = legacy ? input.defaultValue : project.values[id][input.name];
        if (number(input,value) === null) throw Error();
        values.push([input,value]);
      }
      const measurement = (value,decimals) => typeof value === 'string' &&
        (value === '' || (/^\d{1,6}(\.\d+)?$/.test(value) && Number(value) <= 999999 &&
         (value.split('.')[1]?.length || 0) <= decimals));
      const imported = project.entries.map(({part,date,status,layers,notes,grams='',paid='',evidence=''}) => {
        if (typeof evidence !== 'string' || evidence.length > 240 || !measurement(grams,1) || !measurement(paid,2)) throw Error();
        if (![part,date,status,layers,notes].every(v => typeof v === 'string' && v.length <= 1600) ||
          !part.trim() || part.length > 90 || !notes.trim() || !statuses.includes(status) || !/^\d{4}-\d\d-\d\d$/.test(date)) throw Error();
        return {part,date,status,layers,notes,grams,paid,evidence};
      });
      if (!confirm('Aktuelle Rechenwerte und Einträge durch diese Datei ersetzen?')) return;
      for (const [input,value] of values) {input.value = value; input.setCustomValidity('');}
      piece.value = selected; selectPiece();
      names.forEach(calculate);
      entries = imported; renderEntries();
      el('message').textContent = 'Projekt geladen. Einträge im Protokoll: ' + entries.length;
    } catch {el('message').textContent = 'Unpassende Datei. Dein Projekt bleibt unverändert.';}
  };
  today(); renderEntries();
  el('tools').hidden = false;
  route();
})();
