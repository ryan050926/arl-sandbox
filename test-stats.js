'use strict';

const assert = require('node:assert/strict');
const { average } = require('./stats');
const statsModule = require('./stats');

// Exports
assert.equal(typeof average, 'function');
assert.equal(statsModule.default, average);

// Normal behaviour
assert.equal(average([5]), 5);
assert.equal(average([1, 2, 3, 4]), 2.5);
assert.equal(average([-1, -2, -3]), -2);
assert.equal(average([0, 0, 0]), 0);
assert.equal(average([-5, 5]), 0);
assert.ok(Math.abs(average([0.1, 0.2, 0.3]) - 0.2) < 1e-12);

// Large finite values must not overflow to Infinity
assert.equal(average([Number.MAX_VALUE, Number.MAX_VALUE]), Number.MAX_VALUE);
assert.equal(average([-Number.MAX_VALUE, -Number.MAX_VALUE]), -Number.MAX_VALUE);
assert.equal(average([Number.MAX_VALUE, -Number.MAX_VALUE]), 0);

// Input does not get mutated
const input = [3, 1, 2];
average(input);
assert.deepEqual(input, [3, 1, 2]);

// Invalid `nums`
const notArrays = [
  null, undefined, 0, 1, 'abc', '', true, 5n, Symbol('x'), {}, () => {},
  { length: 2, 0: 1, 1: 2 }, new Set([1, 2]), new Float64Array([1, 2]),
];
for (const b of notArrays) {
  assert.throws(() => average(b), (err) => err instanceof Error && /must be an array/.test(err.message));
}
assert.throws(() => average(), /must be an array/);
assert.throws(() => average([]), /must not be empty/);

// Invalid elements
const badElems = [NaN, Infinity, -Infinity, '5', '', true, false, null, undefined, {}, [], 5n, Symbol('y')];
for (const b of badElems) {
  assert.throws(() => average([b]), /must be a finite number/, `elem=${typeof b}`);
  assert.throws(() => average([1, 2, b]), /index 2 must be a finite number/, `elem=${typeof b}`);
}

// Sparse arrays
assert.throws(() => average([1, , 3]), /holes/); // eslint-disable-line no-sparse-arrays
assert.throws(() => average(new Array(2)), /holes/);

// Hostile objects with throwing conversion methods must still yield an Error
const hostile = {
  toString() { throw 'boom'; },
  valueOf() { throw 'boom'; },
  [Symbol.toPrimitive]() { throw 'boom'; },
};
assert.throws(() => average(hostile), (err) => err instanceof Error && /must be an array/.test(err.message));
assert.throws(() => average([1, hostile]), (err) => err instanceof Error && /must be a finite number/.test(err.message));

// Getter-backed elements are read exactly once
let reads = 0;
const tricky = [1, 2];
Object.defineProperty(tricky, 1, {
  get() { reads++; return reads === 1 ? 3 : 'not a number'; },
});
assert.equal(average(tricky), 2);
assert.equal(reads, 1);

console.log('stats: all tests passed');
