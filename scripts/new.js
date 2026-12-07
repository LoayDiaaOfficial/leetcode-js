#!/usr/bin/env node
// Scaffold a new problem + test file.
// Usage: npm run new -- <problem-slug> [functionName]
// Example: npm run new -- contains-duplicate containsDuplicate

const fs = require('node:fs');
const path = require('node:path');

const [slug, fnArg] = process.argv.slice(2);

if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: npm run new -- <problem-slug> [functionName]');
  console.error('Slug must be kebab-case, e.g. contains-duplicate');
  process.exit(1);
}

// "contains-duplicate" -> "containsDuplicate"
const camel = slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const fn = fnArg || camel;

const root = path.join(__dirname, '..');
const problemFile = path.join(root, 'problems', `${slug}.js`);
const testFile = path.join(root, 'tests', `${slug}.test.js`);

for (const f of [problemFile, testFile]) {
  if (fs.existsSync(f)) {
    console.error(`Refusing to overwrite existing file: ${path.relative(root, f)}`);
    process.exit(1);
  }
}

fs.writeFileSync(
  problemFile,
  `/**
 * <number>. <Title> (<Difficulty>)
 * Pattern: <pattern>
 *
 * Idea:
 * Time: O(?)   Space: O(?)
 *
 * @param {*} input
 * @return {*}
 */
var ${fn} = function (input) {
  // paste your LeetCode solution here
};

module.exports = ${fn};
`
);

fs.writeFileSync(
  testFile,
  `const { test } = require('node:test');
const assert = require('node:assert/strict');
const ${fn} = require('../problems/${slug}');

test('${slug}', async (t) => {
  const cases = [
    { name: 'example 1', input: null, expected: null },
    // add the examples from the problem + your own edge cases
  ];

  for (const { name, input, expected } of cases) {
    await t.test(name, () => {
      assert.deepEqual(${fn}(input), expected);
    });
  }
});
`
);

console.log(`Created problems/${slug}.js and tests/${slug}.test.js`);
