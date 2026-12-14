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
  files.set('web/skalierung/index.html', read('web/skalierung/index.html'));
  for (const [file, html] of files) {
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const url = new URL(href, base + file);
      assert.ok(url.href.startsWith(base), file + ': ' + href);
      const target = decodeURIComponent(url.pathname.slice(new URL(base).pathname.length));
      const local = target.endsWith('/') ? target + 'index.html' : target;
      assert.ok(fs.existsSync(path.join(root, local)), file + ': ' + href);
      if (url.hash && (local.startsWith(directory) || local === 'web/werkstatt/index.html')) {
        assert.ok(files.get(local)?.includes('id="' + url.hash.slice(1) + '"'), file + ': ' + href);
      }
    }
  }
  for (const [, link, file] of read('web/index.html').matchAll(/href="anleitungen\/([^/]+)\/" data-guide="([^"]+)"/g)) {
    assert.equal(ARTICLES.find(page => page.slug === link)?.file, file);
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
