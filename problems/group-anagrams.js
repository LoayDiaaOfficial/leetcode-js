/**
 * <number>. <Title> (<Difficulty>)
 * Pattern: <pattern>
 *
 * Idea:
 * Time: O(?)   Space: O(?)
 *
 * @param {*} strs
 * @return {*}
 */
var groupAnagrams = function (strs) {
  const groupAnagrams = new Map();
  for (let i = 0; i < strs.length; i++) {
    const tempArray = new Array(26).fill(0);
    for (const char of strs[i]) {
      tempArray[char.charCodeAt(0) - 97]++;
    }
    const tempStr = tempArray.join('-');
    if (groupAnagrams.has(tempStr)) {
      groupAnagrams.get(tempStr).push(strs[i]);
    } else {
      groupAnagrams.set(tempStr, []);
      groupAnagrams.get(tempStr).push(strs[i]);
    }
  }
  return [...groupAnagrams.values()];
};

module.exports = groupAnagrams;
