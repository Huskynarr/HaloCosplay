'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {pattern, patternPages, openPlate, sheets, bands, helmet, filament} = require('../../web/werkstatt/workshop.js');

test('shin panels share a measured calf ring and line up through each change of taper', () => {
  const pages = patternPages([245,385,335],[210,105]);
  assert.deepEqual(pages.map(p => [p.from,p.to,p.count,p.first]), [['A','B',3,'B'],['B','C',3,'A']]);
  assert.equal(pages[0].b,pages[1].a);
  assert.equal(pages[1].a,385);
  assert.deepEqual(patternPages([265,320],[175]).map(p => p.count),[2]);
});
test('long thigh panels split without altering circumference or slant length', () => {
  const pages = patternPages([410,565],[325]);
  assert.deepEqual(pages.map(p => [p.from,p.to]), [['A','A1'],['A1','B']]);
  assert.equal(pages[0].b,487.5);
  assert.equal(pages[0].b,pages[1].a);
  assert.ok(pages.every(p => p.width <= 178 && p.depth <= 232 && p.count === 4));
  assert.ok(Math.abs(pages[0].slant+pages[1].slant-Math.hypot(325,155/(2*Math.PI))) < 1e-8);
  assert.equal(patternPages([410,565],[]),null);
  assert.equal(patternPages([410,0],[325]),null);
});

test('conical panels recover the measured end circumferences and fit the page', () => {
  for (const [a,b,h] of [[185,275,190],[275,185,190],[220,221,200],[600,700,140]]) {
    const panel = pattern(a,b,h);
    assert.ok(panel.width <= 178 && panel.depth <= 232);
    assert.equal(panel.first, a > b ? 'A' : 'B');
    const radii = Array.from(panel.path.matchAll(/A ([\d.]+)/g), match => Number(match[1]));
    const sweep = panel.arc / panel.count;
    assert.ok(Math.abs(radii[0] * sweep * panel.count - Math.max(a,b)) < 1e-8);
    assert.ok(Math.abs(radii[1] * sweep * panel.count - Math.min(a,b)) < 1e-8);
    assert.ok(Math.abs(radii[0] - radii[1] - panel.slant) < 1e-8);
    assert.ok(Math.abs(Math.hypot((a-b)/(2*Math.PI),h) - panel.slant) < 1e-8);
  }
});
test('equal circumferences give rectangles and an oversized sheet is never silently shrunk', () => {
  const panel = pattern(200,200,125);
  assert.equal(panel.width,100);
  assert.equal(panel.depth,125);
  assert.doesNotMatch(panel.path,/NaN|Infinity|A /);
  assert.equal(pattern(260,340,350),null);
});
test('sheet orientation, whole rolls and existing stock count toward the purchase', () => {
  assert.deepEqual(sheets(500,1000,180,240,11,1),{perSheet:10,total:2,buy:1,rotate:true});
  assert.equal(sheets(500,1000,501,502,3,0),null);
  assert.deepEqual(filament(1150,250,300,1000),{need:1100,rolls:2});
  assert.deepEqual(filament(500,0,600,1000),{need:0,rolls:0});
});
test('two asymmetric pads use real thickness and remnants cannot be spliced into a strap', () => {
  assert.equal(helmet(190,168,12,6),4);
  assert.equal(helmet(235,220,10,8),-3);
  assert.deepEqual(bands(325,35,50,2,500),{cut:445,total:890,buy:445});
  assert.equal(bands(325,35,50,2,890).buy,0);
});

test('open forearm matches the beginner example without scaling to fit A4', () => {
  const [page] = openPlate(180,260,170);
  assert.equal(page.path, 'M 40 64 H 170 L 150 234 H 60 Z');
  assert.equal(page.count, 1);
  assert.equal(page.first, 'B');
  assert.equal(openPlate(180,357,170), null);
  assert.equal(openPlate(180,260,233), null);
  assert.equal(openPlate(0,200,170), null);
  assert.equal(openPlate(250.5,220,150), null);
});
