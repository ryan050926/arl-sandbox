'use strict';

/**
 * Return the sum of an array of numbers. An empty array sums to 0.
 * Throws an Error if `numbers` is not an array or contains a value
 * that is not a finite number.
 */
function sum(numbers) {
  if (!Array.isArray(numbers)) {
    throw new Error('sum: argument must be an array');
  }
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    const n = numbers[i];
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      // Never stringify `n`: it may run user-defined conversion code.
      throw new Error(`sum: element at index ${i} must be a finite number`);
    }
    total += n;
  }
  return total;
}

module.exports = { sum };
module.exports.default = sum;
