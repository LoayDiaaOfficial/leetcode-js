const { test } = require("node:test");
const assert = require("node:assert/strict");
const containsDuplicate = require("../problems/contains-duplicate");

test("contains-duplicate", async (t) => {
  const cases = [
    { name: "example 1", input: [1, 2, 3, 1], expected: true },
    { name: "example 2", input: [1, 2, 3, 4], expected: false },
    {
      name: "example 3",
      input: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2],
      expected: true,
    },
    { name: "single element", input: [7], expected: false },
    { name: "negatives", input: [-1, -2, -1], expected: true },
  ];

  for (const { name, input, expected } of cases) {
    await t.test(name, () => {
      assert.deepEqual(containsDuplicate(input), expected);
    });
  }
});
