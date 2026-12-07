const { test } = require('node:test');
const assert = require('node:assert/strict');
const reverseList = require('../problems/reverse-linked-list');
const { listFromArray, listToArray } = require('../helpers/structures');

test('reverse-linked-list', async (t) => {
  const cases = [
    { name: 'example 1', input: [1, 2, 3, 4, 5], expected: [5, 4, 3, 2, 1] },
    { name: 'example 2', input: [1, 2], expected: [2, 1] },
    { name: 'empty list', input: [], expected: [] },
    { name: 'single node', input: [7], expected: [7] },
  ];

  for (const { name, input, expected } of cases) {
    await t.test(name, () => {
      assert.deepEqual(listToArray(reverseList(listFromArray(input))), expected);
    });
  }
});
