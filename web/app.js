/* MJOLNIR Field Manual - client-side app.
 * Fetches the repo's markdown at runtime and renders it with progress
 * tracking in LocalStorage. The markdown files stay the source of truth. */
(function () {
  "use strict";

  var ROOT = "../"; // app in /web/, markdown at repo root
  var NS = "mfm:";
  var VARIANTS = ["V4", "V1", "V2", "V3"];
  var PARTS = "ruestungsteile";
  var COSPLAY = "cosplay-guides"; // sentinel hash for the official 343 cosplay guide PDFs
  var CORTANA = "cortana-viewer"; // sentinel hash for the Web-BLE chip viewer

  // ---- LocalStorage (namespaced) ----
  var store = {
    get: function (k) { try { return localStorage.getItem(NS + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(NS + k, v); } catch (e) {} },
    reset: function () {
      try {
        var rm = [];
        for (var i = 0; i < localStorage.length; i++) { var key = localStorage.key(i); if (key && key.indexOf(NS) === 0) rm.push(key); }
        rm.forEach(function (k) { localStorage.removeItem(k); });
      } catch (e) {}
    }
  };

  // ---- state ----
  var variant = store.get("variant");
  if (VARIANTS.indexOf(variant) < 0) variant = "V4";
  var currentFile = "", docEl;

  function jr() { return CONTENT.journeys[variant]; }
  function steps() { return jr().steps; }

  // ---- helpers ----
  function $(sel) { return document.querySelector(sel); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var G = window.SuitGuide;
  // Markdown is repository content, but it is still rendered as untrusted
  // input: parse, then sanitize, and fail closed if the sanitizer is missing.
  const byFile = new Map(ARTICLES.map(article => [article.file, article]));
  function renderMarkdown(md, file) {
    // Limit this normalization to raw HTML tokens, keeping code examples intact.
    // Avoid inline-handler CSP warnings at parse time. DOMPurify still validates
    // the entire output and drops data attributes (guide.js).
    const renderer = new marked.Renderer();
    if (byFile.has(file) || file === 'Materials/ShoppingList.md') renderer.text = guideText;
    renderer.html = raw => {
      // Preserve old section links as inert fragments through sanitization.
      const alias = /^<a name="([a-z0-9-]+)">$/.exec(raw);
      if (alias) return '<a href="#' + alias[1] + '">';
      return raw.replace(/(\s)on([a-z]+)(?=\s*=)/gi, '$1data-ignored-$2');
    };
    return G.sanitize(window.DOMPurify, marked.parse(md, {renderer}));
  }
  function hashStr(s) { var h = 0, i; for (i = 0; i < s.length; i++) { h = (h << 5) - h + s.charCodeAt(i); h |= 0; } return Math.abs(h).toString(36); }
  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.style.display = "block";
    clearTimeout(toastT); toastT = setTimeout(function () { t.style.display = "none"; }, 1800);
  }

  // ---- journey + progress ----
  function journeyIndex(file) { var s = steps(); for (var i = 0; i < s.length; i++) { if (s[i].file === file) return i; } return -1; }
  function progress() {
    var s = steps(), d = 0;
    s.forEach(function (j) { if (store.get("done:" + j.file) === "1") d++; });
    return { d: d, total: s.length, pct: s.length ? Math.round((d / s.length) * 100) : 0 };
  }
  function renderProgress() {
    var p = progress();
    $('#read-count').textContent = p.d + ' von ' + p.total + ' gelesen';
    $('#progress-pct').textContent = p.pct + ' %';
    $('#progress-bar').value = p.pct;
  }

  var home, library = false, initialTitle, mobile, request;
  function navLink(item, num) {
    var a = document.createElement('a');
    var pages = {'profile-configurator':'configurator/', 'budget-planner':'budget/', 'product-catalog':'products/'};
    const article = byFile.get(item.file);
    if (article) {
      a.href = 'anleitungen/' + article.slug + '/';
      a.dataset.guide = item.file;
    } else a.href = pages[item.file] || '#' + item.file;
    a.className = 'navlink';
    a.setAttribute('data-file', item.file);
    if (num) a.setAttribute('data-step',String(num).padStart(2,'0'));
    a.textContent = item.title;
    return a;
  }
  function buildNav() {
    var nav = $('#nav');
    nav.replaceChildren();
    $('#path-mode').setAttribute('aria-pressed',String(!library));
    $('#library-mode').setAttribute('aria-pressed',String(library));
    $('#path-select').value = variant;
    if (library) {
      CONTENT.categories.forEach(function (category) {
        var section = document.createElement('details'), summary = document.createElement('summary');
        summary.textContent = category.name;
        section.append(summary);
        category.items.forEach(function(item) { section.append(navLink(item,0)); });
        nav.append(section);
      });
    } else {
      steps().forEach(function (item,index) { nav.append(navLink(item,index+1)); });
    }
    markDone();
    setActive(currentFile);
    applySearch();
  }
  function markDone() {
    document.querySelectorAll('#nav .navlink').forEach(function (link) {
      var read = store.get('done:' + link.dataset.file) === '1';
      link.classList.toggle('done',read);
      if (read) link.setAttribute('aria-label',link.textContent + ', gelesen');
      else link.removeAttribute('aria-label');
    });
  }
  function setActive(file) {
    document.querySelectorAll('#nav .navlink').forEach(function (a) {
      if (a.dataset.file === file) {
        a.setAttribute('aria-current','page');
        if (a.closest('details')) a.closest('details').open = true;
      } else a.removeAttribute('aria-current');
    });
  }
  function choosePath(value) {
    if (!VARIANTS.includes(value)) return;
    variant = value;
    store.set('variant',value);
    library = false;
    buildNav();
    renderProgress();
    updateJourneyFoot(currentFile);
    renderHome();
    toast(jr().label + ' ausgewählt');
  }

  // Search across all paths. Keep only inert text and build in small batches.
  var searchIndex, indexing, searchTimer;

  function collectSearchFiles() {
    var seen = {}, list = [];
    function add(file, title, sub) {
      if (!file || seen[file] || !/\.md$/i.test(file)) return;
      seen[file] = 1; list.push({ file: file, title: title || "", sub: sub || "", text: "" });
    }
    VARIANTS.forEach(function (v) {
      CONTENT.journeys[v].steps.forEach(function (s) { add(s.file, s.title, s.sub); });
    });
    CONTENT.categories.forEach(function (cat) {
      cat.items.forEach(function (it) {
        if (it.file === PARTS || it.file === COSPLAY) return; // sentinels, no .md
        add(it.file, it.title, it.sub);
      });
    });
    return list;
  }

  function normalized(s) {
    return s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
  }
  async function indexGuides() {
    const files = collectSearchFiles();
    let missed = 0;
    for (let i=0; i<files.length; i+=4) {
      await Promise.all(files.slice(i,i+4).map(async entry => {
        try {
          const response = await fetch(ROOT + entry.file,{cache:'force-cache'});
          if (!response.ok) throw Error();
          const source = await response.text();
          const template = document.createElement('template');
          template.innerHTML = renderMarkdown(source, entry.file);
          entry.text = template.content.textContent.replace(/\s+/g,' ').trim();
        } catch { missed++; }
      }));
      if (window.scheduler?.yield) await window.scheduler.yield();
      else await new Promise(resolve => setTimeout(resolve,0));
    }
    searchIndex = files;
    indexing = null;
    applySearch();
    if (missed && $('#search').value.trim().length >= 2) $('#search-status').textContent += ' · ' + missed + ' nicht verfügbar';
  }
  function applySearch() {
    const query = normalized($('#search').value.trim());
    const results = $('#search-ov'), status = $('#search-status'), open = query.length >= 2;
    results.hidden = !open;
    $('#nav').hidden = open;
    $('.sections').hidden = open;
    $('#trail').hidden = open || library;
    $('#reset-btn').hidden = open;
    results.replaceChildren();
    clearTimeout(searchTimer);
    if (!open) { status.textContent = query ? 'Noch ein Zeichen eingeben' : ''; return; }
    if (!searchIndex) {
      status.textContent = 'Durchsuche das Handbuch …';
      if (!indexing) searchTimer = setTimeout(() => { indexing = indexGuides(); },130);
      return;
    }
    const hits = [];
    for (const entry of searchIndex) {
      const index = normalized(entry.text).indexOf(query);
      const score = (normalized(entry.title).includes(query) ? 4 : 0) +
        (normalized(entry.sub).includes(query) ? 2 : 0) + (index >= 0 ? 1 : 0);
      if (score) hits.push({entry,index,score});
    }
    hits.sort((a,b) => b.score-a.score);
    status.textContent = hits.length ? hits.length + ' Treffer' : 'Keine Treffer. Versuche einen kürzeren Begriff.';
    for (const {entry,index} of hits) {
      const link = navLink(entry,0);
      link.className = 'sov-row';
      if (index >= 0) {
        const snippet = document.createElement('span');
        snippet.textContent = (index > 35 ? '… ' : '') + entry.text.slice(Math.max(index-35,0),index+query.length+60) + ' …';
        link.append(snippet);
      }
      results.append(link);
    }
  }
  function clearSearch() {
    $('#search').value = '';
    applySearch();
  }

  // ---- rendering ----
  function headingId(anchor) { return "h-" + anchor; } // prefix: headings must not shadow page ids like #search
  function scrollToAnchor(anchor) {
    var target = anchor ? document.getElementById(headingId(anchor)) : null;
    if (!target || !docEl.contains(target)) return false;
    target.scrollIntoView();
    target.setAttribute("tabindex", "-1");
    try { target.focus({ preventScroll: true }); } catch (e) {}
    return true;
  }
  function postProcess(root, file) {
    const article = byFile.get(file);
    var heads = root.querySelectorAll("h1, h2, h3, h4, h5, h6");
    var ids = G.headingIds(Array.prototype.map.call(heads, function (h) { return h.textContent; }));
    Array.prototype.forEach.call(heads, function (h, i) { if (ids[i]) h.id = headingId(ids[i]); });
    if (article && root.querySelector('h1')) root.querySelector('h1').textContent = article.title;
    root.querySelectorAll("a[href]").forEach(function (a) {
      var link = G.rewriteLink(a.getAttribute("href"), file, G.topDirs);
      if (link.kind === 'anchor' && link.anchor && !a.hasChildNodes() && !ids.includes(link.anchor)) {
        const marker = document.createElement('span');
        marker.id = headingId(link.anchor);
        ids.push(link.anchor);
        a.replaceWith(marker);
      } else if (link.kind === "external") {
        a.target = "_blank"; a.rel = "noopener noreferrer";
        if (window.SuitProducts && window.SuitProductData && SuitProducts.affiliate(link.href, SuitProductData.affiliate.amazon_de_tag)) {
          a.rel += " sponsored nofollow";
          if (!/affiliate/i.test(a.textContent)) a.appendChild(document.createTextNode(" (Affiliate)"));
        }
      } else if (link.kind === "anchor" || link.kind === "doc") {
        // "#File.md#section" keeps section links shareable; route() scrolls.
        a.setAttribute("href", link.href);
        a.removeAttribute("target");
      } else if (link.kind === "asset") {
        a.setAttribute("href", ROOT + link.path); a.target = "_blank"; a.rel = "noopener";
      } else {
        a.removeAttribute("href");
      }
    });
    root.querySelectorAll('pre, table').forEach(node => {
      const wrap = document.createElement('div');
      wrap.className = 'scrollable';
      node.before(wrap); wrap.append(node);
      if (node.tagName === 'TABLE') node.querySelectorAll('thead th').forEach(cell => cell.scope = 'col');
      wrap.tabIndex = 0;
      wrap.setAttribute('role','region');
      wrap.setAttribute('aria-label',node.tagName === 'TABLE' ? 'Tabelle, bei Bedarf seitlich scrollen' : 'Code, bei Bedarf seitlich scrollen');
    });
    root.querySelectorAll("img[src]").forEach(function (img) {
      var src = img.getAttribute("src");
      if (/^data:/i.test(src)) { if (!/^data:image\/(png|jpeg|gif|webp);/i.test(src)) img.remove(); }
      else if (/^https?:/i.test(src)) { img.remove(); return; }
      else {
        var asset = G.rewriteLink(src, file, G.topDirs);
        if (asset.kind === "asset") img.setAttribute("src", ROOT + asset.path); else { img.remove(); return; }
      }
      if (img.getAttribute("src")?.includes("/Skizzen/")) {
        img.width = 800;
        img.height = 440;
        img.alt = guideText(img.alt);
      }
      img.setAttribute("loading", "lazy");
      img.setAttribute("decoding", "async");
      if (!img.getAttribute("alt")) img.setAttribute("alt", "");
    });
    root.querySelectorAll('input[type="checkbox"]').forEach(function (cb, i) {
      cb.disabled = false;
      cb.setAttribute("aria-label", cb.closest("li")?.textContent.trim().slice(0,120) || "Aufgabe " + (i+1));
      // Edited lists used to store unrelated tasks at the same numeric position.
      const revised = article && cb.closest("li");
      var key = "task:" + file + ":" + (revised ? hashStr(revised.textContent.trim()) : i);
      cb.checked = store.get(key) === "1";
      cb.addEventListener("change", function () { store.set(key, cb.checked ? "1" : "0"); });
    });
    if (typeof SHOPPING_FILES !== "undefined" && SHOPPING_FILES.has(file)) {
      root.querySelectorAll("table").forEach(function (tbl, ti) {
        var hr = tbl.querySelector("thead tr");
        if (hr) { var th = document.createElement("th"); th.textContent = "HABE"; hr.insertBefore(th, hr.firstChild); }
        tbl.querySelectorAll("tbody tr").forEach(function (tr) {
          var key = "buy:" + file + ":" + ti + ":" + hashStr(tr.textContent.trim());
          var td = document.createElement("td"); td.style.textAlign = "center";
          var cb = document.createElement("input"); cb.type = "checkbox";
          cb.setAttribute("aria-label", "Vorhanden: " + (tr.cells[0]?.textContent.trim() || "Eintrag"));
          cb.checked = store.get(key) === "1"; if (cb.checked) tr.classList.add("bought");
          cb.addEventListener("change", function () { store.set(key, cb.checked ? "1" : "0"); tr.classList.toggle("bought", cb.checked); });
          td.appendChild(cb); tr.insertBefore(td, tr.firstChild);
        });
      });
    }
  }

  function renderHome() {
    const p = progress(), finished = p.d === p.total;
    const i = finished ? 0 : steps().findIndex(s => store.get('done:' + s.file) !== '1');
    const next = steps()[i], start = home.querySelector('#start-journey');
    home.querySelectorAll('[data-v]').forEach(button => button.setAttribute('aria-pressed',String(variant === button.dataset.v)));
    home.querySelector('#step-label').textContent = jr().label + ' · ' + (finished ? 'Alle Kapitel gelesen' : 'Kapitel ' + (i+1) + ' von ' + p.total);
    home.querySelector('#step-title').textContent = next.title;
    home.querySelector('#path-info').textContent = jr().tag;
    start.href = '#' + next.file;
    start.querySelector('span').textContent = finished ? 'Erneut lesen' : p.d ? 'Weiterlesen' : 'Pfad starten';
  }
  function welcome() {
    currentFile = '';
    setActive('');
    closeNav();
    $('#journey-foot').style.display = 'none';
    if (!docEl.contains(home)) docEl.replaceChildren(home);
    docEl.removeAttribute('data-loaded');
    docEl.classList.add('home');
    $('#breadcrumb').hidden = true;
    document.title = initialTitle;
    $('meta[name="description"]').content = $('meta[property="og:description"]').content;
    renderHome();
    window.scrollTo(0,0);
  }
  function showTitle() {
    const title = docEl.querySelector('h1')?.textContent;
    if (title) document.title = title + ' | Halo Cosplay';
    const article = byFile.get(currentFile);
    $('#print-guide').hidden = !article;
    if (article) $('#print-guide').href = 'anleitungen/' + article.slug + '/';
    $('meta[name="description"]').content = article?.description || $('meta[property="og:description"]').content;
    const idx = journeyIndex(currentFile);
    $('#where').textContent = idx < 0 ? '' : jr().label + ' · Kapitel ' + (idx+1) + ' von ' + steps().length;
  }

  function updateJourneyFoot(file) {
    if (file) showTitle();
    var idx = journeyIndex(file);
    var foot = $("#journey-foot");
    if (idx < 0) { foot.style.display = "none"; return; }
    foot.style.display = "block";
    var s = steps(), doneKey = "done:" + file, isDone = store.get(doneKey) === "1";
    var dt = $("#done-toggle");
    dt.textContent = isDone ? "Als ungelesen markieren" : "Als gelesen markieren";
    dt.classList.toggle("btn-accent", !isDone);
    dt.onclick = function () {
      var nowDone = store.get(doneKey) !== "1";
      store.set(doneKey, nowDone ? "1" : "0");
      renderProgress(); markDone(); updateJourneyFoot(file);
      toast(nowDone ? 'Als gelesen markiert' : 'Markierung entfernt');
    };
    var prev = $("#prev-btn"), next = $("#next-btn");
    if (idx > 0) { prev.disabled = false; prev.onclick = function () { location.hash = s[idx - 1].file; }; }
    else { prev.disabled = true; prev.onclick = null; }
    if (idx < s.length - 1) { next.disabled = false; next.onclick = function () { location.hash = s[idx + 1].file; }; }
    else { next.disabled = true; next.onclick = null; }
  }

  // Only article links and the optional model need the catalog.
  function catalog() {
    return Promise.all([import('./products/catalog.js'), import('./products/products.js')]).catch(() => null);
  }

  function appendProducts(file) {
    if (!window.SuitProducts || !window.SuitProductData) return;
    var products = SuitProducts.filter(SuitProductData, {guide: file});
    if (!products.length) return;
    var section = document.createElement("section");
    section.className = "catalog-context";
    section.innerHTML = '<h2>Produkte zu dieser Anleitung</h2><p>Kandidaten und Auswahlkriterien; kein Nachweis eines erprobten Gesamtsystems.</p><ul>' +
      products.slice(0, 6).map(function (p) { return '<li><a href="products/?product=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a> — ' + esc(SuitProducts.status[p.status]) + '</li>'; }).join("") +
      '</ul><p><a class="btn" href="products/?guide=' + encodeURIComponent(file) + '">Alle ' + products.length + ' zugeordneten Produkte &gt;</a></p>';
    docEl.appendChild(section);
  }

  function notFound(label) {
    currentFile = ""; setActive(""); closeNav();
    $("#journey-foot").style.display = "none";
    docEl.innerHTML = '<h1>Nicht gefunden</h1><p>Die Adresse <code>' + esc(label) +
      '</code> gehört zu keiner Anleitung.</p><p><a class="btn" href="#">Zur Startseite</a></p>';
    window.scrollTo(0, 0);
  }

  function loadDoc(file, anchor) {
    currentFile = file; setActive(file); closeNav();
    $('#print-guide').hidden = true;
    docEl.innerHTML = '<p>Kapitel wird geladen …</p>';
    $('#journey-foot').style.display = 'none';
    docEl.removeAttribute('data-loaded');
    request = new AbortController();
    const controller = request;
    Promise.all([fetch(ROOT + file, { cache: 'no-cache', signal:controller.signal }), catalog()])
      .then(([response]) => response)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (md) {
        if (controller.signal.aborted || currentFile !== file) return;
        const fragment = document.createElement('template');
        fragment.innerHTML = renderMarkdown(md, file);
        postProcess(fragment.content, file);
        docEl.replaceChildren(fragment.content);

        appendProducts(file);
        updateJourneyFoot(file);
        docEl.setAttribute("data-loaded", file);
        if (!scrollToAnchor(anchor)) window.scrollTo(0, 0);
      })
      .catch(function (error) {
        if (controller.signal.aborted || currentFile !== file) return;
        if (window.HaloMonitoring) window.HaloMonitoring.captureException(error, 'guide-load');
        $("#journey-foot").style.display = "none";
        docEl.removeAttribute("data-loaded");
        docEl.innerHTML = '<h1>Nicht gefunden</h1><p>Die Datei <code>' + esc(file) + '</code> ist gerade nicht verfügbar. Prüfe die Verbindung zum Webserver.</p><button id="retry">Erneut versuchen</button> <a href="#">Zur Startseite</a>';
        $('#retry').onclick = () => { loadDoc(file, anchor); docEl.focus(); };
        showTitle();
      });
  }

  // ---- official 343 cosplay guides (links to the publisher, no copies in the repo) ----
  var COSPLAY_PDFS = [
    {
      label: "Mark VII GEN3 - Full",
      url: "https://content.halocdn.com/media/Default/community/CosplayGuides/mk7_cosplayguide_fullsize-a95f71a129ae4094aef3ea0b6121fca4.pdf",
      size: "ca. 40 MB",
      note: "Gesamtansichten ab Seite 7, Helm ab Seite 16, Unterarm ab Seite 48."
    },
    {
      label: "Mark VII GEN3 - Mobile",
      url: "https://content.halocdn.com/media/Default/community/CosplayGuides/mk7_cosplayguide_mobile-c9b71de988af42f9b6f6010ef44a2417.pdf",
      size: "ca. 25 MB",
      note: "Kleinere Datei für unterwegs."
    }
  ];

  function renderCosplayGuides() {
    currentFile = COSPLAY; setActive(COSPLAY); closeNav();
    $("#journey-foot").style.display = "none";

    docEl.innerHTML =
      '<h1>Halo Infinite – Cosplay-Vorlagen für Mark VII</h1>' +
      '<p>Die PDFs von 343 Industries zeigen die Multiplayer-Rüstung aus mehreren Blickwinkeln. Nutze sie für Konturen, Farben und Details. Die Maße für die Passform nimmst du am eigenen Körper.</p>' +
      '<p>Du baust Master Chief aus der Kampagne? Orientiere dich an <a href="#Documentation/Guides/Authentizitaet-Referenz.md">Mark VI GEN3 und den Ansichten der Kampagnenrüstung</a>.</p>' +
      '<div class="pdf-links">' + COSPLAY_PDFS.map(function (p) {
        return '<a class="part-row" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="part-name">' + esc(p.label) + ' &#8599;<br><span style="color:var(--dim);font-size:.95rem">' + esc(p.note) + '</span></span>' +
          '<span class="part-var">PDF, ' + esc(p.size) + '</span></a>';
      }).join("") + '</div>' +
      '<div class="cg-credit hud ticks">' +
        '<div class="cg-credit-head">Quelle &amp; Lizenz</div>' +
        '<p><strong>Autor:</strong> Andy Salisbury (Community Communications Manager, 343 Industries)</p>' +
        '<p><strong>Titel:</strong> Official Cosplay Guide: MARK VII</p>' +

        '<p><strong>Original-Artikel:</strong> ' +
        '<a href="https://www.halowaypoint.com/en-us/news/official-cosplay-guide-mark-vii" target="_blank" rel="noopener">' +
        'Halo Waypoint Blog &#8599;</a></p>' +
        '<p><strong>Kapitelindex und Hinweise:</strong> ' +
        '<a href="#Resources/CosplayGuides/README.md">Seitenübersicht der PDF</a></p>' +
        '<p class="cg-lic" style="color:var(--dim);font-size:.92rem;margin-top:.5em">' +
        '"Halo", "Master Chief" und "MJOLNIR" sind Marken von Microsoft/343 Industries. ' +
        'Dieses Fanprojekt stellt die Unterlagen als Links zum Herausgeber bereit.</p>' +
      '</div>';

    window.scrollTo(0, 0);
  }

  // Each entry points at the step that resolves the fitting question.
  var ARMOR_PARTS = [
    { id: "helm", label: "Helm",
      material: "Karton für die Öffnung, Polstermuster und die Brille, die du später trägst",
      desc: "Zeichne die engste Innenkontur der Helmschale auf Karton. Prüfe, wie du mit Ohren und Brille durch die Öffnung kommst. Markiere danach die Augenlinie am Rohling.",
      guide: "BuildGuides/Helmet/Step1.md" },
    { id: "visier", label: "Visier",
      material: "Papierschablone für die Auflage und ein durchsichtiges Visiermuster",
      desc: "Markiere die Auflage am Innenrand der Schale. Prüfe mit montierten Polstern, ob der Rand in die Sicht ragt. Vergleiche direkte Sicht und Spiegelungen mit und ohne eingeschaltetes Licht im Helm.",
      guide: "BuildGuides/Helmet/Step1.md#visor" },
    { id: "hud", label: "HUD im Helm",
      material: "Attrappe in Gerätegröße mit Halter und Stecker",
      desc: "Probiere im Sitzen, wo eine optionale Anzeige Platz hätte. Bleiben die direkte Sicht und der Weg zum Abnehmen des Helms frei? Ob ein Bild aus dieser Entfernung scharf wird, prüfst du separat mit der vorgesehenen Optik.",
      guide: "Documentation/Guides/Mjolnir-Helmintegration.md" },
    { id: "brust", label: "Brust und Rücken",
      material: "Karton, Unteranzug und der vorgesehene Hüftgurt",
      desc: "Markiere die Gurtposition und setz dich mit dem Brustmuster hin. Schiebt der Gürtel die Platte zum Hals, prüfe zuerst die Überlappung am Bauch. Nimm dann Rücken und Kragen hinzu.",
      guide: "BuildGuides/Armor/Step1.md" },
    { id: "schulter", label: "Schulterpanzer",
      material: "Leichte Probehaube und verstellbares Gurtband",
      desc: "Hebe den Arm nach vorn und zur Seite. Stößt die Haube an den Kragen, lass sie bei der nächsten Probe lose an derselben Stelle halten. So erkennst du, ob die Aufhängung den Schwenkweg begrenzt.",
      guide: "Documentation/Guides/Unteranzug-Befestigung.md" },
    { id: "arm", label: "Unterarm",
      material: "Zwei Papierstreifen, Klebeband und ein Handschuh",
      desc: "Vergleiche die engste Öffnung mit der breitesten Stelle der Hand. Plane eine seitliche Öffnung, wenn die Schale am Handgelenk passt, du aber beim Anziehen hängen bleibst.",
      guide: "Documentation/Guides/Start-Hier.md" },
    { id: "hand", label: "Handschuhe und Handplatten",
      material: "Handschuh mit einer provisorisch befestigten Handrückenplatte",
      desc: "Schließe die Hand um eine Flasche und öffne die Schnalle am anderen Arm. Hebt sich dabei die Platte, markiere die Beugelinie an den Knöcheln und kürze zuerst das Papiermuster.",
      guide: "Documentation/Guides/Unteranzug-Befestigung.md" },
    { id: "bein", label: "Oberschenkel und Knie",
      material: "Beinschalen am Gurt, separate Kniekappe",
      desc: "Markiere die Kniemitte auf dem Unteranzug. Setz dich und beobachte, ob die Kappe an der oberen oder unteren Schale hängen bleibt. Teste anschließend beide Schalen ohne Kappe.",
      guide: "BuildGuides/Armor/Step2.md" },
    { id: "stiefel", label: "Schienbein und Schuh",
      material: "Die vorgesehenen Schuhe und eine Abdeckung aus Karton",
      desc: "Hebe im Sitzen die Fußspitze an. Markiere die Falte über dem Spann. Prüfe, ob die Abdeckung ausweichen kann und die Sohle rundum frei bleibt.",
      guide: "Materials/Shoes.md" },
    { id: "akku", label: "Akku und Elektronik",
      material: "Leere Schachtel in Größe des Geräts und ein Musterkabel",
      desc: "Probiere bei geschlossenem Torso, ob du den Schalter erreichst und das Modul herausnehmen kannst. Prüfe, wo der Stecker beim Sitzen anliegt und ob das Kabel beim Öffnen spannt.",
      guide: "Documentation/Guides/Mjolnir-Elektronik.md" },
    { id: "exo", label: "Exoskelett",
      material: "Entwicklungskonzept ohne nachgewiesene Tragfunktion",
      desc: "Für ein Kostüm mit leichten Schalen beginne mit einem anpassbaren Träger. Der geplante Bodenrahmen ist ein separates Entwicklungsprojekt. Die vorhandenen Modelle belegen keine Tragfähigkeit.",
      guide: "Documentation/Guides/Exoskelett.md" },
  ];

  function renderCortanaViewer() {
    currentFile = CORTANA; setActive(CORTANA); closeNav();
    $("#journey-foot").style.display = "none";
    docEl.innerHTML =
      '<h1>Cortana-Chip Viewer</h1>' +
      '<p style="color:var(--dim)">Web-BLE-Anzeige fuer den Cortana-Chip. '+
      'Chrome oder Edge noetig (Web Bluetooth), Chip muss an und in Reichweite sein.</p>' +
      '<iframe src="cortana/index.html" style="width:100%;height:640px;border:1px solid var(--cyan);border-radius:8px;background:#0a0f14" '+
      'title="Cortana-Chip Web-BLE Viewer"></iframe>' +
      '<p style="color:var(--dim);font-size:.92rem;margin-top:1em">' +
      'Hinweis: Web Bluetooth benoetigt HTTPS oder localhost. Auf GitHub Pages funktioniert es direkt.</p>';

    window.scrollTo(0, 0);
  }

  function renderParts() {
    currentFile = PARTS;
    setActive(PARTS);
    closeNav();
    docEl.removeAttribute('data-loaded');
    $('#journey-foot').style.display = 'none';
    docEl.innerHTML =
      '<h1>Rüstungsteile</h1>' +
      '<p class="parts-intro">Wähle ein Teil für die nächste Anprobe. Die zugehörige Anleitung zeigt, wie du das Muster anpasst und mit den Nachbarteilen vergleichst.</p>' +
      '<div class="parts-layout">' +
        '<label class="part-picker" for="part-select">Bauteil auswählen<select id="part-select"></select></label>' +
        '<div class="part-legend" role="tablist" aria-label="Rüstungsteile" aria-orientation="vertical"></div>' +
        '<section id="part-panel" role="tabpanel" tabindex="0" aria-labelledby="part-title"></section>' +
      '</div>';
    const list = $('.part-legend'), picker = $('#part-select'), panel = $('#part-panel');
    let active;
    const tabs = ARMOR_PARTS.map((part, index) => {
      picker.add(new Option(part.label, part.id));
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'part-row';
      button.dataset.id = part.id;
      button.id = 'part-' + part.id;
      button.setAttribute('role','tab');
      button.setAttribute('aria-controls','part-panel');
      button.innerHTML = '<span aria-hidden="true">' + String(index + 1).padStart(2,'0') + '</span>' + esc(part.label);
      button.onclick = () => select(index);
      list.append(button);
      return button;
    });
    function products() {
      if (!panel.isConnected || !window.SuitProducts || !window.SuitProductData) return;
      const part = ARMOR_PARTS[active];
      const items = SuitProducts.filter(SuitProductData, {part: part.id});
      if (!items.length) return;
      panel.querySelector('.pp-buy').innerHTML =
        '<h3>Material und Auswahlkriterien</h3>' +
        '<p>Alternativen im Katalog. Passform und Schnittstellen vor dem Kauf prüfen.</p>' +
        items.slice(0,5).map(p => '<a href="products/?product=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a>').join('') +
        '<a class="pp-all" href="products/?part=' + part.id + '">Alle ' + items.length + ' Katalogeinträge ansehen →</a>';
    }
    function select(index) {
      if (index === active) return;
      active = index;
      const p = ARMOR_PARTS[index];
      picker.selectedIndex = index;
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(index === i));
        tab.tabIndex = index === i ? 0 : -1;
      });
      panel.innerHTML =
        '<div class="part-title">' +
          '<div><span class="pp-var">Bauteil ' + String(index + 1).padStart(2, '0') + '</span>' +
          '<h2 id="part-title">' + esc(p.label) + '</h2></div>' +
          (p.id === 'helm' ? '<img src="helmet.svg" alt="" width="134" height="105">' : '') +
        '</div><p>' + esc(p.desc) + '</p>' +
        '<dl><dt>Für die Planung</dt><dd>' + esc(p.material) + '</dd></dl>' +
        '<a class="btn btn-accent pp-link" href="#' + esc(p.guide) + '">Anleitung öffnen →</a>' +
        '<div class="pp-buy"><a href="products/?part=' + p.id + '">Zum Katalog →</a></div>';
      products();
    }
    picker.onchange = () => select(picker.selectedIndex);
    list.onkeydown = event => {
      const n = tabs.length;
      const next = {Home:0, End:n-1, ArrowDown:(active+1)%n, ArrowUp:(active+n-1)%n}[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    };
    select(0);
    catalog().then(products);
    window.scrollTo(0,0);
  }

  var MOVED = {
    "Documentation/Guides/Elektronik-Batterie.md": "Documentation/Guides/Elektronik-Strombudget.md#batterie-strategien-fuer-einen-convention-tag",
    "Documentation/Guides/Messblatt.md": "Documentation/Guides/Mjolnir-Massanpassung.md#messblatt-aufnahme-in-sechs-schritten"
  };

  function route() {
    var parsed = G.parseRoute(location.hash);
    if (parsed.error) { notFound(parsed.raw); return; }
    var file = parsed.file;
    if (file === "profile-configurator") { location.href = "configurator/"; return; }
    if (file === "budget-planner") { location.href = "budget/"; return; }
    if (file === "product-catalog") { location.href = "products/"; return; }
    if (!file) { welcome(); return; }
    if (file === PARTS || file === "3d-viewer") { renderParts(); return; }
    if (file === COSPLAY) { renderCosplayGuides(); return; }
    if (file === CORTANA) { renderCortanaViewer(); return; }
    if (parsed.sentinel) { notFound(file); return; }
    // Merged guides: keep old bookmarks and external links working.
    if (MOVED[file]) { location.replace("#" + MOVED[file]); return; }
    // Section link inside the guide that is already on screen: only scroll.
    if (file === currentFile && docEl.getAttribute("data-loaded") === file) {
      if (!scrollToAnchor(parsed.anchor)) window.scrollTo(0, 0);
      return;
    }
    loadDoc(file, parsed.anchor);
  }

  // A single navigation tree switches between the desktop rail and a native modal.
  function fitNav() {
    closeNav();
    const sidebar = $('#sidebar'), drawer = $('#backdrop');
    if (mobile.matches) drawer.append(sidebar);
    else $('#layout').prepend(sidebar);
    sidebar.scrollTop = 0;
  }
  function openNav() {
    const drawer = $('#backdrop');
    if (mobile.matches && !drawer.open) {
      drawer.showModal();
      $('#menu-toggle').setAttribute('aria-expanded','true');
      $('#close').focus({preventScroll:true});
    }
  }
  function closeNav() {
    const drawer = $('#backdrop');
    if (drawer.open) drawer.close();
    $('#menu-toggle').setAttribute('aria-expanded','false');
  }
  function navigate(event) {
    if (request) request.abort();
    closeNav();
    if (location.hash) {
      docEl.classList.remove('home');
      $('#breadcrumb').hidden = false;
    }
    route();
    const parts = currentFile === PARTS;
    $(parts ? '.mast nav a[href="#"]' : '.parts-link').removeAttribute('aria-current');
    $(parts ? '.parts-link' : '.mast nav a[href="#"]').setAttribute('aria-current', 'page');
    if (location.hash && !currentFile.endsWith('.md')) showTitle();
    if (event && !G.parseRoute(location.hash).anchor) docEl.focus({preventScroll:true});
  }
  function reset() {
    if (!confirm('Lesefortschritt und Einkaufshaken in diesem Browser löschen? Deine Profile bleiben erhalten.')) return;
    store.reset();
    variant = 'V4';
    clearSearch();
    buildNav();
    renderProgress();
    // Sentinels are views, never Markdown filenames.
    docEl.removeAttribute('data-loaded');
    navigate();
    toast('Fortschritt gelöscht');
  }
  document.addEventListener('DOMContentLoaded', function () {
    docEl = $('#doc');
    home = $('#welcome');
    initialTitle = document.title;
    // Keep progress and offline reading in this tab. The actual links also
    // open the complete HTML chapters in a new tab or without JavaScript.
    document.addEventListener('click', event => {
      const link = event.target.closest('a[data-guide]');
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      location.hash = link.dataset.guide;
    });
    mobile = matchMedia('(max-width:62rem)');
    fitNav();
    mobile.addEventListener('change', fitNav);
    if (window.marked?.setOptions) marked.setOptions({gfm:true,breaks:false});
    VARIANTS.forEach(v => $('#path-select').add(new Option(CONTENT.journeys[v].label,v)));
    $('#path-select').addEventListener('change',e => choosePath(e.target.value));
    home.querySelectorAll('.variant-pick').forEach(button => button.addEventListener('click',() => choosePath(button.dataset.v)));
    $('#path-mode').onclick = () => { library=false; buildNav(); };
    $('#library-mode').onclick = () => { library=true; buildNav(); };
    const search = $('#search');
    search.addEventListener('input',applySearch);
    search.addEventListener('keydown',event => {
      if (event.key === 'Escape' && search.value) { event.preventDefault(); clearSearch(); }
      if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); $('.sov-row')?.click(); }
    });
    $('#sidebar').addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
      clearSearch();
      closeNav();
      if ((link.hash && link.hash === location.hash) || (link.dataset.guide && '#' + link.dataset.guide === location.hash)) {
        event.preventDefault();
        docEl.focus(); window.scrollTo(0,0);
      }
    });
    $('#menu-toggle').onclick = openNav;
    $('#close').onclick = closeNav;
    $('#backdrop').addEventListener('close', () => $('#menu-toggle').setAttribute('aria-expanded','false'));
    $('#backdrop').addEventListener('click', event => { if (event.target === $('#backdrop')) closeNav(); });
    $('#skip-link').addEventListener('click', event => { event.preventDefault(); docEl.focus(); docEl.scrollIntoView(); });
    $('#reset-btn').onclick = reset;
    $('#home-reset').onclick = reset;
    window.addEventListener('hashchange', navigate);
    buildNav();
    renderProgress();
    navigate();
    registerOffline();
  });

  // Offline copy of the guides (sw.js at the site root). Optional: every failure is ignored.
  function registerOffline() {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
    navigator.serviceWorker.register(ROOT + "sw.js", { scope: ROOT }).then(function () {
      return navigator.serviceWorker.ready;
    }).then(function (registration) {
      navigator.serviceWorker.addEventListener("message", function (ev) {
        if (ev.data && ev.data.type === "precached") document.documentElement.setAttribute("data-offline-guides", String(ev.data.stored));
      });
      var files = collectSearchFiles().map(function (entry) { return entry.file; });
      if (registration.active) registration.active.postMessage({ type: "precache", files: files });
    }).catch(function () {});
  }
})();
