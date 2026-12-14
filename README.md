# DSA Notes

## 2026-12-07: Contains Duplicate (LeetCode 217)

### Pattern: "Remember what I've seen" (Set)
Walk through the array once. Before adding each number, ask the Set:
"Have I seen this before?" If yes, it's a duplicate.

```js
var containsDuplicate = function (nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true;   // seen before -> duplicate
    seen.add(num);                    // first time -> remember it
  }
  return false;                       // no repeats found
};
```

- **Time:** O(n), one pass; `.has()` and `.add()` are O(1) on average
- **Space:** O(n), because the Set can hold every number
- **Alternative:** sort first, then compare neighbors. That's O(n log n) time but needs almost no extra memory.

---

## 2026-12-09: Valid Anagram (LeetCode 242)

### Pattern: "Count the letters" (Map)
Count each letter of `s` going up, then count each letter of `t` going down.
If the strings are anagrams, every count ends at exactly 0.

```js
var isAnagram = function (s, t) {
  const counts = new Map();
  for (const char of s) counts.set(char, (counts.get(char) || 0) + 1);
  for (const char of t) counts.set(char, (counts.get(char) || 0) - 1);
  for (const [, value] of counts) {
    if (value !== 0) return false;
  }
  return true;
};
```

- **Time:** O(n + m), where n and m are the lengths of `s` and `t`. Three loops one after another add up, and the third only runs over the Map's entries.
- **Space:** the Map holds one entry per *distinct* letter, not per character. With lowercase a-z that's at most 26, so effectively O(1). In general it's O(k) for k distinct characters.
- **Syntax:** `(map.get(x) || 0) + 1` means "the current count, or 0 if the key isn't there yet."
- **Remove `console.log` before submitting.** It slows big inputs a lot.

---

## 2026-12-14: Group Anagrams (LeetCode 49), my first Medium

### Pattern: "Compute a label, group by it" (Map of label -> array)
Give every word a label that is identical for all of its anagrams, then use the label as a Map key and collect the words under it. No comparing words with each other.

How I got there:
- First idea: compare each word against every existing group. That's slow (a loop over words inside a loop over groups) and Maps can't be compared by content.
- Second idea: sum the ASCII codes. Wrong: `"ad"` and `"bc"` both sum to 197.
- Third idea: letter counts as a string, with the word sorted first so the order is always the same. Works, but the sort costs O(k log k).
- Final: a 26-slot array where the slot is fixed by the letter, so no sort is needed.

```js
var groupAnagrams = function (strs) {
  const groups = new Map();
  for (const word of strs) {
    const counts = new Array(26).fill(0);
    for (const char of word) {
      counts[char.charCodeAt(0) - 97]++;   // 'a' -> slot 0, 'b' -> slot 1 ...
    }
    const key = counts.join('-');          // separator is essential, see traps
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);            // push the ORIGINAL word
  }
  return [...groups.values()];
};
```

- **Time:** O(n · k), where n is the number of words and k is the longest word's length. The sorted version was O(n · k log k).
- **Space:** O(n · k), because the result stores every word.
- **Big-O rule:** nested loops only multiply to O(n²) if both run over the *same* size. Here the outer loop runs over words (n) and the inner loop over letters (k), so it's O(n · k).

### Traps I hit
1. **`push` returns the new length, not the array.** `map.set(key, map.get(key).push(x))` overwrites the array with a number, and the next `.push` fails with "push is not a function". Just call `map.get(key).push(x)`. `get` returns the real array, not a copy.
2. **`join('')` can collide.** `[1, 12]` and `[11, 2]` both become `"112"`. Always join with a separator such as `-`. Test case: `['abbbbbbbbbbbb', 'aaaaaaaaaaabb']` must give two separate groups.
3. **Maps remember insertion order.** `"eat"` gives `e1a1t1` and `"tea"` gives `t1e1a1`, so a Map turned into a string needs sorting first, or a fixed-position array like the one above.
4. **Dead code:** I left an unused `tempMap` after switching to the array. Remove leftovers.
5. **Tests:** group order and word order inside a group don't matter on LeetCode, so sort both levels before comparing in `deepEqual`.

---

## JavaScript things I learned

### `for...of` vs `for...in`
| | Gives you | Use for |
| --- | --- | --- |
| `for (const v of arr)` | the **values** | arrays, strings, Sets, Maps |
| `for (const k in obj)` | the **keys** (indexes as strings) | object property names |

`for...in` is meant for objects, and it works on arrays only because indexes are property names. Always declare the loop variable (`const`), or it becomes an accidental global.

### Set vs Map
| | Stores | Answers |
| --- | --- | --- |
| `Set` | values only | "Have I seen this?" |
| `Map` | key -> value | "What do I know about this?" (a count, a list, an index) |

- Update a Map value by calling `set` again with the same key. Reading a Map: `for (const [k, v] of map)`, `map.values()`, `map.keys()`.
- `[...map]` gives `[key, value]` pairs. Use `[...map.values()]` for just the values.

### Reference vs value
Objects (Maps, Sets, arrays) are compared **by reference**, so `new Set([1]) === new Set([1])` is `false`, and an array or Map used as a Map key won't be found again. Turn it into a string first (for example with `join`) to compare by value. Sets also drop counts, so `new Set('aab')` equals `new Set('abb')`.

### Strings and characters
- Sort a string: `[...word].sort().join('')`
- `'c'.charCodeAt(0) - 97` gives the letter's slot in the alphabet (`a` = 0 ... `z` = 25)
- `push` changes an array in place and returns the new length

### Complexity cheat sheet
1. Name your input sizes (n, m, k) first.
2. For each loop, ask what it runs over.
3. Sequential loops add. Nested loops multiply only if they run over the same size.
4. Drop constants (26 slots is O(1)) and smaller terms.
5. For space, ask what grows with the input. Loop variables and fixed-size arrays don't count.

### LeetCode's "Beats %" is noise
The same code can score 20% one run and 70% the next. Focus on the Big-O and whether I can explain the solution.

---
**Re-solve test:** close this note and write each solution from memory. If I can, it's learned.