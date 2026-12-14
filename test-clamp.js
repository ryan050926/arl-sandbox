'use strict';

const assert = require('node:assert/strict');
const { clamp } = require('./clamp');

// Normal behaviour
assert.equal(clamp(5, 0, 10), 5);
assert.equal(clamp(-5, 0, 10), 0);
assert.equal(clamp(15, 0, 10), 10);
assert.equal(clamp(0, 0, 10), 0);
assert.equal(clamp(10, 0, 10), 10);
assert.equal(clamp(3, 3, 3), 3);
assert.equal(clamp(-1.5, -2.5, -0.5), -1.5);

// Invalid arguments
const bad = [NaN, Infinity, -Infinity, '5', null, undefined, {}, 5n];
for (const b of bad) {
  assert.throws(() => clamp(b, 0, 10), Error, `value=${String(b)}`);
  assert.throws(() => clamp(5, b, 10), Error, `min=${String(b)}`);
  assert.throws(() => clamp(5, 0, b), Error, `max=${String(b)}`);
}

// Rejected objects with throwing conversion methods must still yield an Error
const hostile = {
  toString() { throw 'boom'; },
  valueOf() { throw 'boom'; },
  [Symbol.toPrimitive]() { throw 'boom'; },
};
for (const args of [[hostile, 0, 10], [5, hostile, 10], [5, 0, hostile]]) {
  assert.throws(() => clamp(...args), (err) => err instanceof Error && /must be a finite number/.test(err.message));
}

// min > max
assert.throws(() => clamp(5, 10, 0), /min .* must not be greater than max/);

console.log('clamp: all tests passed');
