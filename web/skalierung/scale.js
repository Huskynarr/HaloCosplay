'use strict';

// Parse once to hundredths of a millimetre. Integer ratios keep exact tenths
// of a percent (e.g. 99 / 90) from rounding up by another slicer step.
function measure(raw) {
  const match = /^(\d{1,4})(?:[,.](\d{1,2}))?$/.exec(raw.trim());
  if (!match || Number(match[1]) < 1) return null;
  return Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0'));
}

function compare({w, d, l, tw, td, tl}) {
  const width = tw * d, depth = td * w;
  const step = Math.max(Math.ceil(tw * 1000 / w), Math.ceil(td * 1000 / d));
  return {
    percent: step / 10,
    limiting: width === depth ? 'both' : width > depth ? 'width' : 'depth',
    scaled: [w, d, l].map(mm => mm * step / 100000),
    target: [tw, td, tl].map(mm => mm / 100),
    remaining: (tl * 1000 - l * step) / 100000,
    feasible: tw * l <= tl * w && td * l <= tl * d,
  };
}

function init() {
  const byId = id => document.getElementById(id);
  const form = document.querySelector('form');
  const inputs = Array.from(form.querySelectorAll('input'));
  const format = new Intl.NumberFormat('de-DE', {maximumFractionDigits: 2});
  const mm = n => (n > 0 && n < 0.01 ? 'unter 0,01' : format.format(n)) + ' mm';

  function draw(result) {
    const labels = ['Innenbreite', 'Innentiefe', 'Länge'];
    const chart = byId('chart');
    chart.replaceChildren();
    const max = Math.max(...result.scaled, ...result.target);
    for (const [i, value] of result.scaled.entries()) {
      const row = document.createElement('div');
      row.textContent = labels[i];
      const numbers = document.createElement('strong');
      numbers.textContent = mm(value) + (i === 2 ? ' · max. ' : ' · min. ') + mm(result.target[i]);
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('aria-hidden', 'true');
      const bar = document.createElementNS(svg.namespaceURI, 'rect');
      bar.setAttribute('width', 99 * value / max + '%');
      bar.setAttribute('y', '30%');
      bar.setAttribute('height', '40%');
      const line = document.createElementNS(svg.namespaceURI, 'line');
      for (const attr of ['x1', 'x2']) line.setAttribute(attr, 99 * result.target[i] / max + '%');
      line.setAttribute('y2', '100%');
      svg.append(bar, line);
      if (i === 2 && result.remaining < 0) row.classList.add('over');
      row.append(numbers, svg);
      chart.append(row);
    }
  }

  function show() {
    const invalid = inputs.filter(input => measure(input.value) === null);
    for (const field of invalid) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', 'error');
    }
    byId('error').hidden = !invalid.length;
    byId('result').hidden = !!invalid.length;
    byId('prompt').hidden = !invalid.length;
    if (invalid.length) {
      invalid[0].focus();
      return false;
    }
    const result = compare(Object.fromEntries(inputs.map(input => [input.name, measure(input.value)])));
    byId('factor').textContent = format.format(result.percent) + ' %';
    byId('reason').textContent = {
      width: 'Die Breite bestimmt den Maßstab.',
      depth: 'Die Tiefe bestimmt den Maßstab.',
      both: 'Breite und Tiefe brauchen denselben Maßstab.',
    }[result.limiting];
    draw(result);
    const decision = byId('decision');
    decision.classList.toggle('over', result.remaining < 0);
    if (result.remaining < 0) {
      decision.textContent = 'Die Schiene ist um ' + mm(-result.remaining) + ' zu lang. ' +
        (result.feasible ? 'Erst das Aufrunden erzeugt den Überstand. Prüfe eine feinere Skalierung im Slicer.'
          : 'Kleiner skalieren würde die Öffnung verengen. Markiere am Papier, wo du die Kante kürzen kannst.');
    } else {
      decision.textContent = (result.remaining === 0 ? 'Die Kante erreicht genau deine Längengrenze.'
        : 'Bis zur Längengrenze bleiben ' + mm(result.remaining) + '.') +
        ' Prüfe Handdurchlass und Armbeuge am Muster.';
    }
    return true;
  }

  function clearError(field) {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }
  form.noValidate = true;
  form.addEventListener('input', event => {
    clearError(event.target);
    byId('error').hidden = !form.querySelector('[aria-invalid]');
    byId('result').hidden = true;
    byId('prompt').hidden = false;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (show()) byId('comparison').focus();
  });
  form.addEventListener('reset', () => {
    inputs.forEach(clearError);
    requestAnimationFrame(show);
  });
  byId('calculator').hidden = false;
  show();
}

if (typeof module === 'object' && module.exports) module.exports = {measure, compare};
else init();
