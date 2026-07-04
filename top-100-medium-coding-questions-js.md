# Top 100 Medium-Level Coding Interview Questions — JavaScript Solutions

A curated set of 100 medium-difficulty coding problems (LeetCode-style), grouped by pattern/category, each with the problem framing, approach explanation, and a working JavaScript solution with time/space complexity noted where useful.

**Categories covered:**
1. Arrays (Q1–14)
2. Strings (Q15–28)
3. Linked Lists (Q29–38)
4. Trees & BSTs (Q39–50)
5. Dynamic Programming (Q51–62)
6. Backtracking (Q63–70)
7. Graphs (Q71–80)
8. Stacks, Queues & Heaps (Q81–88)
9. Sorting & Searching (Q89–94)
10. Two Pointers, Sliding Window & Hashing (Q95–100)
# Top 100 Medium-Level Coding Questions with JavaScript Solutions

---

## SECTION 1: ARRAYS (1–14)

### 1. Two Sum (variant: return all pairs, or with sorted array using two pointers)
**Problem**: Given an array and a target, find indices of two numbers that add up to target.
```js
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}
```
**Approach**: Hash map stores value→index; O(n) time, O(n) space.

### 2. Three Sum
**Problem**: Find all unique triplets that sum to zero.
```js
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue; // skip duplicates
    let left = i + 1, right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++; right--;
      } else if (sum < 0) left++;
      else right--;
    }
  }
  return result;
}
```
**Approach**: Sort + two pointers. O(n²) time.

### 3. Maximum Subarray (Kadane's Algorithm)
**Problem**: Find the contiguous subarray with the largest sum.
```js
function maxSubArray(nums) {
  let maxSoFar = nums[0], maxEndingHere = nums[0];
  for (let i = 1; i < nums.length; i++) {
    maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
    maxSoFar = Math.max(maxSoFar, maxEndingHere);
  }
  return maxSoFar;
}
```
**Approach**: Kadane's algorithm — at each step decide whether to extend or restart. O(n).

### 4. Product of Array Except Self
**Problem**: Return array where each element is the product of all others (no division).
```js
function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);
  let left = 1;
  for (let i = 0; i < n; i++) {
    result[i] = left;
    left *= nums[i];
  }
  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= right;
    right *= nums[i];
  }
  return result;
}
```
**Approach**: Prefix products from left, then multiply by suffix products from right. O(n).

### 5. Container With Most Water
**Problem**: Given heights, find two lines that hold the most water.
```js
function maxArea(height) {
  let left = 0, right = height.length - 1, max = 0;
  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    max = Math.max(max, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return max;
}
```
**Approach**: Two pointers, always move the shorter line inward. O(n).

### 6. Rotate Array
**Problem**: Rotate array to the right by k steps, in place.
```js
function rotate(nums, k) {
  k %= nums.length;
  reverse(nums, 0, nums.length - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, nums.length - 1);
}
function reverse(arr, start, end) {
  while (start < end) {
    [arr[start], arr[end]] = [arr[end], arr[start]];
    start++; end--;
  }
}
```
**Approach**: Reverse whole array, then reverse the two segments. O(n) time, O(1) extra space.

### 7. Find All Duplicates in an Array
**Problem**: Numbers 1 to n appear once or twice; find all that appear twice.
```js
function findDuplicates(nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    const idx = Math.abs(nums[i]) - 1;
    if (nums[idx] < 0) result.push(idx + 1);
    else nums[idx] *= -1;
  }
  return result;
}
```
**Approach**: Use sign of value at index as a visited marker. O(n) time, O(1) extra space.

### 8. Merge Intervals
**Problem**: Merge overlapping intervals.
```js
function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = result[result.length - 1];
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      result.push(intervals[i]);
    }
  }
  return result;
}
```
**Approach**: Sort by start time, merge if current start ≤ previous end. O(n log n).

### 9. Insert Interval
**Problem**: Insert a new interval into a sorted, non-overlapping list of intervals, merging as needed.
```js
function insert(intervals, newInterval) {
  const result = [];
  let i = 0;
  while (i < intervals.length && intervals[i][1] < newInterval[0]) result.push(intervals[i++]);
  while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
  }
  result.push(newInterval);
  while (i < intervals.length) result.push(intervals[i++]);
  return result;
}
```

### 10. Next Permutation
**Problem**: Rearrange numbers into the lexicographically next greater permutation.
```js
function nextPermutation(nums) {
  let i = nums.length - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    let j = nums.length - 1;
    while (nums[j] <= nums[i]) j--;
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  let left = i + 1, right = nums.length - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++; right--;
  }
}
```

### 11. Search in Rotated Sorted Array
```js
function search(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) right = mid - 1;
      else left = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[right]) left = mid + 1;
      else right = mid - 1;
    }
  }
  return -1;
}
```
**Approach**: Modified binary search — determine which half is sorted, then check if target lies in it. O(log n).

### 12. Find Minimum in Rotated Sorted Array
```js
function findMin(nums) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const mid = (left + right) >> 1;
    if (nums[mid] > nums[right]) left = mid + 1;
    else right = mid;
  }
  return nums[left];
}
```

