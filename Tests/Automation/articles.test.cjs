'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {ARTICLES, CONTENT} = require('../../web/content.js');
const {pages, articleBody} = require('../../tools/suit_articles.cjs');
const guideText = require('../../web/orthography.js');
const base = 'https://huskynarr.is-a.dev/HaloCosplay/';
const root = path.resolve(__dirname, '../..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const directory = 'web/anleitungen/';
const records = [];
const generated = pages(records);

test('JSONL index covers every published guide and links to the corresponding sections', () => {
  const saved = read(directory + 'index.jsonl').trim().split('\n').map(line => JSON.parse(line));
  assert.deepEqual(saved, records);
  assert.equal(saved.length, ARTICLES.length);
  assert.ok(read('llms.txt').includes(base + directory + 'index.jsonl'));
  for (const {slug, url, sections, description} of saved) {
    const body = generated.get(slug + '/index.html');
    assert.equal(url, base + directory + slug + '/');
    assert.ok(generated.get('index.html').includes(description), slug);
    assert.ok(sections.length > 0, slug);
    for (const section of sections) {
      assert.ok(section.title && section.url.startsWith(url + '#'));
      assert.ok(body.includes('id="' + new URL(section.url).hash.slice(1) + '"'), section.url);
    }
  }
});

test('published articles match their Markdown, have unique metadata and are listed in the sitemap', () => {
  const sitemap = read('sitemap.xml');
  const expected = new Set(generated.keys());
  const actual = fs.readdirSync(path.join(root, directory), {recursive: true}).filter(name => name.endsWith('.html'));
  assert.deepEqual(new Set(actual), expected);
  assert.doesNotMatch(sitemap, /\.md<|#|\/HaloCosplay\/<\/loc>/);
  for (const key of ['title', 'description', 'slug', 'file']) {
    assert.equal(new Set(ARTICLES.map(item => item[key])).size, ARTICLES.length, key);
  }
  for (const [file, html] of generated) {
    const url = base + directory + file.replace(/index\.html$/, '');
    assert.ok(read(directory + file) === html, 'Regenerate ' + file + ' with node tools/suit_articles.cjs');
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, file);
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), file);
    assert.ok(html.includes('property="og:url" content="' + url + '"'), file);
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), url);
    assert.doesNotMatch(html, /<script\b/i);
  }
});

test('static links and section anchors resolve under the GitHub Pages subdirectory', () => {
  const files = new Map([...generated].map(([file, html]) => [directory + file, html]));
  files.set('web/index.html', read('web/index.html'));
  files.set('web/werkstatt/index.html', read('web/werkstatt/index.html'));
  files.set('web/modelle/index.html', read('web/modelle/index.html'));
  files.set('web/skalierung/index.html', read('web/skalierung/index.html'));
  for (const [file, html] of files) {
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const url = new URL(href, base + file);
      assert.ok(url.href.startsWith(base), file + ': ' + href);
      const target = decodeURIComponent(url.pathname.slice(new URL(base).pathname.length));
      const local = target.endsWith('/') ? target + 'index.html' : target;
      assert.ok(fs.existsSync(path.join(root, local)), file + ': ' + href);
      if (url.hash && (local.startsWith(directory) || local === 'web/werkstatt/index.html' || local === 'web/modelle/index.html')) {
        assert.ok(files.get(local)?.includes('id="' + url.hash.slice(1) + '"'), file + ': ' + href);
      }
    }
  }
  for (const [, link, file] of read('web/index.html').matchAll(/href="anleitungen\/([^/]+)\/" data-guide="([^"]+)"/g)) {
    assert.equal(ARTICLES.find(page => page.slug === link)?.file, file);
  }
});

