const { test } = require('node:test');
const assert = require('node:assert/strict');
const isValid = require('../problems/valid-parentheses');

test('valid-parentheses', async (t) => {
  const cases = [
    { name: 'simple pair', input: '()', expected: true },
    { name: 'all three types', input: '()[]{}', expected: true },
    { name: 'mismatched', input: '(]', expected: false },
    { name: 'nested', input: '{[]}', expected: true },
    { name: 'wrong order', input: '([)]', expected: false },
    { name: 'only opener', input: '(', expected: false },
    { name: 'only closer', input: ')', expected: false },
  ];

  for (const { name, input, expected } of cases) {
    await t.test(name, () => {
      assert.equal(isValid(input), expected);
    });
  }
});
