'use strict';

function assertFiniteNumber(name, v) {
  if (typeof v !== 'number' || !Number.isFinite(v)) {
    // Never stringify `v`: it may run user-defined conversion code.
    throw new Error(`clamp: ${name} must be a finite number`);
  }
}

/**
 * Clamp `value` into the inclusive range [min, max].
 * Throws an Error if any argument is not a finite number or if min > max.
 */
function clamp(value, min, max) {
  assertFiniteNumber('value', value);
  assertFiniteNumber('min', min);
  assertFiniteNumber('max', max);
  if (min > max) {
    throw new Error(`clamp: min (${min}) must not be greater than max (${max})`);
  }
  return Math.min(Math.max(value, min), max);
}

module.exports = { clamp };
module.exports.default = clamp;