### 13. Set Matrix Zeroes
**Problem**: If an element is 0, set its entire row and column to 0, in place.
```js
function setZeroes(matrix) {
  const rows = new Set(), cols = new Set();
  for (let i = 0; i < matrix.length; i++)
    for (let j = 0; j < matrix[0].length; j++)
      if (matrix[i][j] === 0) { rows.add(i); cols.add(j); }
  for (let i = 0; i < matrix.length; i++)
    for (let j = 0; j < matrix[0].length; j++)
      if (rows.has(i) || cols.has(j)) matrix[i][j] = 0;
}
```

### 14. Spiral Matrix
```js
function spiralOrder(matrix) {
  const result = [];
  let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) result.push(matrix[top][j]);
    top++;
    for (let i = top; i <= bottom; i++) result.push(matrix[i][right]);
    right--;
    if (top <= bottom) {
      for (let j = right; j >= left; j--) result.push(matrix[bottom][j]);
      bottom--;
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i--) result.push(matrix[i][left]);
      left++;
    }
  }
  return result;
}
```

---

## SECTION 2: STRINGS (15–28)

### 15. Longest Substring Without Repeating Characters
```js
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let start = 0, maxLen = 0;
  for (let end = 0; end < s.length; end++) {
    if (seen.has(s[end]) && seen.get(s[end]) >= start) {
      start = seen.get(s[end]) + 1;
    }
    seen.set(s[end], end);
    maxLen = Math.max(maxLen, end - start + 1);
  }
  return maxLen;
}
```
**Approach**: Sliding window with a map tracking last seen index of each character. O(n).

### 16. Longest Palindromic Substring
```js
function longestPalindrome(s) {
  let start = 0, maxLen = 0;
  function expand(left, right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) { left--; right++; }
    if (right - left - 1 > maxLen) { maxLen = right - left - 1; start = left + 1; }
  }
  for (let i = 0; i < s.length; i++) {
    expand(i, i);     // odd length
    expand(i, i + 1); // even length
  }
  return s.substring(start, start + maxLen);
}
```
**Approach**: Expand around center for each index. O(n²) time, O(1) space.

### 17. Group Anagrams
```js
function groupAnagrams(strs) {
  const map = new Map();
  for (const str of strs) {
    const key = str.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(str);
  }
  return Array.from(map.values());
}
```

### 18. Valid Anagram
```js
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const c of s) count[c] = (count[c] || 0) + 1;
  for (const c of t) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}
```

### 19. String to Integer (atoi)
```js
function myAtoi(s) {
  s = s.trim();
  const match = s.match(/^[+-]?\d+/);
  if (!match) return 0;
  let num = parseInt(match[0], 10);
  const INT_MAX = 2 ** 31 - 1, INT_MIN = -(2 ** 31);
  return Math.max(INT_MIN, Math.min(INT_MAX, num));
}
```

### 20. Longest Common Prefix
```js
function longestCommonPrefix(strs) {
  if (!strs.length) return '';
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return '';
    }
  }
  return prefix;
}
```

### 21. Valid Parentheses
```js
function isValid(s) {
  const stack = [];
  const map = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if (c === '(' || c === '[' || c === '{') stack.push(c);
    else if (stack.pop() !== map[c]) return false;
  }
  return stack.length === 0;
}
```

### 22. Generate Parentheses
```js
function generateParenthesis(n) {
  const result = [];
  function backtrack(current, open, close) {
    if (current.length === n * 2) { result.push(current); return; }
    if (open < n) backtrack(current + '(', open + 1, close);
    if (close < open) backtrack(current + ')', open, close + 1);
  }
  backtrack('', 0, 0);
  return result;
}
```

### 23. Implement strStr() / indexOf
```js
function strStr(haystack, needle) {
  if (!needle.length) return 0;
  for (let i = 0; i <= haystack.length - needle.length; i++) {
    if (haystack.substring(i, i + needle.length) === needle) return i;
  }
  return -1;
}
```

### 24. Decode String
**Problem**: Decode strings like `"3[a2[c]]"` → `"accaccacc"`.
```js
function decodeString(s) {
  const stack = [];
  let currentStr = '', currentNum = 0;
  for (const c of s) {
    if (!isNaN(c)) currentNum = currentNum * 10 + Number(c);
    else if (c === '[') {
      stack.push([currentStr, currentNum]);
      currentStr = ''; currentNum = 0;
    } else if (c === ']') {
      const [prevStr, num] = stack.pop();
      currentStr = prevStr + currentStr.repeat(num);
    } else currentStr += c;
  }
  return currentStr;
}
```

### 25. Longest Common Subsequence
```js
function longestCommonSubsequence(text1, text2) {
  const m = text1.length, n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}
```

