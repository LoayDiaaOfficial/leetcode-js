const { test } = require('node:test');
const assert = require('node:assert/strict');
const groupAnagrams = require('../problems/group-anagrams');

// Group order and word order inside a group don't matter on LeetCode,
// so sort both levels before comparing.
const normalize = (groups) =>
  groups
    .map((g) => [...g].sort())
    .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));

test('group-anagrams', async (t) => {
  const cases = [
    {
      name: 'example 1',
      strs: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'],
      expected: [['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']],
    },
    { name: 'empty string', strs: [''], expected: [['']] },
    { name: 'single word', strs: ['a'], expected: [['a']] },
    {
      name: 'no anagrams',
      strs: ['abc', 'def', 'ghi'],
      expected: [['abc'], ['def'], ['ghi']],
    },
    {
      name: 'all in one group',
      strs: ['abc', 'bca', 'cab'],
      expected: [['abc', 'bca', 'cab']],
    },
    { name: 'duplicate words', strs: ['a', 'a'], expected: [['a', 'a']] },
    { name: 'multiple empty strings', strs: ['', ''], expected: [['', '']] },
    {
      name: 'same letters, different counts',
      strs: ['aab', 'abb', 'bab'],
      expected: [['aab'], ['abb', 'bab']],
    },
  ];

  for (const { name, strs, expected } of cases) {
    await t.test(name, () => {
      assert.deepEqual(normalize(groupAnagrams(strs)), normalize(expected));
    });
  }
});