test('Instagram sources are preserved once across posts and reels, including the open references', () => {
  const archive = generated.get('instagram/index.html');
  const examples = generated.get('inspirationen/index.html');
  const posts = html => Array.from(html.matchAll(/href="https:\/\/www\.instagram\.com\/(?:[\w.]+\/)?(?:p|reels?)\/([\w-]{11})\/"/g), match => match[1]);
  const ids = posts(archive + examples);
  assert.equal(new Set(ids).size, ids.length, 'Compare by shortcode even for /p/ and /reel/ aliases');
  const originalSources = `
    Df4xyeyuSml DggKp_2yRQQ Df5B0VVvTPR DfXwNahsf6J DfZ7p8jsxVF DfiPv6zJCkn DfJeY_PRngw DfietdTKGAj
    DhWP2MLxMyy DfhcTSsB9eX DhW3yCPh2wj DhUAYkEBpwc DgijLG_y8Dt DgLUmdWhpCX Dg3tGqsG84F DfgijFWP8bZ
    DhMixudCCFv DgedU9MIJ3c DhJ009ox-2o DhN3tcao2ry DhL---wIEKW Dg4CeJBBr27 DhGNXsQNZeQ Dg6E6XLNFAM
    DesBbjPoEmK DgdS8g8Pq49 DgIGtSxoSS8 Df29pNmo_aT Df2KMHBMsZ8 Dfq1wQsxB-U DfqBy-6iS0u DegYcguPQS8
    DfFg9V4oCSv DfFLfurv-YB DffOmLkPnfQ DeqaTZUxB-c DgYg5ImSCvc DgxYqjSo7mx Dgl8dBuhzrJ DgsprNconU6
    Dgu6pgCBLQK DgFvjSXMWl6 DgwTf5NuLLO Dgs29wZz6mT Dd9vzCas-D2 Dg0qZe7MCi5 Dg-Dk8yRbpj Dg-boNKCP_S
    C5q9R2AJqGl DgbNlBPNNVr Dg_h7XRhRwz Dg6b4yxRW29 DhEhuVsiW9v DgfyNI4tOJf Dg834KECKSk DfZ1dBdRPpE
    DgHYMYTh7XK DhKCdQAxNZC DfLnCsvPPOL`.trim().split(/\s+/);
  for (const id of originalSources) assert.ok(ids.includes(id), id);
  for (const section of examples.split('<h2 ').slice(1)) {
    if (posts(section).length) assert.ok(archive.includes('../inspirationen/#' + section.match(/^id="([^"]+)"/)[1]));
  }
  const open = [archive, examples].flatMap(html => posts(html.split(/<h2 [^>]+>TODO/)[1].split('<h2 ')[0]));
  for (const id of ['DfiPv6zJCkn', 'DhUAYkEBpwc', 'DhN3tcao2ry', 'DgIGtSxoSS8', 'DfFg9V4oCSv', 'DgxYqjSo7mx', 'Dgu6pgCBLQK']) {
    assert.ok(open.includes(id), id);
  }
});

test('reading paths have distinct starting points and every chapter is in the library', () => {
  const library = new Set(CONTENT.categories.flatMap(category => category.items.map(item => item.file)));
  for (const file of library) {
    if (file.endsWith('.md')) assert.ok(fs.existsSync(path.join(root, file)), file);
  }
  for (const {file} of ARTICLES) assert.ok(library.has(file), file);
  const paths = Object.values(CONTENT.journeys);
  assert.equal(new Set(paths.map(item => item.steps[0].file)).size, 4);
  for (const {steps} of paths) {
    assert.equal(new Set(steps.map(item => item.file)).size, steps.length);
    for (const {file} of steps) {
      assert.ok(library.has(file), file);
      assert.ok(ARTICLES.some(page => page.file === file), file);
    }
  }
});

test('German prose preserves measurement units, identifiers, code and paths', () => {
  assert.equal(guideText('Quelle, neue Ruestung, Masse, Koerpermasse'), 'Quelle, neue Rüstung, Masse, Körpermaße');
  const body = articleBody(ARTICLES[0], 'Fuer [Gurte](Unteranzug-Befestigung.md) und `Ruestung`');
  assert.match(body, /Für <a href="..\/befestigung\/">Gurte<\/a> und <code>Ruestung<\/code>/);
});

test('articles have breadcrumbs, author, linked source history and individual preview cards', () => {
  for (const [file, html] of generated) {
    const png = fs.readFileSync(path.join(root,directory,path.dirname(file),'vorschau.png'));
    assert.equal(png.readUInt32BE(16),1200);
    assert.equal(png.readUInt32BE(20),630);
    assert.ok(html.includes('property="og:image" content="' + base + directory + file.replace('index.html','vorschau.png') + '"'));
    if (file !== 'index.html') assert.match(html,/schema.org\/BreadcrumbList/);
    if (!ARTICLES.some(item => file === item.slug + '/index.html')) continue;
    assert.match(html,/schema.org\/Article/);
    assert.match(html,/itemprop="headline"/);
    assert.match(html,/itemprop="author"/);
    assert.match(html,/itemprop="dateModified"/);
    assert.doesNotMatch(html,/href="\.\.\/\.\.\/\.\.\/[^"]+\.md[#"]/);
  }
});
