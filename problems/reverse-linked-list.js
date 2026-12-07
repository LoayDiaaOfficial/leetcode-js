/**
 * 206. Reverse Linked List (Easy)
 * Pattern: Linked List
 *
 * Idea: walk the list once, pointing each node back at the previous one.
 * Time: O(n)   Space: O(1)
 *
 * Definition for singly-linked list (provided by LeetCode, see helpers/structures.js):
 * function ListNode(val, next) {
 *   this.val = (val===undefined ? 0 : val)
 *   this.next = (next===undefined ? null : next)
 * }
 *
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function (head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
};

module.exports = reverseList;
