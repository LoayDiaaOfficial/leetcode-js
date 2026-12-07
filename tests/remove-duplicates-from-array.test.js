const { test } = require('node:test');
const assert = require('node:assert/strict');
const removeDuplicates = require('../problems/duplicate-array');

test('remove-duplicates-from-array', async (t) => {
  const cases = [
    { name: 'example 1', input: [0,0,1,1,2], expected: 3 },
    { name: 'example 2', input: [1,1,2], expected: 2 },
    { name: 'example 3', input: [1,2,3,4,5], expected: 5 },
    { name: 'example 4', input: [1,1,1,1,1], expected: 1 },
    { name: 'example 5', input: [1,2,2,3,3,3,4,4,4,4], expected: 4 },
    { name: 'example 6', input: [1,2,3,4,5,6,7,8,9,10], expected: 10 },
    { name: 'example 7', input: [1,2,3,4,5,6,7,8,9,10], expected: 10 },
  ];

  for (const { name, input, expected } of cases) {
    await t.test(name, () => {
      assert.equal(removeDuplicates(input), expected);
    });
  }
});
