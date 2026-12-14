'use strict';

// Quick verification for safeDivide. Run with: node verify-math.js
const assert = require('node:assert');
const { safeDivide } = require('./math');

assert.strictEqual(safeDivide(10, 2), 5);
assert.strictEqual(safeDivide(-9, 3), -3);
assert.strictEqual(safeDivide(1, 4), 0.25);
assert.strictEqual(safeDivide(0, 5), 0);

const invalid = [
  [1, 0],
  [1, -0],
  [NaN, 1],
  [1, NaN],
  [Infinity, 1],
  [1, -Infinity],
  ['6', 2],
  [6, '2'],
  [null, 1],
  [1, undefined],
];
for (const [a, b] of invalid) {
  assert.throws(() => safeDivide(a, b), Error, `expected throw for (${String(a)}, ${String(b)})`);
}

console.log('safeDivide: all checks passed');
