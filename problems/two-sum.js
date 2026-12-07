/**
 * 1. Two Sum (Easy)
 * Pattern: Arrays & Hashing
 *
 * Idea: store each number's index in a Map; for every num, check whether
 * (target - num) was already seen.
 * Time: O(n)   Space: O(n)
 *
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
};

module.exports = twoSum;
