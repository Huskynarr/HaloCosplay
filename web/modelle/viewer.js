// One viewer at a time. Downloads and stills remain usable without WebGL.
let active;
for (const article of document.querySelectorAll('article')) {
  const box = article.querySelector('.frame');
  const poster = box.querySelector('img');
  const heading = article.querySelector('h3').textContent;
  const button = document.createElement('button');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.hidden = true;
  article.append(status);
  function close() {
    box.replaceChildren(poster);
    button.textContent = '3D ansehen';
    button.setAttribute('aria-label', '3D ansehen · ' + heading);
    button.disabled = false;
    status.hidden = true;
    active = undefined;
  }
  function failed() {
    if (active !== close) return;
    close();
    status.hidden = false;
    status.textContent = '3D-Ansicht nicht verfügbar. Öffne die STEP-Datei im ZIP mit einem CAD-Programm.';
  }
  close();
  article.querySelector('.actions').append(button);
  button.addEventListener('click', async () => {
    if (active === close) return close();
    active?.();
    active = close;
    button.textContent = 'Zum Bild';
    button.setAttribute('aria-label', 'Zum Bild · ' + heading);
    status.hidden = false;
    status.textContent = '3D-Modell wird geladen …';
    try {
      await import('../vendor/model-viewer-3.5.0.min.js');
      if (active !== close) return;
      const model = document.createElement('model-viewer');
      model.setAttribute('alt', heading + ' in Montagelage');
      model.setAttribute('camera-controls', '');
      model.setAttribute('interaction-prompt', 'none');
      model.setAttribute('loading', 'eager');
      model.setAttribute('poster', poster.src);
      model.addEventListener('error', () => { if (model.isConnected) failed(); });
      model.addEventListener('load', () => {
        if (model.isConnected) status.hidden = true;
      });
      model.src = 'dateien/' + article.id + '.glb';
      box.replaceChildren(model);
    } catch { failed(); }
  });
}