### 26. Minimum Window Substring
```js
function minWindow(s, t) {
  const need = {};
  for (const c of t) need[c] = (need[c] || 0) + 1;
  let required = Object.keys(need).length, formed = 0;
  const windowCounts = {};
  let left = 0, result = [Infinity, 0, 0];
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    windowCounts[c] = (windowCounts[c] || 0) + 1;
    if (need[c] && windowCounts[c] === need[c]) formed++;
    while (formed === required) {
      if (right - left + 1 < result[0]) result = [right - left + 1, left, right];
      const lc = s[left];
      windowCounts[lc]--;
      if (need[lc] && windowCounts[lc] < need[lc]) formed--;
      left++;
    }
  }
  return result[0] === Infinity ? '' : s.substring(result[1], result[2] + 1);
}
```
**Approach**: Sliding window with character frequency counts. O(n).

### 27. Palindromic Substrings (Count)
```js
function countSubstrings(s) {
  let count = 0;
  function expand(left, right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) { count++; left--; right++; }
  }
  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
  return count;
}
```

### 28. Word Break
```js
function wordBreak(s, wordDict) {
  const wordSet = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && wordSet.has(s.substring(j, i))) { dp[i] = true; break; }
    }
  }
  return dp[s.length];
}
```

---

## SECTION 3: LINKED LISTS (29–38)

```js
// Node definition used throughout this section
function ListNode(val, next = null) { this.val = val; this.next = next; }
```

### 29. Reverse a Linked List
```js
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}
```

### 30. Detect Cycle in Linked List (Floyd's Algorithm)
```js
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
```

### 31. Find Cycle Start Node
```js
function detectCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let ptr = head;
      while (ptr !== slow) { ptr = ptr.next; slow = slow.next; }
      return ptr;
    }
  }
  return null;
}
```

### 32. Merge Two Sorted Linked Lists
```js
function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}
```

### 33. Merge k Sorted Lists
```js
function mergeKLists(lists) {
  if (!lists.length) return null;
  while (lists.length > 1) {
    const merged = [];
    for (let i = 0; i < lists.length; i += 2) {
      merged.push(mergeTwoLists(lists[i], lists[i + 1] || null));
    }
    lists = merged;
  }
  return lists[0];
}
```
**Approach**: Divide and conquer, pairwise merging. O(n log k).

### 34. Remove Nth Node From End of List
```js
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let fast = dummy, slow = dummy;
  for (let i = 0; i < n; i++) fast = fast.next;
  while (fast.next) { fast = fast.next; slow = slow.next; }
  slow.next = slow.next.next;
  return dummy.next;
}
```
**Approach**: Two pointers, `fast` moves `n` steps ahead first. O(n) single pass.

### 35. Add Two Numbers (represented as linked lists)
```js
function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0);
  let curr = dummy, carry = 0;
  while (l1 || l2 || carry) {
    const sum = (l1?.val || 0) + (l2?.val || 0) + carry;
    carry = Math.floor(sum / 10);
    curr.next = new ListNode(sum % 10);
    curr = curr.next;
    l1 = l1?.next; l2 = l2?.next;
  }
  return dummy.next;
}
```

### 36. Reorder List (L0→Ln→L1→Ln-1→...)
```js
function reorderList(head) {
  if (!head) return;
  let slow = head, fast = head;
  while (fast.next && fast.next.next) { slow = slow.next; fast = fast.next.next; }
  let second = reverseList(slow.next);
  slow.next = null;
  let first = head;
  while (second) {
    const tmp1 = first.next, tmp2 = second.next;
    first.next = second;
    second.next = tmp1;
    first = tmp1; second = tmp2;
  }
}
```

### 37. Copy List with Random Pointer
```js
function copyRandomList(head) {
  if (!head) return null;
  const map = new Map();
  let curr = head;
  while (curr) { map.set(curr, { val: curr.val }); curr = curr.next; }
  curr = head;
  while (curr) {
    map.get(curr).next = map.get(curr.next) || null;
    map.get(curr).random = map.get(curr.random) || null;
    curr = curr.next;
  }
  return map.get(head);
}
```

### 38. LRU Cache (Doubly Linked List + Hash Map implementation)
```js
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // insertion order = usage recency
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity) this.map.delete(this.map.keys().next().value);
    this.map.set(key, value);
  }
}
```

---

## SECTION 4: TREES & BINARY SEARCH TREES (39–50)

```js
// TreeNode definition used throughout
function TreeNode(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
```

### 39. Maximum Depth of Binary Tree
```js
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```

### 40. Validate Binary Search Tree
```js
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}
```

### 41. Level Order Traversal (BFS)
```js
function levelOrder(root) {
  if (!root) return [];
  const result = [], queue = [root];
  while (queue.length) {
    const levelSize = queue.length, level = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}
```

### 42. Lowest Common Ancestor of a Binary Tree
```js
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
}
```

### 43. Binary Tree Right Side View
```js
function rightSideView(root) {
  if (!root) return [];
  const result = [], queue = [root];
  while (queue.length) {
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      if (i === size - 1) result.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return result;
}
```

### 44. Construct Binary Tree from Preorder and Inorder Traversal
```js
function buildTree(preorder, inorder) {
  const inorderMap = new Map(inorder.map((val, i) => [val, i]));
  let preIdx = 0;
  function build(left, right) {
    if (left > right) return null;
    const rootVal = preorder[preIdx++];
    const root = new TreeNode(rootVal);
    const mid = inorderMap.get(rootVal);
    root.left = build(left, mid - 1);
    root.right = build(mid + 1, right);
    return root;
  }
  return build(0, inorder.length - 1);
}
```

