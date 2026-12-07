/**
 * <number>. <Title> (<Difficulty>)
 * Pattern: <pattern>
 *
 * Idea:
 * Time: O(?)   Space: O(?)
 *
 * @param {*} input
 * @return {*}
 */
var containsDuplicate = function (input) {
  // paste your LeetCode solution here
  const seen = new Set();
  for (const num of input) {
    if (seen.has(num)) {
      return true;
    } else {
      seen.add(num);
    }
  }
  return false;
};

module.exports = containsDuplicate;
