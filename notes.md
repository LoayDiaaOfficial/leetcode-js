# DSA Notes

## 2026-12-07: Contains Duplicate (LeetCode 217)

### Pattern: "Remember what I've seen" (Set)

Walk through the array once. Before adding each number, ask the Set:
"Have I seen this before?" If yes, it's a duplicate.

```js
var containsDuplicate = function (nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true; // seen before -> duplicate
    seen.add(num); // first time -> remember it
  }
  return false; // no repeats found
};
```

- **Time:** O(n), one pass; `.has()` and `.add()` are O(1) on average
- **Space:** O(n), because the Set can hold every number
- **Alternative:** sort first, then compare neighbors. That's O(n log n) time but needs almost no extra memory.

---

### 1. `for...of` vs `for...in`

|                        | Gives you                                  | Use for                     |
| ---------------------- | ------------------------------------------ | --------------------------- |
| `for (const v of arr)` | the **values**                             | arrays (the default choice) |
| `for (const i in arr)` | the **indexes**, as strings (`"0"`, `"1"`) | object keys                 |

Memory trick: **in** = **in**dexes, **of** = values.

### 2. Set vs Map

|       | Stores             | Answers the question                             |
| ----- | ------------------ | ------------------------------------------------ |
| `Set` | values only        | "Have I seen this?"                              |
| `Map` | key -> value pairs | "What do I know about this?" (a count, an index) |

```js
const s = new Set();
s.add(5);
s.has(5); // true
const m = new Map();
m.set("a", 1);
m.get("a"); // 1
```

Use a **Set** for Contains Duplicate, and a **Map** for counting (Valid Anagram) or remembering indexes (Two Sum).

### 3. Always declare the loop variable

```js
for (const num of nums) { ... }   // correct
for (num of nums) { ... }         // wrong: creates an accidental global
```

### 4. LeetCode's "Beats %" is noise

Same code can score 20% one run and 70% the next. Focus on the complexity (Big-O) and on whether I can explain the solution, not the percentile.

---

**Re-solve test:** close this note and write the solution from memory. If I can, it's learned.