### 45. Diameter of Binary Tree
```js
function diameterOfBinaryTree(root) {
  let diameter = 0;
  function depth(node) {
    if (!node) return 0;
    const left = depth(node.left), right = depth(node.right);
    diameter = Math.max(diameter, left + right);
    return 1 + Math.max(left, right);
  }
  depth(root);
  return diameter;
}
```

### 46. Path Sum II (all root-to-leaf paths matching a target sum)
```js
function pathSum(root, targetSum) {
  const result = [];
  function dfs(node, remaining, path) {
    if (!node) return;
    path.push(node.val);
    remaining -= node.val;
    if (!node.left && !node.right && remaining === 0) result.push([...path]);
    else { dfs(node.left, remaining, path); dfs(node.right, remaining, path); }
    path.pop();
  }
  dfs(root, targetSum, []);
  return result;
}
```

### 47. Serialize and Deserialize Binary Tree
```js
function serialize(root) {
  if (!root) return 'null';
  return `${root.val},${serialize(root.left)},${serialize(root.right)}`;
}
function deserialize(data) {
  const values = data.split(',');
  let idx = 0;
  function build() {
    if (values[idx] === 'null') { idx++; return null; }
    const node = new TreeNode(Number(values[idx++]));
    node.left = build();
    node.right = build();
    return node;
  }
  return build();
}
```

### 48. Kth Smallest Element in a BST
```js
function kthSmallest(root, k) {
  const stack = [];
  let curr = root;
  while (curr || stack.length) {
    while (curr) { stack.push(curr); curr = curr.left; }
    curr = stack.pop();
    if (--k === 0) return curr.val;
    curr = curr.right;
  }
}
```
**Approach**: Iterative in-order traversal (naturally visits BST nodes in sorted order). O(k).

### 49. Convert Sorted Array to Balanced BST
```js
function sortedArrayToBST(nums) {
  if (!nums.length) return null;
  const mid = Math.floor(nums.length / 2);
  const root = new TreeNode(nums[mid]);
  root.left = sortedArrayToBST(nums.slice(0, mid));
  root.right = sortedArrayToBST(nums.slice(mid + 1));
  return root;
}
```

### 50. Binary Tree Zigzag Level Order Traversal
```js
function zigzagLevelOrder(root) {
  if (!root) return [];
  const result = [], queue = [root];
  let leftToRight = true;
  while (queue.length) {
    const size = queue.length, level = [];
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      leftToRight ? level.push(node.val) : level.unshift(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
    leftToRight = !leftToRight;
  }
  return result;
}
```

---

## SECTION 5: DYNAMIC PROGRAMMING (51–62)

### 51. Climbing Stairs
```js
function climbStairs(n) {
  if (n <= 2) return n;
  let prev1 = 1, prev2 = 2;
  for (let i = 3; i <= n; i++) [prev1, prev2] = [prev2, prev1 + prev2];
  return prev2;
}
```
**Approach**: This is Fibonacci in disguise — ways to reach step n = ways to reach (n-1) + ways to reach (n-2).

### 52. House Robber
```js
function rob(nums) {
  let prev = 0, curr = 0;
  for (const num of nums) {
    [prev, curr] = [curr, Math.max(curr, prev + num)];
  }
  return curr;
}
```

### 53. Coin Change (minimum coins for amount)
```js
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

### 54. Longest Increasing Subsequence
```js
function lengthOfLIS(nums) {
  const tails = [];
  for (const num of nums) {
    let left = 0, right = tails.length;
    while (left < right) {
      const mid = (left + right) >> 1;
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }
    tails[left] = num;
  }
  return tails.length;
}
```
**Approach**: Binary search + patience sorting technique. O(n log n) — much better than the O(n²) DP version.

### 55. 0/1 Knapsack
```js
function knapsack(weights, values, capacity) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w];
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - weights[i - 1]] + values[i - 1]);
      }
    }
  }
  return dp[n][capacity];
}
```

### 56. Unique Paths (grid, m x n)
```js
function uniquePaths(m, n) {
  const dp = new Array(n).fill(1);
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) dp[j] += dp[j - 1];
  }
  return dp[n - 1];
}
```

### 57. Minimum Path Sum
```js
function minPathSum(grid) {
  const m = grid.length, n = grid[0].length;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (i === 0 && j === 0) continue;
      else if (i === 0) grid[i][j] += grid[i][j - 1];
      else if (j === 0) grid[i][j] += grid[i - 1][j];
      else grid[i][j] += Math.min(grid[i - 1][j], grid[i][j - 1]);
    }
  }
  return grid[m - 1][n - 1];
}
```

### 58. Edit Distance
```js
function minDistance(word1, word2) {
  const m = word1.length, n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) dp[i][j] = dp[i - 1][j - 1];
      else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}
