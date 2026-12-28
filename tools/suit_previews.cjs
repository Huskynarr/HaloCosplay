/* Render share cards with the fonts already shipped with the guide.
 * NODE_PATH="$PWD/build/browser/node_modules" node tools/suit_previews.cjs */
'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require('playwright');
const {pages} = require('./suit_articles.cjs');
const {ARTICLES} = require('../web/content.js');
const root = path.join(__dirname, '../web');

async function asset(file, type) {
  const bytes = await fs.readFile(path.join(root, file));
  return 'data:' + type + ';base64,' + bytes.toString('base64');
}

async function render() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport: {width: 1200, height: 630}});
    await page.setContent(`<!doctype html><html lang="de"><meta charset="utf-8">
      <style>
      @font-face{font-family:Chakra;src:url("${await asset('fonts/chakra-petch-700.woff2','font/woff2')}")}
      @font-face{font-family:Barlow;src:url("${await asset('fonts/barlow-600.woff2','font/woff2')}")}
      body{margin:0;background:#0b1118;color:#f1f4f7;font:32px Barlow}
      main{position:relative;box-sizing:border-box;height:630px;border-top:12px solid #b6c391;
        display:flex;flex-direction:column;justify-content:space-between;padding:65px 72px;
        background:radial-gradient(ellipse at 87% 45%,#253548,transparent 58%)}
      header{color:#b6c391;letter-spacing:5px;font:34px Chakra}
      img{position:absolute;width:396px;right:47px;top:151px}
      h1{width:685px;margin:0;font:70px/1.09 Chakra;letter-spacing:-1.6px;text-wrap:balance}
      footer{border-top:2px solid #415464;padding-top:22px;display:flex;justify-content:space-between;color:#8ac7f3}
      span{color:#bdcad4}
      </style><main><header>HALO COSPLAY</header><h1></h1>
      <img alt="" src="${await asset('helmet.svg','image/svg+xml')}">
      <footer><strong></strong><span>Werkstatthandbuch</span></footer></main></html>`);
    const output = pages();
    for (const [file, html] of output) {
      const slug = file.split('/')[0];
      const title = html.match(/<h1[^>]*>(.*?)<\/h1>/)[1];
      const group = ARTICLES.find(page => page.slug === slug)?.group || 'Bauanleitungen';
      await page.evaluate(async ({title, group}) => {
        const heading = document.querySelector('h1');
        heading.innerHTML = title;
        document.querySelector('strong').textContent = group;
        await document.fonts.ready;
        await document.querySelector('img').decode();
        let size = 70;
        heading.style.fontSize = size + 'px';
        while (heading.scrollHeight > 322 || heading.scrollWidth > heading.clientWidth) {
          if (--size < 40) throw Error(title);
          heading.style.fontSize = size + 'px';
        }
      }, {title, group});
      await page.screenshot({path: path.join(root, 'anleitungen', path.dirname(file), 'vorschau.png')});
    }
    await page.close();
    console.log(output.size + ' share cards');
  } finally { await browser.close(); }
}
render().catch(error => { console.error(error); process.exitCode = 1; });
