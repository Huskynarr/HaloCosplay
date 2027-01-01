/* Real DOM, imports, downloads and profile isolation. Run with Playwright installed. */
'use strict';
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '../..');
const output = path.join(root, 'build/browser-results');
const mime = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2'};
const server = http.createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let file = path.resolve(root, '.' + pathname);
    if (!file.startsWith(root + path.sep)) throw new Error('Outside root');
    if ((await fs.stat(file)).isDirectory()) file = path.join(file, 'index.html');
    const content = await fs.readFile(file);
    response.writeHead(200, {'Content-Type': mime[path.extname(file)] || 'application/octet-stream'});
    response.end(content);
  } catch { response.writeHead(404); response.end('Not found'); }
});

async function downloadJSON(page, button) {
  const downloaded = page.waitForEvent('download');
  await page.locator(button).click();
  const download = await downloaded;
  return JSON.parse(await fs.readFile(await download.path(), 'utf8'));
}

(async () => {
  await fs.mkdir(output, {recursive: true});
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({headless: true});
    // Service workers are blocked here so page.route() sees every request; the offline test below uses its own context.
    const context = await browser.newContext({viewport: {width: 1440, height: 1000}, acceptDownloads: true, serviceWorkers: 'block'});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    // A CSP that blocks something the pages need must fail the run, not pass silently.
    page.on('console', entry => { if (/Content Security Policy/i.test(entry.text())) errors.push('CSP: ' + entry.text().slice(0, 300)); });
    page.on('dialog', dialog => dialog.accept());
    const base = 'http://127.0.0.1:' + server.address().port;

    await page.goto(base + '/web/configurator/');
    await page.locator('#workspace').waitFor({state: 'visible'});
    assert.equal(await page.locator('#count').textContent(), '0 / 32');
    assert.equal(await page.locator('#measurements_mm-height').inputValue(), '');
    await page.locator('#name').fill('Suit-A');
    await page.locator('#measurements_mm-height').fill('1740');
    await page.locator('#build-material').selectOption('foam');
    await page.locator('#build-fog_system').selectOption('pmi-cloud');
    const firstId = await page.locator('#profiles').inputValue();
    await page.locator('#new').click();
    assert.equal(await page.locator('#measurements_mm-height').inputValue(), '');
    await page.locator('#name').fill('Suit-B');
    await page.locator('#measurements_mm-height').fill('1880');
    await page.locator('#profiles').selectOption(firstId);
    assert.equal(await page.locator('#name').inputValue(), 'Suit-A');
    assert.equal(await page.locator('#measurements_mm-height').inputValue(), '1740');
    assert.equal(await page.locator('#build-material').inputValue(), 'foam');
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    const profile = await downloadJSON(page, '#export');
    assert.equal(profile.profile, 'Suit-A');
    assert.equal(profile.build.fog_system, 'pmi-cloud');
    assert.equal(profile.measurements_mm.height, 1740);
    assert.equal(profile.measurements_mm.boot_width_l, null);
    assert.equal(profile.status, 'measurements_pending');
    await page.locator('#persist').check();
    await page.reload();
    await page.locator('#workspace').waitFor({state: 'visible'});
    assert.equal(await page.locator('#profiles option').count(), 2);
    assert.equal(await page.locator('#name').inputValue(), 'Suit-A');
    await page.locator('#persist').uncheck();
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    await page.locator('#demo').click();
    await page.waitForFunction(() => document.querySelector('#kind').textContent === 'SYNTHETISCHE DEMO');
    assert.equal(await page.locator('#confirm').isDisabled(), true);
    await page.locator('#file').setInputFiles({name: 'Suit-A.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(profile))});
    await page.waitForFunction(() => document.querySelector('#profiles').options.length === 4);
    assert.equal(await page.locator('#name').inputValue(), 'Suit-A');
    await page.screenshot({path: path.join(output, 'configurator-desktop.png'), fullPage: true});
    await page.setViewportSize({width: 390, height: 844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'Configurator must fit mobile width');
    await page.screenshot({path: path.join(output, 'configurator-mobile.png'), fullPage: true});

    // Browser copies survive schema changes; unreadable copies are kept, never replaced silently.
    const DATA = 'mjolnir:configurator:profiles:v1', CONSENT = 'mjolnir:configurator:consent:v1', BACKUP = DATA + ':backup';
    const stored = key => page.evaluate(name => localStorage.getItem(name), key);
    const seed = async raw => {
      await page.evaluate(([data, consent, value]) => { localStorage.clear(); localStorage.setItem(data, value); localStorage.setItem(consent, 'yes'); }, [DATA, CONSENT, raw]);
      await page.reload();
      await page.locator('#workspace').waitFor({state: 'visible'});
    };
    const older = JSON.parse(JSON.stringify(profile));
    delete older.measurements_mm.boot_width_l;
    older.measurements_mm.retired_measurement = 12;
    const olderRaw = JSON.stringify({schema_version: 1, active: 'old-1', profiles: [{id: 'old-1', data: older}]});
    await seed(olderRaw);
    assert.equal(await page.locator('#name').inputValue(), 'Suit-A', 'Older browser copy is still loaded');
    assert.equal(await page.locator('#measurements_mm-height').inputValue(), '1740');
    assert.equal(await page.locator('#measurements_mm-boot_width_l').inputValue(), '');
    assert.match(await page.locator('#message').textContent(), /angepasst: 1 Felder leer ergaenzt, 1 unbekannte Felder entfernt/);
    assert.equal(await stored(BACKUP), olderRaw, 'Unchanged earlier copy is kept');
    assert.equal(await page.locator('#persist').isChecked(), true);
    const backupDownload = page.waitForEvent('download');
    await page.locator('#backup-download').click();
    assert.equal(await fs.readFile(await (await backupDownload).path(), 'utf8'), olderRaw);
    await page.locator('#persist').uncheck();
    assert.equal(await page.evaluate(() => localStorage.length), 0, 'Turning storage off also removes the backup');
    assert.equal(await page.locator('#backup-download').count(), 0);

    await seed('{"schema_version":1,"profiles":[{"id":"x","data":{"profile":"Kaputt"');
    assert.match(await page.locator('#message').textContent(), /konnte nicht geladen werden\. Sie bleibt als Sicherung/);
    assert.equal(await page.locator('#persist').isChecked(), false);
    assert.equal(await page.locator('#profiles option').count(), 1);
    await page.locator('#persist').check();
    assert.equal(JSON.parse(await stored(DATA)).profiles.length, 1, 'Re-enabling storage writes the new session');
    assert.match(await stored(BACKUP), /Kaputt/, 'The unreadable copy is still available');

    // "Profil entfernt" must not claim more than happened.
    await page.locator('#name').fill('Bleibt');
    await page.locator('#new').click();
    await page.locator('#name').fill('Fehlerhaft');
    await page.locator('#measurements_mm-height').fill('1');
    const keepId = (await page.locator('#profiles option').first().getAttribute('value'));
    await page.locator('#profiles').selectOption(keepId);
    assert.equal(await page.locator('#name').inputValue(), 'Bleibt');
    await page.locator('#delete').click();
    assert.match(await page.locator('#message').textContent(), /Die Browserkopie enthaelt es noch/);
    assert.ok(JSON.parse(await stored(DATA)).profiles.some(record => record.data.profile === 'Bleibt'));
    await page.locator('#measurements_mm-height').fill('1750');
    await page.locator('#new').click();
    await page.locator('#delete').click();
    assert.equal(await page.locator('#message').textContent(), 'Profil aus Sitzung und Browserkopie entfernt.');
    assert.equal(JSON.parse(await stored(DATA)).profiles.length, 1);
    await page.locator('#persist').uncheck();
    assert.equal(await page.evaluate(() => localStorage.length), 0);

    await page.goto(base + '/web/budget/');
    await page.locator('#hybrid').click();
    await page.waitForFunction(() => document.querySelectorAll('fieldset.item').length === 18);
    assert.equal(await page.locator('#base').textContent(), '390,20 EUR');
    assert.equal(await page.locator('#reserved').textContent(), '429,22 EUR');
    assert.match(await page.locator('#unknown').textContent(), /B18/);
    assert.equal(await page.locator('#mass').textContent(), 'Unbekannt');
    await page.locator('[data-field="qty"]').first().fill('4');
    assert.equal(await page.locator('#reserved').textContent(), '402,82 EUR');
    await page.locator('#new').click();
    await page.locator('#add').click();
    const row = page.locator('fieldset.item').first();
    await row.getByLabel('Bezeichnung', {exact: true}).fill('Test fan');
    await row.getByLabel('Anzahl', {exact: true}).fill('2');
    await row.getByLabel('EUR je Einheit: bis', {exact: true}).fill('15');
    await row.getByLabel('EUR je Einheit: von', {exact: true}).fill('10');
    assert.match(await page.locator('#unknown').textContent(), /unvollständig/);
    await row.getByLabel('Planmasse g je Einheit', {exact: true}).fill('100');
    assert.equal(await page.locator('#base').textContent(), '20,00 - 30,00 EUR');
    assert.equal(await page.locator('#reserved').textContent(), '24,00 - 36,00 EUR');
    assert.equal(await page.locator('#mass').textContent(), '0,2 kg');
    await row.getByLabel('Wird getragen', {exact: true}).uncheck();
    assert.equal(await page.locator('#mass').textContent(), '0 kg');
    const bom = await downloadJSON(page, '#export');
    assert.equal(bom.items[0].qty, 2);
    assert.equal(bom.items[0].worn, false);
    await page.locator('#new').click();
    assert.equal(await page.locator('fieldset.item').count(), 0);
    await page.locator('#file').setInputFiles({name: 'Test-BOM.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(bom))});
    await page.locator('fieldset.item').waitFor();
    assert.equal(await page.locator('#base').textContent(), '20,00 - 30,00 EUR');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'Budget must fit mobile width');
    await page.locator('#fog-add').click();
    await page.waitForFunction(() => document.querySelectorAll('fieldset.item').length === 7);
    assert.equal(await page.locator('#base').textContent(), '350,00 - 535,00 EUR');
    await page.locator('#fog-add').click();
    await page.waitForFunction(() => document.querySelector('#message').textContent.includes('bereits vorhanden'));
    assert.equal(await page.locator('fieldset.item').count(), 7);
    await page.screenshot({path: path.join(output, 'budget-mobile.png'), fullPage: true});

    const staticPage = await browser.newPage({javaScriptEnabled: false});
    try {
      await staticPage.goto(base + '/web/products/');
      assert.equal(await staticPage.locator('#catalog-fallback').isVisible(), true);
      assert.equal(await staticPage.locator('#catalog-fallback a').count(), 2);
      assert.equal(await staticPage.locator('[data-interactive]:visible').count(), 0);
      await staticPage.locator('#lichtplanung summary').click();
      assert.equal(await staticPage.locator('#lichtplanung a[download]:visible').count(), 2);
    } finally { await staticPage.close(); }
    await page.goto(base + '/web/products/');
    await page.locator('.card').first().waitFor();
    assert.equal(await page.locator('.card').count(), 54);
    assert.equal(await page.locator('#catalog-fallback').isVisible(), false);
    await page.setViewportSize({width:320, height:760});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
    assert.ok(await page.locator('#category').evaluate(el => el.clientWidth > 240));
    await page.setViewportSize({width:390, height:844});
    const starter = page.locator('#starter-items');
    assert.equal(await starter.locator('input:checked').count(), 2);
    assert.equal(await starter.locator('a[rel~=sponsored]').count(), 4);
    await starter.locator('input:checked').first().uncheck();
    await starter.locator('input:checked').first().uncheck();
    assert.equal(await page.locator('#starter-export').isDisabled(), true);
    await starter.locator('[value="fan"]').check();
    await starter.locator('[value="fan-guard"]').check();
    await page.locator('#starter-add').click();
    assert.equal(await page.locator('[data-qty="fan"]').inputValue(), '1');
    assert.equal(await page.locator('#selected .selected-item').count(), 2);
    await page.locator('#starter-add').press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'review-selection');
    await page.keyboard.press('Enter');
    await page.locator('#selection-title:focus').waitFor();
    const fanQty = page.locator('[data-qty="fan"]');
    const unexpectedDownloads = [];
    const trackFile = file => unexpectedDownloads.push(file.suggestedFilename());
    page.on('download', trackFile);
    for (const [value, button] of [['', '#export-json'], ['0', '#export-csv'], ['1.5', '#export-json'], ['1000', '#export-csv']]) {
      await fanQty.fill(value);
      await fanQty.blur();
      await page.locator(button).click();
      assert.equal(await fanQty.inputValue(), value);
      assert.equal(await fanQty.getAttribute('aria-invalid'), 'true');
      assert.equal(await fanQty.evaluate(el => document.activeElement === el), true);
      assert.match(await page.locator('#error-fan').textContent(), /1 bis 999/);
    }
    await page.locator('#starter-add').click();
    assert.equal(await fanQty.inputValue(), '1000', 'Adding items must preserve invalid edits');
    page.off('download', trackFile);
    assert.deepEqual(unexpectedDownloads, []);
    await page.locator('[data-qty="fan"]').fill('2');
    assert.equal(await fanQty.getAttribute('aria-invalid'), null);
    await page.locator('#starter-add').click();
    assert.equal(await page.locator('[data-qty="fan"]').inputValue(), '2');
    await page.locator('#lichtplanung summary').click();
    assert.equal(await page.locator('#component-list li').count(), 6);
    assert.equal(await page.locator('#component-list [rel~=sponsored]').count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
    await page.locator('#lichtplanung summary').click();
    await page.locator('[data-add="ldd"]').click();
    assert.equal(await page.locator('.source-group').count(), 2);
    await starter.locator('[value="test-light"]').check();
    await starter.locator('[value="fan-guard"]').uncheck();
    const [starterFile] = await Promise.all([page.waitForEvent('download'), page.locator('#starter-export').click()]);
    const contents = await fs.readFile(await starterFile.path(), 'utf8');
    assert.match(contents, /"test-light"/);
    assert.match(contents, /"fan";"Noctua NF-A4x10 5V PWM";"1"/);
    assert.doesNotMatch(contents, /"fan-guard"|"ldd"|DigiKey/);
    assert.equal(await page.locator('[data-qty="fan"]').inputValue(), '2');
    assert.match(await page.locator('#selected').innerText(), /1866-3109-ND/);
    const [orderFile] = await Promise.all([page.waitForEvent('download'), page.locator('#export-csv').click()]);
    assert.match(await fs.readFile(await orderFile.path(), 'utf8'), /DigiKey · nur prüfen/);
    await page.locator('[data-remove="fan"]').press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.remove), 'fan-guard');
    await page.locator('[data-remove="ldd"]').press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.remove), 'fan-guard');
    await page.locator('#clear').click();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'selection-title');
    await page.locator('#category').selectOption('fog');
    assert.equal(await page.locator('.card').count(), 7);
    await page.locator('#search').fill('PMI');
    assert.equal(await page.locator('.card').count(), 6);
    await page.locator('#reset').click();
    await page.locator('#search').fill('Noctua NF-A4x10');
    assert.equal(await page.locator('.card').count(), 1);
    assert.match(await page.locator('.links a').last().getAttribute('rel'), /sponsored/);
    await page.locator('[data-add="fan"]').click();
    await page.locator('[data-qty="fan"]').fill('2');
    await page.locator('[data-qty="fan"]').blur();
    const selection = await downloadJSON(page, '#export-json');
    assert.equal(selection.items[0].qty, 2);
    assert.equal(selection.items[0].price_eur, null);
    await page.locator('#clear').click();
    await page.locator('#file').setInputFiles({name:'Merklist.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(selection))});
    await page.waitForFunction(() => document.querySelector('[data-qty="fan"]')?.value === '2');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'Catalog must fit mobile width');
    await page.screenshot({path:path.join(output, 'products-mobile.png'), fullPage:true});
    await page.setViewportSize({width:1440, height:1000});
    await page.locator('#reset').click();
    await page.locator('#category').selectOption('helmet');
    await page.screenshot({path:path.join(output, 'products-desktop.png'), fullPage:true});
    await page.goto(base + '/web/products/?guide=Documentation%2FGuides%2FMjolnir-Nebeltechnik.md');
    assert.equal(await page.locator('.card').count(), 6);
    assert.ok(await page.locator('.card').first().evaluate(card => card.getBoundingClientRect().top < innerHeight),
      'A link from a guide lands at its products, below the electronics starter');
    assert.equal(await page.locator('.selected-item').count(), 0, 'Catalog does not silently persist selection');
    await page.locator('#search').fill('does-not-exist');
    assert.equal(await page.locator('#empty').isVisible(), true);
    await page.locator('#reset').click();
    assert.equal(await page.locator('.card').count(), 54);

    // Main page: styles, fonts, markdown parser and sanitizer are served locally.
    const external = [];
    const recordExternal = request => { if (/^https?:/.test(request.url()) && !request.url().startsWith(base)) external.push(request.url()); };
    page.on('request', recordExternal);
    await page.goto(base + '/web/');
    await page.locator('.projects a[href="anleitungen/gebieter/"]').click();
    await page.locator('#doc[data-loaded="Documentation/Guides/Gebieter.md"]').waitFor();
    assert.equal(await page.locator('#journey-foot').isVisible(), false);
    await page.locator('#doc a[href*="Instagram.md#gebieter-und-spartans"]').click();
    await page.locator('#h-gebieter-und-spartans:focus').waitFor();
    assert.equal(await page.locator('#doc a[href*="instagram.com/p/DegYcguPQS8/"]').count(), 1);
    await page.locator('#doc a[href$="#schuhe-verschluesse-und-beweglichkeit"]').click();
    await page.locator('#h-schuhe-verschluesse-und-beweglichkeit:focus').waitFor();
    await page.locator('#doc a[href$="#magnete-an-der-schuhabdeckung"]').click();
    await page.locator('#h-magnete-an-der-schuhabdeckung:focus').waitFor();
    await page.locator('#breadcrumb a[href="#"]').click();
    for (const [variant, chapter] of Object.entries({
      V1: 'Start-Hier', V2: 'Authentizitaet-Referenz', V3: 'Mjolnir-Elektronik', V4: 'Mjolnir-Konfiguration'
    })) {
      await page.locator('[data-v="' + variant + '"]').click();
      assert.equal(await page.locator('#start-journey').getAttribute('href'), '#Documentation/Guides/' + chapter + '.md');
    }
    await page.locator('.cover-links [data-guide]').click();
    await page.locator('#doc[data-loaded="Documentation/Guides/Start-Hier.md"]').waitFor();
    assert.match(await page.locator('#doc').innerText(), /A4-Vorlage für die Unterarmprobe/);
    await page.locator('#nav a[data-guide="Documentation/Guides/Checklisten.md"]').click();
    const firstCheck = page.locator('#doc input[type="checkbox"]').first();
    await firstCheck.check();
    await page.reload();
    await firstCheck.waitFor();
    assert.ok(await firstCheck.isChecked());
    await page.locator('#print-guide').click();
    assert.match(page.url(), /anleitungen\/checkliste\/$/);
    const plain = await browser.newContext({javaScriptEnabled: false, viewport: {width: 320, height: 800}});
    const reader = await plain.newPage();
    reader.on('request', recordExternal);
    for (const slug of ['erster-bau', 'mark-vi-mark-vii', 'gebieter', 'requisiten', 'fahrzeuge', 'instagram']) {
      await reader.goto(base + '/web/');
      assert.ok(await reader.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      const link = reader.locator(`:is(.cover-copy, .source-links) a[href="anleitungen/${slug}/"]`);
      await link.click();
      assert.equal(reader.url(), base + '/web/anleitungen/' + slug + '/');
      assert.equal(await reader.locator('h1').count(), 1);
      assert.ok(await reader.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug);
    }
    await reader.goto(base + '/web/');
    await reader.locator('.cover-links [data-guide]').click();
    await reader.locator('#doc a[href="../3d-druck/"]').first().click();
    assert.match(await reader.title(), /3D-Druck/);
    assert.equal(await reader.locator('h1').count(), 1);
    assert.ok(await reader.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await reader.getByRole('link', {name: 'STL-Skalierungsrechner'}).click();
    assert.equal(await reader.locator('#calculator').isVisible(), false);
    assert.match(await reader.locator('main').innerText(), /99 × 82,5 mm/);
    await reader.goto(base + '/web/modelle/#probe');
    await reader.locator('#probe .plan summary').click();
    assert.equal(await reader.locator('#probe .plan li').count(), 3);
    assert.ok(await reader.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await plain.close();
    await page.goto(base + '/web/');
    await page.locator('.first-project').click();
    const opened = context.waitForEvent('page');
    await page.locator('#doc a[href$="werkstatt/#erste-platte"]').click();
    const plate = await opened;
    try {
      await plate.locator('#open-tips').waitFor();
      assert.equal(await plate.locator('#piece').inputValue(), 'open');
      for (const [name,value] of Object.entries({a:'180', b:'260', height:'170'})) {
        await plate.locator('#paper input[name=' + name + ']').fill(value);
      }
      await plate.locator('#paper button').click();
      assert.match(await plate.locator('#preview svg').textContent(), /Breite A 90 mm .*Breite B 130 mm .*Länge 170 mm/);
      await plate.locator('#paper input[name=b]').fill('400');
      await plate.locator('#paper button').click();
      assert.equal(await plate.locator('#print').isVisible(), false);
      assert.equal(await plate.locator('#preview svg').count(), 0);
    } finally { await plate.close(); }
    await page.goto(base + '/web/werkstatt/');
    const ring = page.locator('#paper input[name="b"]');
    await ring.fill('185');
    assert.equal(await page.locator('#print').isVisible(), false);
    await page.locator('#paper button').click();
    assert.match(await page.locator('#paper output').innerText(), /2 Bahnen/);
    assert.equal(await page.locator('#preview svg').getAttribute('width'), '210mm');
    for (const [part,count] of [['arm',1],['thigh',2],['calf',2]]) {
      await page.selectOption('#piece',part);
      assert.equal(await page.locator('#preview svg').count(),count);
      assert.equal(await page.locator('#downloads button').count(),count);
    }
    await page.locator('[name=calfB]').fill('391');
    await page.locator('#paper button').click();
    assert.match(await page.locator('#preview svg').last().textContent(), /B 391 mm/);
    await page.locator('#tabs [href="#gurte"]').click();
    assert.match(await page.locator('#straps output').innerText(), /noch 445 mm/);
    await page.locator('#tabs [href="#protokoll"]').click();
    await page.locator('#record [name=part]').fill('Unterarm R2');
    await page.locator('#record [name=notes]').fill('Kante kürzen');
    await page.locator('#record [name=grams]').fill('173.5');
    await page.locator('#record [name=paid]').fill('8.95');
    await page.locator('#record [name=evidence]').fill('Probe-R2.jpg');
    await page.locator('#record button').click();
    const workshop = await downloadJSON(page, '#save');
    assert.equal(workshop.entries[0].part, 'Unterarm R2');
    await page.reload();
    await page.locator('#load').setInputFiles({name:'werkstatt.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(workshop))});
    await page.locator('#entries li').waitFor();
    assert.equal(await ring.inputValue(), '185');
    assert.equal(await page.locator('#piece').inputValue(), 'calf');
    assert.equal(await page.locator('[name=calfB]').inputValue(), '391');
    assert.match(await page.locator('#entries li').innerText(),/173,5 g\n8,95 €\nProbe-R2.jpg/);
    const old = {version:1,values:{...workshop.values,paper:{a:'191',b:'272',height:'175'}},entries:[]};
    await page.locator('#load').setInputFiles({name:'alt.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(old))});
    await page.waitForFunction(() => document.getElementById('piece').value === 'forearm');
    assert.equal(await ring.inputValue(), '272');
    await page.locator('#load').setInputFiles({name:'neu.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(workshop))});
    await page.locator('#entries li').waitFor();
    await page.locator('#load').setInputFiles({name:'falsch.json', mimeType:'application/json', buffer:Buffer.from('{}')});
    await page.getByText('Unpassende Datei.', {exact:false}).waitFor();
    assert.equal(await page.locator('#entries li').count(),1);
    await page.goto(base + '/web/skalierung/');
    assert.match(await page.locator('#decision').innerText(), /10 mm zu lang/);
    const lengthInput = page.locator('input[name="tl"]');
    await lengthInput.fill('225,5');
    assert.equal(await page.locator('#result').isVisible(), false);
    await lengthInput.press('Enter');
    assert.match(await page.locator('#decision').innerText(), /5,5 mm/);
    await lengthInput.fill('0');
    await page.getByRole('button', {name: 'Berechnen', exact: true}).click();
    assert.equal(await lengthInput.getAttribute('aria-invalid'), 'true');
    assert.ok(await lengthInput.evaluate(node => node === document.activeElement));
    await page.locator('button[type="reset"]').click();
    await page.locator('#result').waitFor();
    assert.match(await page.locator('#decision').innerText(), /10 mm zu lang/);
    await page.goto(base + '/web/index.html#Documentation/Guides/Mjolnir-Nebeltechnik.md');
    await page.locator('.catalog-context').waitFor();
    assert.equal(await page.locator('.catalog-context li').count(), 6);
    await page.locator('.catalog-context a.btn').click();
    await page.locator('.card').first().waitFor();
    assert.equal(await page.locator('.card').count(), 6);
    await page.goto(base + '/web/index.html#Materials/Einkaufsliste-Links.md');
    await page.locator('#doc a[rel~="sponsored"]').first().waitFor();
    assert.match(await page.locator('#doc a[rel~="sponsored"]').first().textContent(), /Affiliate/);
    assert.equal(await page.locator('#doc a[href*="pololu.com"]').getAttribute('rel'), 'noopener noreferrer');
    // Existing bookmarks now lead to the accessible, offline part selector.
    const models = [];
    page.on('request', request => { if (/model-viewer|\.glb(?:$|[?#])/.test(request.url())) models.push(request.url()); });
    await page.goto(base + '/web/index.html#3d-viewer');
    await page.locator('.part-row[aria-selected="true"][data-id="helm"]').waitFor();
    assert.equal(await page.locator('model-viewer').count(), 0);
    await page.locator('.part-row[data-id="helm"]').press('ArrowDown');
    assert.equal(await page.locator('.part-row[aria-selected="true"]').getAttribute('data-id'), 'visier');
    await page.locator('#part-panel .pp-all').waitFor();
    await page.locator('.part-row[data-id="hud"]').click();
    assert.match(await page.locator('#part-panel').textContent(), /XREAL One Pro/);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(() => document.fonts.check('16px Barlow') && document.fonts.check('700 16px "Chakra Petch"')), true, 'Local fonts load');
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.hidden') || document.body).boxSizing), 'border-box', 'Local theme applies');
    assert.deepEqual(external, [], 'Main page loads nothing from third-party hosts');
    // Mobile: the closed menu is not reachable by keyboard, the skip link focuses the article and keeps the route.
    await page.setViewportSize({width: 390, height: 800});
    await page.goto(base + '/web/index.html#Documentation/Guides/Sicherheit.md');
    await page.locator('#doc h1').waitFor();
    await page.waitForFunction(() => getComputedStyle(document.querySelector('#sidebar')).visibility === 'hidden');
    await page.locator('#skip-link').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'doc');
    assert.match(page.url(), /#Documentation\/Guides\/Sicherheit\.md$/);
    await page.locator('#menu-toggle').click();
    await page.locator('#sidebar a.navlink').first().waitFor({state: 'visible'});
    await page.setViewportSize({width: 1440, height: 1000});
    assert.equal(await page.locator('#sidebar').evaluate(node => getComputedStyle(node).visibility), 'visible');
    page.off('request', recordExternal);
    await page.goto(base + '/web/index.html#ruestungsteile');
    await page.locator('.part-row[data-id="hud"]').click();
    await page.locator('#part-panel a[href="products/?part=hud"]').click();
    assert.deepEqual(models, [], 'No renderer or model requests');
    await page.locator('.card').first().waitFor();
    assert.equal(await page.locator('.card').count(), 3);
    await page.goto(base + '/web/index.html#product-catalog');
    await page.waitForURL('**/web/products/');

    // Bookmarks to merged guides land on the section that took over their content.
    await page.goto(base + '/web/index.html#Documentation/Guides/Elektronik-Batterie.md');
    await page.waitForURL('**#Documentation/Guides/Elektronik-Strombudget.md#batterie-strategien-fuer-einen-convention-tag');
    await page.locator('#doc h1').waitFor();
    assert.match(await page.locator('#doc h1').textContent(), /Strombedarf und Akkulaufzeit/);
    await page.waitForFunction(() => scrollY > 500);
    await page.goto(base + '/web/index.html#Documentation/Guides/Messblatt.md');
    await page.waitForURL('**#messblatt-aufnahme-in-sechs-schritten');

    // Rendered Markdown is untrusted: nothing in a guide may execute or restyle the page.
    const hostile = ['# Titel', '## Abschnitt Zwei', '<img src="x" onerror="window.__xss=1">', '<script>window.__xss=2</script>',
      '[klick](javascript:window.__xss=3)', '<a href="https://example.org/" onclick="window.__xss=4" id="search" style="position:fixed">extern</a>',
      '<iframe src="https://example.org/"></iframe>', '<form action="https://example.org/"><input type="text" name="q"><button>go</button></form>',
      '<svg><script>window.__xss=5</script></svg>', '<style>#doc{display:none}</style>', '- [ ] Aufgabe', '| A | B |\n| --- | --- |\n| 1 | 2 |',
      '[nach unten](#ziel-ganz-unten)', '[anderer Guide](Mjolnir-Nebeltechnik.md#grenzen)', '[raus](../../../../etc/passwd)',
      ...Array.from({length: 80}, (_, index) => 'Zeile ' + index), '## Ziel ganz unten', 'Ende'].join('\n\n');
    await page.route('**/Documentation/Guides/Xss-Fixture.md', route => route.fulfill({body: hostile, contentType: 'text/markdown'}));
    await page.setViewportSize({width: 1440, height: 700});
    await page.goto(base + '/web/index.html#Documentation/Guides/Xss-Fixture.md');
    await page.locator('#doc h1').waitFor();
    await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => window.__xss), undefined, 'No script from a guide runs');
    assert.equal(await page.locator('#doc script, #doc iframe, #doc form, #doc style, #doc button, #doc input:not([type="checkbox"])').count(), 0);
    assert.equal(await page.locator('#doc [onerror], #doc [onclick], #doc [style]').count(), 0);
    assert.equal(await page.locator('#search').evaluate(node => node.tagName), 'INPUT', 'Guide content cannot take over page ids');
    assert.equal(await page.locator('#doc').isVisible(), true);
    assert.equal(await page.locator('#doc a', {hasText: 'klick'}).getAttribute('href'), null);
    assert.equal(await page.locator('#doc a', {hasText: 'extern'}).getAttribute('rel'), 'noopener noreferrer');
    assert.equal(await page.locator('#doc input[type="checkbox"]').isEnabled(), true);
    assert.equal(await page.locator('#doc table td').count(), 2);
    assert.equal(await page.locator('#doc a', {hasText: 'anderer Guide'}).getAttribute('href'), '#Documentation/Guides/Mjolnir-Nebeltechnik.md#grenzen');
    assert.doesNotMatch(await page.locator('#doc a', {hasText: 'raus'}).getAttribute('href'), /\.\.\/\.\.\/\.\./);
    // Section links scroll inside the guide instead of routing to a missing document.
    assert.equal(await page.evaluate(() => scrollY), 0);
    await page.locator('#doc a', {hasText: 'nach unten'}).click();
    await page.waitForFunction(() => scrollY > 500);
    assert.equal(await page.locator('#doc h1').textContent(), 'Titel');
    assert.equal(await page.evaluate(() => location.hash), '#Documentation/Guides/Xss-Fixture.md#ziel-ganz-unten');
    await page.goto(base + '/web/index.html#README.md');
    await page.locator('#doc a[href$="#3a-neues-entwicklungsziel-ruestungslast-zum-boden"]').first().click();
    await page.waitForFunction(() => /Exoskelett/.test(document.querySelector('#doc h1')?.textContent || '') && scrollY > 500);
    // Malformed or escaping hashes show the not-found view instead of a blank page.
    for (const hash of ['#%', '#../../Other/x.md', '#https://example.org/x.md', '#unbekannte-ansicht']) {
      await page.goto(base + '/web/index.html');
      await page.evaluate(value => { location.hash = value; }, hash);
      await page.waitForFunction(() => document.querySelector('#doc h1')?.textContent === 'Nicht gefunden');
    }
    await page.setViewportSize({width: 390, height: 844});
    await page.goto(base + '/web/index.html#Documentation/Guides/Start-Hier.md');
    await page.locator('#doc h1').waitFor();
    assert.equal(await page.locator('#backdrop').evaluate(node => node.hasAttribute('onclick')), false);

    await page.goto(base + '/Code/Exhibition/');
    await page.locator('#demo').click();
    await page.locator('#project-file').setInputFiles({name: 'Suit-A.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(profile))});
    await page.waitForFunction(() => document.querySelector('#project-title').textContent === 'Suit-A');
    assert.equal(await page.locator('#status').textContent(), 'KEINE DATEN');
    await page.locator('#project-clear').click();
    assert.doesNotMatch(await page.locator('#project-title').textContent(), /Suit-A/);
    assert.deepEqual(errors, [], 'No uncaught browser errors');
    // Offline: after one online visit the shell and every guide of content.js are readable without network.
    const offlineContext = await browser.newContext({viewport: {width: 1280, height: 900}});
    const offlinePage = await offlineContext.newPage();
    await offlinePage.goto(base + '/web/index.html');
    await offlinePage.waitForFunction(() => Number(document.documentElement.dataset.offlineGuides) > 50, null, {timeout: 60000});
    await offlineContext.setOffline(true);
    await offlinePage.goto(base + '/web/index.html#Documentation/Guides/Sicherheit.md');
    await offlinePage.locator('#doc h1').waitFor();
    assert.equal(await offlinePage.evaluate(() => document.fonts.check('16px Barlow')), true, 'Fonts come from the offline cache');
    await offlinePage.goto(base + '/web/index.html#Documentation/Guides/Checklisten.md');
    await offlinePage.locator('#doc h1').waitFor();
    await offlinePage.goto(base + '/web/configurator/');
    await offlinePage.locator('h1').first().waitFor();
    await offlinePage.goto(base + '/web/werkstatt/');
    await offlinePage.locator('#preview svg').waitFor();
    await offlinePage.goto(base + '/web/budget/');
    await offlinePage.locator('#hybrid').click();
    await offlinePage.waitForFunction(() => document.querySelector('#reserved').textContent === '429,22 EUR');
    await offlinePage.goto(base + '/web/index.html#Documentation/Guides/Start-Hier.md');
    const diagram = offlinePage.locator('#doc img[src*="Skizzen/Unterarm.svg"]');
    await diagram.scrollIntoViewIfNeeded();
    await diagram.evaluate(image => image.decode());
    assert.ok(await diagram.evaluate(image => image.naturalWidth > 0));
    await offlinePage.goto(base + '/web/skalierung/');
    await offlinePage.locator('#calculator').waitFor();
    assert.equal(await offlinePage.locator('#factor').innerText(), '110 %');
    await offlineContext.close();

    console.log('Browser smoke passed: profile isolation, persistence consent, schema-upgrade backup, JSON round trips, sanitized guides, section links, route validation, CSP, budget totals, mobile width, product filters/affiliate/selection export-import, exhibition reset, offline guides.');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