```

### 59. Maximum Product Subarray
```js
function maxProduct(nums) {
  let maxProd = nums[0], minProd = nums[0], result = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < 0) [maxProd, minProd] = [minProd, maxProd];
    maxProd = Math.max(nums[i], maxProd * nums[i]);
    minProd = Math.min(nums[i], minProd * nums[i]);
    result = Math.max(result, maxProd);
  }
  return result;
}
```
**Approach**: Track both max and min running product (a negative number can flip min to max).

### 60. Partition Equal Subset Sum
```js
function canPartition(nums) {
  const sum = nums.reduce((a, b) => a + b, 0);
  if (sum % 2 !== 0) return false;
  const target = sum / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let j = target; j >= num; j--) dp[j] = dp[j] || dp[j - num];
  }
  return dp[target];
}
```

### 61. Decode Ways
```js
function numDecodings(s) {
  const n = s.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  dp[1] = s[0] !== '0' ? 1 : 0;
  for (let i = 2; i <= n; i++) {
    const oneDigit = Number(s[i - 1]);
    const twoDigit = Number(s.substring(i - 2, i));
    if (oneDigit >= 1) dp[i] += dp[i - 1];
    if (twoDigit >= 10 && twoDigit <= 26) dp[i] += dp[i - 2];
  }
  return dp[n];
}
```

### 62. Jump Game (can you reach the last index?)
```js
function canJump(nums) {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
  }
  return true;
}
```
**Approach**: Greedy — track farthest reachable index. O(n).

---

## SECTION 6: BACKTRACKING (63–70)

### 63. Subsets (Power Set)
```js
function subsets(nums) {
  const result = [];
  function backtrack(start, current) {
    result.push([...current]);
    for (let i = start; i < nums.length; i++) {
      current.push(nums[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }
  backtrack(0, []);
  return result;
}
```

### 64. Permutations
```js
function permute(nums) {
  const result = [];
  function backtrack(current, remaining) {
    if (!remaining.length) { result.push([...current]); return; }
    for (let i = 0; i < remaining.length; i++) {
      current.push(remaining[i]);
      backtrack(current, [...remaining.slice(0, i), ...remaining.slice(i + 1)]);
      current.pop();
    }
  }
  backtrack([], nums);
  return result;
}
```

### 65. Combination Sum
```js
function combinationSum(candidates, target) {
  const result = [];
  function backtrack(start, current, remaining) {
    if (remaining === 0) { result.push([...current]); return; }
    if (remaining < 0) return;
    for (let i = start; i < candidates.length; i++) {
      current.push(candidates[i]);
      backtrack(i, current, remaining - candidates[i]); // i, not i+1: reuse allowed
      current.pop();
    }
  }
  backtrack(0, [], target);
  return result;
}
```

### 66. Word Search (grid)
```js
function exist(board, word) {
  const rows = board.length, cols = board[0].length;
  function dfs(r, c, idx) {
    if (idx === word.length) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word[idx]) return false;
    const temp = board[r][c];
    board[r][c] = '#';
    const found = dfs(r + 1, c, idx + 1) || dfs(r - 1, c, idx + 1) ||
                  dfs(r, c + 1, idx + 1) || dfs(r, c - 1, idx + 1);
    board[r][c] = temp;
    return found;
  }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}
```

### 67. N-Queens
```js
function solveNQueens(n) {
  const result = [];
  const cols = new Set(), diag1 = new Set(), diag2 = new Set();
  const board = Array.from({ length: n }, () => new Array(n).fill('.'));
  function backtrack(row) {
    if (row === n) {
      result.push(board.map(r => r.join('')));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;
      cols.add(col); diag1.add(row - col); diag2.add(row + col);
      board[row][col] = 'Q';
      backtrack(row + 1);
      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);
      board[row][col] = '.';
    }
  }
  backtrack(0);
  return result;
}
```

### 68. Palindrome Partitioning
```js
function partition(s) {
  const result = [];
  function isPalindrome(str) { return str === str.split('').reverse().join(''); }
  function backtrack(start, current) {
    if (start === s.length) { result.push([...current]); return; }
    for (let end = start + 1; end <= s.length; end++) {
      const sub = s.substring(start, end);
      if (isPalindrome(sub)) {
        current.push(sub);
        backtrack(end, current);
        current.pop();
      }
    }
  }
  backtrack(0, []);
  return result;
}
```

### 69. Letter Combinations of a Phone Number
```js
function letterCombinations(digits) {
  if (!digits.length) return [];
  const map = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };
  const result = [];
  function backtrack(index, current) {
    if (index === digits.length) { result.push(current); return; }
    for (const letter of map[digits[index]]) backtrack(index + 1, current + letter);
  }
  backtrack(0, '');
  return result;
}
```

### 70. Subsets II (with duplicates)
```js
function subsetsWithDup(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  function backtrack(start, current) {
    result.push([...current]);
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue; // skip duplicates
      current.push(nums[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }
  backtrack(0, []);
  return result;
}
```

---

## SECTION 7: GRAPHS (71–80)

### 71. Number of Islands
```js
function numIslands(grid) {
  let count = 0;
  const rows = grid.length, cols = grid[0].length;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] === '0') return;
    grid[r][c] = '0';
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') { count++; dfs(r, c); }
    }
  }
  return count;
}
```

### 72. Clone Graph
```js
function cloneGraph(node) {
  if (!node) return null;
  const map = new Map();
  function dfs(n) {
    if (map.has(n)) return map.get(n);
    const clone = { val: n.val, neighbors: [] };
    map.set(n, clone);
    for (const neighbor of n.neighbors) clone.neighbors.push(dfs(neighbor));
    return clone;
  }
  return dfs(node);
}
```

### 73. Course Schedule (Cycle Detection / Topological Sort)
```js
function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array(numCourses).fill(0);
  for (const [course, prereq] of prerequisites) {
    graph[prereq].push(course);
    inDegree[course]++;
  }
  const queue = [];
  for (let i = 0; i < numCourses; i++) if (inDegree[i] === 0) queue.push(i);
  let visited = 0;
  while (queue.length) {
    const curr = queue.shift();
    visited++;
    for (const next of graph[curr]) {
      if (--inDegree[next] === 0) queue.push(next);
    }
  }
  return visited === numCourses;
}
```
**Approach**: Kahn's algorithm (BFS topological sort) — if all nodes get processed, no cycle exists.

### 74. Course Schedule II (return the actual order)
```js
function findOrder(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array(numCourses).fill(0);
  for (const [course, prereq] of prerequisites) {
    graph[prereq].push(course);
    inDegree[course]++;
  }
  const queue = [], order = [];
  for (let i = 0; i < numCourses; i++) if (inDegree[i] === 0) queue.push(i);
  while (queue.length) {
    const curr = queue.shift();
    order.push(curr);
    for (const next of graph[curr]) if (--inDegree[next] === 0) queue.push(next);
  }
  return order.length === numCourses ? order : [];
}
```

### 75. Pacific Atlantic Water Flow
```js
function pacificAtlantic(heights) {
  const rows = heights.length, cols = heights[0].length;
  const pacific = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const atlantic = Array.from({ length: rows }, () => new Array(cols).fill(false));
  function dfs(r, c, visited, prevHeight) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || visited[r][c] || heights[r][c] < prevHeight) return;
    visited[r][c] = true;
    dfs(r + 1, c, visited, heights[r][c]); dfs(r - 1, c, visited, heights[r][c]);
    dfs(r, c + 1, visited, heights[r][c]); dfs(r, c - 1, visited, heights[r][c]);
  }
  for (let c = 0; c < cols; c++) { dfs(0, c, pacific, heights[0][c]); dfs(rows - 1, c, atlantic, heights[rows - 1][c]); }
  for (let r = 0; r < rows; r++) { dfs(r, 0, pacific, heights[r][0]); dfs(r, cols - 1, atlantic, heights[r][cols - 1]); }
  const result = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (pacific[r][c] && atlantic[r][c]) result.push([r, c]);
  return result;
}
```

### 76. Rotting Oranges (BFS multi-source)
```js
function orangesRotting(grid) {
  const rows = grid.length, cols = grid[0].length;
  let queue = [], fresh = 0;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c]);
      if (grid[r][c] === 1) fresh++;
    }
  let minutes = 0;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (queue.length && fresh > 0) {
    const next = [];
    for (const [r, c] of queue) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; fresh--; next.push([nr, nc]);
        }
      }
    }
    queue = next;
    minutes++;
  }
  return fresh === 0 ? minutes : -1;
}
```

### 77. Graph Valid Tree
```js
function validTree(n, edges) {
  if (edges.length !== n - 1) return false; // must have exactly n-1 edges
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
  const visited = new Set();
  function dfs(node, parent) {
    visited.add(node);
    for (const neighbor of graph[node]) {
      if (neighbor === parent) continue;
      if (visited.has(neighbor)) return false;
      if (!dfs(neighbor, node)) return false;
    }
    return true;
  }
  return dfs(0, -1) && visited.size === n;
}
```

### 78. Network Delay Time (Dijkstra's Algorithm)
```js
function networkDelayTime(times, n, k) {
  const graph = new Map();
  for (const [u, v, w] of times) {
    if (!graph.has(u)) graph.set(u, []);
    graph.get(u).push([v, w]);
  }
  const dist = new Array(n + 1).fill(Infinity);
  dist[k] = 0;
  const pq = [[0, k]]; // [distance, node]
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, node] = pq.shift();
    if (d > dist[node]) continue;
    for (const [next, weight] of graph.get(node) || []) {
      if (d + weight < dist[next]) {
        dist[next] = d + weight;
        pq.push([dist[next], next]);
      }
    }
  }
  const maxDist = Math.max(...dist.slice(1));
  return maxDist === Infinity ? -1 : maxDist;
}
```
**Note**: production code should use a proper min-heap/priority queue instead of `sort()` on every iteration for O((V+E) log V) performance.

### 79. Word Ladder (BFS shortest transformation)
```js
function ladderLength(beginWord, endWord, wordList) {
  const wordSet = new Set(wordList);
  if (!wordSet.has(endWord)) return 0;
  let queue = [beginWord];
  let steps = 1;
  while (queue.length) {
    const next = [];
    for (const word of queue) {
      if (word === endWord) return steps;
      for (let i = 0; i < word.length; i++) {
        for (let c = 97; c <= 122; c++) {
          const newWord = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
          if (wordSet.has(newWord)) {
            wordSet.delete(newWord);
            next.push(newWord);
          }
        }
      }
    }
    queue = next;
    steps++;
  }
  return 0;
}
```

### 80. Redundant Connection (Union-Find)
```js
function findRedundantConnection(edges) {
  const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);
  function find(x) { return parent[x] === x ? x : (parent[x] = find(parent[x])); }
  function union(x, y) {
    const rootX = find(x), rootY = find(y);
    if (rootX === rootY) return false;
    parent[rootX] = rootY;
    return true;
  }
  for (const [u, v] of edges) {
    if (!union(u, v)) return [u, v];
  }
  return [];
}
```
**Approach**: Union-Find (Disjoint Set Union) with path compression — the edge that connects two already-connected nodes is redundant.

---

## SECTION 8: STACKS, QUEUES & HEAPS (81–88)

### 81. Implement Queue using Two Stacks
```js
class MyQueue {
  constructor() { this.inStack = []; this.outStack = []; }
  push(x) { this.inStack.push(x); }
  pop() {
    this.peek();
    return this.outStack.pop();
  }
  peek() {
    if (!this.outStack.length) {
      while (this.inStack.length) this.outStack.push(this.inStack.pop());
    }
    return this.outStack[this.outStack.length - 1];
  }
  empty() { return !this.inStack.length && !this.outStack.length; }
}
```

### 82. Min Stack (O(1) getMin)
```js
class MinStack {
  constructor() { this.stack = []; this.minStack = []; }
  push(val) {
    this.stack.push(val);
    const min = this.minStack.length ? Math.min(val, this.minStack[this.minStack.length - 1]) : val;
    this.minStack.push(min);
  }
  pop() { this.stack.pop(); this.minStack.pop(); }
  top() { return this.stack[this.stack.length - 1]; }
  getMin() { return this.minStack[this.minStack.length - 1]; }
}
```

### 83. Daily Temperatures (Monotonic Stack)
```js
function dailyTemperatures(temperatures) {
  const result = new Array(temperatures.length).fill(0);
  const stack = []; // indices, decreasing temperature order
  for (let i = 0; i < temperatures.length; i++) {
    while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const idx = stack.pop();
      result[idx] = i - idx;
    }
    stack.push(i);
  }
  return result;
}
```

### 84. Evaluate Reverse Polish Notation
```js
function evalRPN(tokens) {
  const stack = [];
  const ops = {
    '+': (a, b) => a + b, '-': (a, b) => a - b,
    '*': (a, b) => a * b, '/': (a, b) => Math.trunc(a / b),
  };
  for (const token of tokens) {
    if (ops[token]) {
      const b = stack.pop(), a = stack.pop();
      stack.push(ops[token](a, b));
    } else stack.push(Number(token));
  }
  return stack[0];
}
```

### 85. Kth Largest Element in an Array
```js
function findKthLargest(nums, k) {
  nums.sort((a, b) => b - a);
  return nums[k - 1];
}
// O(n log n). For O(n) average, use quickselect (partition-based selection).
function findKthLargestQuickselect(nums, k) {
  k = nums.length - k; // convert to kth smallest index after sort
  function quickselect(left, right) {
    const pivot = nums[right];
    let p = left;
    for (let i = left; i < right; i++) {
      if (nums[i] <= pivot) { [nums[i], nums[p]] = [nums[p], nums[i]]; p++; }
    }
    [nums[p], nums[right]] = [nums[right], nums[p]];
    if (p === k) return nums[p];
    return p < k ? quickselect(p + 1, right) : quickselect(left, p - 1);
  }
  return quickselect(0, nums.length - 1);
}
```

### 86. Top K Frequent Elements
```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const num of nums) freq.set(num, (freq.get(num) || 0) + 1);
  return [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(pair => pair[0]);
}
```
**Approach**: For truly optimal O(n log k), use a min-heap of size k instead of sorting everything.

### 87. Task Scheduler
```js
function leastInterval(tasks, n) {
  const freq = {};
  for (const t of tasks) freq[t] = (freq[t] || 0) + 1;
  const maxFreq = Math.max(...Object.values(freq));
  const maxCount = Object.values(freq).filter(f => f === maxFreq).length;
  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}
