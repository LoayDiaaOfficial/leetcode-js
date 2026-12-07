/**
 * 20. Valid Parentheses (Easy)
 * Pattern: Stack
 *
 * Idea: push opening brackets; on a closing bracket the top of the stack
 * must be its matching opener.
 * Time: O(n)   Space: O(n)
 *
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
};

module.exports = isValid;
