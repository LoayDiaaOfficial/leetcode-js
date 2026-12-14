const { test } = require("node:test");
const assert = require("node:assert/strict");
const isAnagram = require("../problems/valid-anagram");

test("valid-anagram", async (t) => {
  const cases = [
    { name: "example 1", s: "anagram", t: "nagaram", expected: true },
    { name: "example 2", s: "rat", t: "car", expected: false },
    { name: "different lengths", s: "ab", t: "a", expected: false },
    {
      name: "same letters, different counts",
      s: "aab",
      t: "abb",
      expected: false,
    },
    { name: "identical", s: "abc", t: "abc", expected: true },
  ];

  for (const { name, s, t: other, expected } of cases) {
    await t.test(name, () => {
      assert.equal(isAnagram(s, other), expected);
    });
  }
});
