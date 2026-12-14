'use strict';

/**
 * Divide a by b, rejecting invalid input.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @throws {Error} if a or b is not a finite number, or if b === 0
 */
function safeDivide(a, b) {
  if (typeof a !== 'number' || !Number.isFinite(a)) {
    throw new Error(`safeDivide: dividend must be a finite number, got ${String(a)}`);
  }
  if (typeof b !== 'number' || !Number.isFinite(b)) {
    throw new Error(`safeDivide: divisor must be a finite number, got ${String(b)}`);
  }
  if (b === 0) {
    throw new Error('safeDivide: division by zero');
  }
  return a / b;
}

module.exports = { safeDivide };
