'use strict';

const assert = require('node:assert/strict');
const { sum } = require('./sum');

// Empty list
assert.equal(sum([]), 0);

// Normal behaviour
assert.equal(sum([5]), 5);
assert.equal(sum([1, 2, 3, 4]), 10);
assert.equal(sum([-1, -2, 3]), 0);
assert.equal(sum([1.5, 2.25]), 3.75);

// Sparse arrays: holes are undefined and must be rejected
assert.throws(() => sum([1, , 3]), /index 1 must be a finite number/);

// Invalid elements
const bad = [NaN, Infinity, -Infinity, '5', null, undefined, {}, 5n];
for (const b of bad) {
  assert.throws(() => sum([1, b]), /index 1 must be a finite number/, `element=${typeof b}`);
}

// Invalid argument
for (const b of [undefined, null, 5, '123', { length: 0 }]) {
  assert.throws(() => sum(b), /must be an array/);
}

console.log('sum: all tests passed');