```

### 88. Sliding Window Maximum (Monotonic Deque)
```js
function maxSlidingWindow(nums, k) {
  const deque = []; // stores indices, decreasing value order
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    while (deque.length && deque[0] <= i - k) deque.shift();
    while (deque.length && nums[deque[deque.length - 1]] < nums[i]) deque.pop();
    deque.push(i);
    if (i >= k - 1) result.push(nums[deque[0]]);
  }
  return result;
}
```

---

## SECTION 9: SORTING & SEARCHING (89–94)

### 89. Merge Sort
```js
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    result.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}
```

### 90. Quick Sort
```js
function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
  }
  return arr;
}
function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}
```

### 91. Binary Search (Standard + Find First/Last Position)
```js
function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

function searchRange(nums, target) {
  function findBound(isFirst) {
    let left = 0, right = nums.length - 1, result = -1;
    while (left <= right) {
      const mid = (left + right) >> 1;
      if (nums[mid] === target) {
        result = mid;
        if (isFirst) right = mid - 1; else left = mid + 1;
      } else if (nums[mid] < target) left = mid + 1;
      else right = mid - 1;
    }
    return result;
  }
  return [findBound(true), findBound(false)];
}
```

### 92. Find Peak Element
```js
function findPeakElement(nums) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const mid = (left + right) >> 1;
    if (nums[mid] > nums[mid + 1]) right = mid;
    else left = mid + 1;
  }
  return left;
}
```

### 93. Search a 2D Matrix
```js
function searchMatrix(matrix, target) {
  const rows = matrix.length, cols = matrix[0].length;
  let left = 0, right = rows * cols - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    const val = matrix[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) left = mid + 1;
    else right = mid - 1;
  }
  return false;
}
```

### 94. Kth Smallest Element in a Sorted Matrix
```js
function kthSmallest(matrix, k) {
  const n = matrix.length;
  let low = matrix[0][0], high = matrix[n - 1][n - 1];
  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    let count = 0, row = n - 1, col = 0;
    while (row >= 0 && col < n) {
      if (matrix[row][col] <= mid) { count += row + 1; col++; }
      else row--;
    }
    if (count < k) low = mid + 1; else high = mid;
  }
  return low;
}
```

---

## SECTION 10: TWO POINTERS, SLIDING WINDOW & HASHING (95–100)

### 95. Longest Repeating Character Replacement
```js
function characterReplacement(s, k) {
  const count = {};
  let left = 0, maxCount = 0, maxLength = 0;
  for (let right = 0; right < s.length; right++) {
    count[s[right]] = (count[s[right]] || 0) + 1;
    maxCount = Math.max(maxCount, count[s[right]]);
    while ((right - left + 1) - maxCount > k) {
      count[s[left]]--;
      left++;
    }
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
}
```

### 96. Valid Sudoku
```js
function isValidSudoku(board) {
  const rows = Array.from({ length: 9 }, () => new Set());
  const cols = Array.from({ length: 9 }, () => new Set());
  const boxes = Array.from({ length: 9 }, () => new Set());
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = board[r][c];
      if (val === '.') continue;
      const boxIdx = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      if (rows[r].has(val) || cols[c].has(val) || boxes[boxIdx].has(val)) return false;
      rows[r].add(val); cols[c].add(val); boxes[boxIdx].add(val);
    }
  }
  return true;
}
```

### 97. Longest Consecutive Sequence
```js
function longestConsecutive(nums) {
  const set = new Set(nums);
  let longest = 0;
  for (const num of set) {
    if (!set.has(num - 1)) { // only start counting from sequence beginnings
      let length = 1;
      while (set.has(num + length)) length++;
      longest = Math.max(longest, length);
    }
  }
  return longest;
}
```
**Approach**: O(n) — each number is only extended from if it's a sequence start, so the inner while loop across the whole function runs at most n times total.

### 98. Subarray Sum Equals K
```js
function subarraySum(nums, k) {
  const map = new Map([[0, 1]]); // prefix sum -> count
  let sum = 0, count = 0;
  for (const num of nums) {
    sum += num;
    count += map.get(sum - k) || 0;
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
}
```

### 99. Trapping Rain Water
```js
function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0, water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      height[left] >= leftMax ? (leftMax = height[left]) : (water += leftMax - height[left]);
      left++;
    } else {
      height[right] >= rightMax ? (rightMax = height[right]) : (water += rightMax - height[right]);
      right--;
    }
  }
  return water;
}
```
**Approach**: Two pointers tracking max height seen from each side. O(n) time, O(1) space.

### 100. Single Number (Bit Manipulation — every element appears twice except one)
```js
function singleNumber(nums) {
  return nums.reduce((xor, num) => xor ^ num, 0);
}
```
**Approach**: XOR of a number with itself is 0, and XOR is commutative/associative — all paired numbers cancel out, leaving the single one. O(n) time, O(1) space.

**Bonus — Single Number II (every element appears three times except one):**
```js
function singleNumberII(nums) {
  let ones = 0, twos = 0;
  for (const num of nums) {
    ones = (ones ^ num) & ~twos;
    twos = (twos ^ num) & ~ones;
  }
  return ones;
}
```

---

## How to Use This List
- These are patterns, not just problems — most real interview questions are variations on these 10 techniques (two pointers, sliding window, BFS/DFS, backtracking, DP on strings/arrays, monotonic stack, prefix sums, Union-Find).
- Recognize the pattern first, then adapt the template. E.g., "find the longest X" often means sliding window; "count paths/ways" often means DP; "shortest transformation/steps" often means BFS.
- Practice writing these from memory, then explain your approach and complexity out loud before coding — that's what's actually being evaluated in an interview, not just a working answer.
