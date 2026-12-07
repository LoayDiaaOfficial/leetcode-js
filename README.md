# leetcode-js

A tiny local setup for checking LeetCode solutions before (or after) you submit them.
No dependencies: it uses Node's built-in test runner (Node 18+).

## Layout

```
problems/   one file per problem, exports the solution function
tests/      one *.test.js per problem, with the examples + your edge cases
helpers/    ListNode / TreeNode and array <-> structure converters
scripts/    new.js scaffolds a problem + test pair
```

## Daily workflow

1. Add a new problem:
   ```
   npm run new -- contains-duplicate
   ```
   This creates `problems/contains-duplicate.js` and `tests/contains-duplicate.test.js`.
2. Fill in the test cases (copy the examples from LeetCode, then add edge cases:
   empty input, single element, duplicates, negatives, large values).
3. Start watch mode in a terminal and solve the problem:
   ```
   npm run test:watch
   ```
4. When all tests pass, paste the function into LeetCode and submit.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Run every test |
| `npm run test:watch` | Re-run on every save |
| `node --test tests/two-sum.test.js` | Run a single problem |
| `npm run new -- <slug> [fnName]` | Scaffold a new problem |

## Tips

- **Linked lists and trees:** use `listFromArray`, `listToArray`, `treeFromArray`,
  `treeToArray` from `helpers/structures.js` so you can write tests in LeetCode's
  array format. See `tests/reverse-linked-list.test.js`.
- **Multiple valid answers:** if LeetCode accepts any order, sort before comparing
  (see `tests/two-sum.test.js`).
- **Keep the same function name** LeetCode gives you so pasting back is a straight copy.
  Only the `module.exports` line at the bottom is local-only.
- **Timing:** to check a solution on a big input, add a test that generates something
  like 100,000 elements and see whether it finishes quickly.
