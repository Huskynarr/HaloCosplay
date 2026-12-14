'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {measure, compare} = require('../../web/skalierung/scale.js');
const arm = {w: 9000, d: 7500, l: 20000, tw: 9900, td: 7800, tl: 21000};

test('slicer measurements allow comma and point without units or ambiguous grouping', () => {
  assert.equal(measure(' 85,6 '), 8560);
  assert.equal(measure('85.06'), 8506);
  for (const value of ['', '0', '-5', 'Infinity', '1e3', '3,000', '2.5.0', '12 cm', '12345']) {
    assert.equal(measure(value), null, value);
  }
});

test('the guide example needs 110 percent but overhangs by 10 mm', () => {
  assert.deepEqual(compare(arm), {
    percent: 110, limiting: 'width', scaled: [99, 82.5, 220],
    target: [99, 78, 210], remaining: -10, feasible: false,
  });
});

test('depth can govern the scale, including when scaling down', () => {
  const result = compare({...arm, tw: 7200, td: 6750, tl: 18000});
  assert.equal(result.percent, 90);
  assert.equal(result.limiting, 'depth');
  assert.equal(result.remaining, 0);
  assert.equal(result.feasible, true);
  assert.equal(compare({...arm, td: 8250}).limiting, 'both');
});

test('distinguish a slicer rounding conflict from incompatible dimensions', () => {
  const result = compare({...arm, tw: 9901, tl: 22010});
  assert.equal(result.percent, 110.1);
  assert.equal(result.feasible, true);
  assert.equal(result.remaining, -0.1);
});
