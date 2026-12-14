/**
 * <number>. <Title> (<Difficulty>)
 * Pattern: <pattern>
 *
 * Idea:
 * Time: O(?)   Space: O(?)
 *
 * @param {string} s
 * @param {string} t
 * @return {*}
 */
var isAnagram = function (s, t) {
  // paste your LeetCode solution here
  let m = new Map();
  for (const char of s) {
    m.set(char, (m.get(char) || 0) + 1);
  }

  for (const char_compare of t) {
    m.set(char_compare, (m.get(char_compare) || 0) - 1);
  }

  for (const [key, value] of m) {
    if (value != 0) return false;
  }
  return true;
};

module.exports = isAnagram;
