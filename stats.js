'use strict';

/**
 * Return the arithmetic mean of `nums`.
 * Throws an Error unless `nums` is a non-empty array (without holes) whose
 * elements are all finite numbers.
 */
function average(nums) {
  if (!Array.isArray(nums)) {
    // Never stringify `nums`: it may run user-defined conversion code.
    throw new Error('average: nums must be an array');
  }
  const n = nums.length;
  if (n === 0) {
    throw new Error('average: nums must not be empty');
  }

  // Read each element exactly once (getters / mutation safety) and use an
  // indexed loop so holes in sparse arrays are detected, not skipped.
  const values = new Array(n);
  for (let i = 0; i < n; i++) {
    if (!(i in nums)) {
      throw new Error(`average: nums must not contain holes (index ${i})`);
    }
    const v = nums[i];
    if (typeof v !== 'number' || !Number.isFinite(v)) {
      throw new Error(`average: element at index ${i} must be a finite number`);
    }
    values[i] = v;
  }

  let sum = 0;
  for (let i = 0; i < n; i++) sum += values[i];
  if (Number.isFinite(sum)) return sum / n;

  // The plain sum overflowed; scale each term first so the result stays finite.
  let mean = 0;
  for (let i = 0; i < n; i++) mean += values[i] / n;
  return mean;
}

module.exports = { average };
module.exports.default = average;
