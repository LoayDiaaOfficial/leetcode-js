const { test } = require('node:test');
const assert = require('node:assert/strict');
const twoSum = require('../problems/two-sum');

// Order of the returned indices doesn't matter on LeetCode, so sort before comparing.
const sorted = (arr) => [...arr].sort((a, b) => a - b);

test('two-sum', async (t) => {
  const cases = [
    { name: 'example 1', nums: [2, 7, 11, 15], target: 9, expected: [0, 1] },
    { name: 'example 2', nums: [3, 2, 4], target: 6, expected: [1, 2] },
    { name: 'example 3 (duplicates)', nums: [3, 3], target: 6, expected: [0, 1] },
    { name: 'negative numbers', nums: [-3, 4, 3, 90], target: 0, expected: [0, 2] },
  ];

  for (const { name, nums, target, expected } of cases) {
    await t.test(name, () => {
      assert.deepEqual(sorted(twoSum(nums, target)), expected);
    });
  }
});
