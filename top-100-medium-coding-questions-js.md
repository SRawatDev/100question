# 100 JavaScript Coding Questions (Medium Level) — Solved Without Built-in Methods

**Rule followed:** No convenience built-ins like `reverse()`, `sort()`, `includes()`, `indexOf()`, `map()`, `filter()`, `reduce()`, `slice()`, `split()`, `join()`, `concat()`, `Math.pow()`, `Math.max()`, `Set`, `Map`, etc. Everything is built manually using loops, conditionals, and plain objects `{}` for hashing.

*(Basic things like `push`, `pop`, `length`, `charCodeAt`, `>>` bit-shift for division-by-2 are used only as plumbing — never to shortcut the actual algorithm.)*

---

# 🔵 ARRAYS (1–25)

### 1. Reverse an array
```js
function reverseArray(arr) {
  let start = 0, end = arr.length - 1;
  while (start < end) {
    let temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;
    start++; end--;
  }
  return arr;
}
```

### 2. Second largest element
```js
function secondLargest(arr) {
  let first = -Infinity, second = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > first) { second = first; first = arr[i]; }
    else if (arr[i] > second && arr[i] !== first) second = arr[i];
  }
  return second;
}
```

### 3. Third largest element
```js
function thirdLargest(arr) {
  let first = -Infinity, second = -Infinity, third = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    let n = arr[i];
    if (n > first) { third = second; second = first; first = n; }
    else if (n > second && n !== first) { third = second; second = n; }
    else if (n > third && n !== second && n !== first) third = n;
  }
  return third;
}
```

### 4. Second smallest element
```js
function secondSmallest(arr) {
  let first = Infinity, second = Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < first) { second = first; first = arr[i]; }
    else if (arr[i] < second && arr[i] !== first) second = arr[i];
  }
  return second;
}
```

### 5. Find duplicate elements
```js
function findDuplicates(arr) {
  let count = {};
  let result = [];
  for (let i = 0; i < arr.length; i++) count[arr[i]] = (count[arr[i]] || 0) + 1;
  for (let key in count) if (count[key] > 1) result.push(key);
  return result;
}
```

### 6. Remove duplicate elements
```js
function removeDuplicates(arr) {
  let seen = {};
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!seen[arr[i]]) { seen[arr[i]] = true; result.push(arr[i]); }
  }
  return result;
}
```

### 7. Move all zeros to the end
```js
function moveZeros(arr) {
  let index = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) { arr[index] = arr[i]; index++; }
  }
  for (let i = index; i < arr.length; i++) arr[i] = 0;
  return arr;
}
```

### 8. Move all negatives to the beginning
```js
function moveNegatives(arr) {
  let index = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
      let temp = arr[i]; arr[i] = arr[index]; arr[index] = temp;
      index++;
    }
  }
  return arr;
}
```

### 9. Rotate array left by K
```js
function rotateLeft(arr, k) {
  let n = arr.length;
  k = k % n;
  let result = [];
  for (let i = 0; i < n; i++) result[i] = arr[(i + k) % n];
  return result;
}
```

### 10. Rotate array right by K
```js
function rotateRight(arr, k) {
  let n = arr.length;
  k = k % n;
  let result = [];
  for (let i = 0; i < n; i++) result[(i + k) % n] = arr[i];
  return result;
}
```

### 11. Merge two sorted arrays
```js
function mergeSorted(a, b) {
  let result = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}
```

### 12. Missing number from 1 to N
```js
function missingNumber(arr, n) {
  let expectedSum = (n * (n + 1)) / 2;
  let actualSum = 0;
  for (let i = 0; i < arr.length; i++) actualSum += arr[i];
  return expectedSum - actualSum;
}
```

### 13. All pairs with a given sum
```js
function pairsWithSum(arr, target) {
  let seen = {};
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let need = target - arr[i];
    if (seen[need]) result.push([need, arr[i]]);
    seen[arr[i]] = true;
  }
  return result;
}
```

### 14. All triplets with a given sum
```js
function insertionSortHelper(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
    arr[j + 1] = key;
  }
  return arr;
}

function tripletsWithSum(arr, target) {
  insertionSortHelper(arr);
  let result = [];
  for (let i = 0; i < arr.length - 2; i++) {
    let left = i + 1, right = arr.length - 1;
    while (left < right) {
      let sum = arr[i] + arr[left] + arr[right];
      if (sum === target) { result.push([arr[i], arr[left], arr[right]]); left++; right--; }
      else if (sum < target) left++;
      else right--;
    }
  }
  return result;
}
```

### 15. Maximum subarray sum (Kadane's Algorithm)
```js
function maxSubArraySum(arr) {
  let maxSoFar = arr[0], maxEndingHere = arr[0];
  for (let i = 1; i < arr.length; i++) {
    maxEndingHere = (maxEndingHere + arr[i] > arr[i]) ? maxEndingHere + arr[i] : arr[i];
    maxSoFar = (maxEndingHere > maxSoFar) ? maxEndingHere : maxSoFar;
  }
  return maxSoFar;
}
```

### 16. Minimum subarray sum
```js
function minSubArraySum(arr) {
  let minSoFar = arr[0], minEndingHere = arr[0];
  for (let i = 1; i < arr.length; i++) {
    minEndingHere = (minEndingHere + arr[i] < arr[i]) ? minEndingHere + arr[i] : arr[i];
    minSoFar = (minEndingHere < minSoFar) ? minEndingHere : minSoFar;
  }
  return minSoFar;
}
```

### 17. Equilibrium index
```js
function equilibriumIndex(arr) {
  let totalSum = 0;
  for (let i = 0; i < arr.length; i++) totalSum += arr[i];
  let leftSum = 0;
  for (let i = 0; i < arr.length; i++) {
    totalSum -= arr[i];
    if (leftSum === totalSum) return i;
    leftSum += arr[i];
  }
  return -1;
}
```

### 18. Majority element (Boyer-Moore Voting)
```js
function majorityElement(arr) {
  let count = 0, candidate = null;
  for (let i = 0; i < arr.length; i++) {
    if (count === 0) candidate = arr[i];
    count += (arr[i] === candidate) ? 1 : -1;
  }
  return candidate;
}
```

### 19. Leader elements (greater than everything to their right)
```js
function leaders(arr) {
  let result = [];
  let maxFromRight = arr[arr.length - 1];
  result.push(maxFromRight);
  for (let i = arr.length - 2; i >= 0; i--) {
    if (arr[i] > maxFromRight) { maxFromRight = arr[i]; result.push(maxFromRight); }
  }
  return reverseArray(result);
}
```

### 20. Longest consecutive sequence
```js
function longestConsecutive(arr) {
  let set = {};
  for (let i = 0; i < arr.length; i++) set[arr[i]] = true;
  let longest = 0;
  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];
    if (!set[num - 1]) {
      let length = 1;
      while (set[num + length]) length++;
      if (length > longest) longest = length;
    }
  }
  return longest;
}
```

### 21. Intersection of two arrays
```js
function intersection(a, b) {
  let set = {};
  for (let i = 0; i < a.length; i++) set[a[i]] = true;
  let added = {};
  let result = [];
  for (let i = 0; i < b.length; i++) {
    if (set[b[i]] && !added[b[i]]) { result.push(b[i]); added[b[i]] = true; }
  }
  return result;
}
```

### 22. Union of two arrays
```js
function union(a, b) {
  let seen = {};
  let result = [];
  for (let i = 0; i < a.length; i++) if (!seen[a[i]]) { seen[a[i]] = true; result.push(a[i]); }
  for (let i = 0; i < b.length; i++) if (!seen[b[i]]) { seen[b[i]] = true; result.push(b[i]); }
  return result;
}
```

### 23. Product of array except self
```js
function productExceptSelf(arr) {
  let n = arr.length;
  let result = [];
  for (let i = 0; i < n; i++) result[i] = 1;
  let leftProduct = 1;
  for (let i = 0; i < n; i++) { result[i] = leftProduct; leftProduct *= arr[i]; }
  let rightProduct = 1;
  for (let i = n - 1; i >= 0; i--) { result[i] *= rightProduct; rightProduct *= arr[i]; }
  return result;
}
```

### 24. Rearrange positives and negatives alternately
```js
function rearrangeAlternately(arr) {
  let pos = [], neg = [];
  for (let i = 0; i < arr.length; i++) (arr[i] >= 0 ? pos : neg).push(arr[i]);
  let result = [];
  let i = 0, j = 0;
  while (i < pos.length && j < neg.length) { result.push(pos[i++]); result.push(neg[j++]); }
  while (i < pos.length) result.push(pos[i++]);
  while (j < neg.length) result.push(neg[j++]);
  return result;
}
```

### 25. Smallest missing positive integer
```js
function smallestMissingPositive(arr) {
  let set = {};
  for (let i = 0; i < arr.length; i++) set[arr[i]] = true;
  let i = 1;
  while (set[i]) i++;
  return i;
}
```

---

# 🟢 STRINGS (26–50)

### 26. Reverse a string
```js
function reverseString(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) result += str[i];
  return result;
}
```

### 27. Palindrome check
```js
function isPalindrome(str) {
  let left = 0, right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) return false;
    left++; right--;
  }
  return true;
}
```

### 28. Anagram check
```js
function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  let count = {};
  for (let i = 0; i < a.length; i++) count[a[i]] = (count[a[i]] || 0) + 1;
  for (let i = 0; i < b.length; i++) {
    if (!count[b[i]]) return false;
    count[b[i]]--;
  }
  return true;
}
```

### 29. Count vowels and consonants
```js
function countVowelsConsonants(str) {
  let vowels = 0, consonants = 0;
  let vowelSet = { a: true, e: true, i: true, o: true, u: true };
  for (let i = 0; i < str.length; i++) {
    let code = str.charCodeAt(i);
    let lower = (code >= 65 && code <= 90) ? String.fromCharCode(code + 32) : str[i];
    if ((lower >= 'a' && lower <= 'z')) {
      if (vowelSet[lower]) vowels++; else consonants++;
    }
  }
  return { vowels, consonants };
}
```

### 30. Count words in a sentence
```js
function countWords(str) {
  let count = 0, inWord = false;
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== ' ' && !inWord) { inWord = true; count++; }
    else if (str[i] === ' ') inWord = false;
  }
  return count;
}
```

### 31. Remove duplicate characters
```js
function removeDuplicateChars(str) {
  let seen = {};
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (!seen[str[i]]) { seen[str[i]] = true; result += str[i]; }
  }
  return result;
}
```

### 32. First non-repeating character
```js
function firstNonRepeating(str) {
  let count = {};
  for (let i = 0; i < str.length; i++) count[str[i]] = (count[str[i]] || 0) + 1;
  for (let i = 0; i < str.length; i++) if (count[str[i]] === 1) return str[i];
  return null;
}
```

### 33. First repeating character
```js
function firstRepeating(str) {
  let seen = {};
  for (let i = 0; i < str.length; i++) {
    if (seen[str[i]]) return str[i];
    seen[str[i]] = true;
  }
  return null;
}
```

### 34. Longest word in a sentence
```js
function longestWord(sentence) {
  let words = [], current = "";
  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] === ' ') { if (current.length > 0) words.push(current); current = ""; }
    else current += sentence[i];
  }
  if (current.length > 0) words.push(current);
  let longest = "";
  for (let i = 0; i < words.length; i++) if (words[i].length > longest.length) longest = words[i];
  return longest;
}
```

### 35. Shortest word in a sentence
```js
function shortestWord(sentence) {
  let words = [], current = "";
  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] === ' ') { if (current.length > 0) words.push(current); current = ""; }
    else current += sentence[i];
  }
  if (current.length > 0) words.push(current);
  let shortest = words[0];
  for (let i = 1; i < words.length; i++) if (words[i].length < shortest.length) shortest = words[i];
  return shortest;
}
```

### 36. Reverse every word in a sentence
```js
function reverseEveryWord(sentence) {
  let result = "", word = "";
  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] === ' ') { result += reverseString(word) + ' '; word = ""; }
    else word += sentence[i];
  }
  result += reverseString(word);
  return result;
}
```

### 37. Reverse the order of words
```js
function reverseWordOrder(sentence) {
  let words = [], word = "";
  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] === ' ') { if (word.length > 0) words.push(word); word = ""; }
    else word += sentence[i];
  }
  if (word.length > 0) words.push(word);
  let result = "";
  for (let i = words.length - 1; i >= 0; i--) {
    result += words[i];
    if (i !== 0) result += ' ';
  }
  return result;
}
```

### 38. Compress a string (`aaabbcc → a3b2c2`)
```js
function compressString(str) {
  let result = "";
  let i = 0;
  while (i < str.length) {
    let count = 1;
    while (i + 1 < str.length && str[i] === str[i + 1]) { count++; i++; }
    result += str[i] + count;
    i++;
  }
  return result;
}
```

### 39. Expand a compressed string
```js
function expandString(str) {
  let result = "";
  let i = 0;
  while (i < str.length) {
    let ch = str[i];
    i++;
    let numStr = "";
    while (i < str.length && str[i] >= '0' && str[i] <= '9') { numStr += str[i]; i++; }
    let count = 0;
    for (let j = 0; j < numStr.length; j++) count = count * 10 + (numStr.charCodeAt(j) - 48);
    for (let k = 0; k < count; k++) result += ch;
  }
  return result;
}
```

### 40. Longest substring without repeating characters
```js
function longestUniqueSubstring(str) {
  let seen = {};
  let start = 0, maxLen = 0;
  for (let end = 0; end < str.length; end++) {
    let ch = str[end];
    if (seen[ch] !== undefined && seen[ch] >= start) start = seen[ch] + 1;
    seen[ch] = end;
    if (end - start + 1 > maxLen) maxLen = end - start + 1;
  }
  return maxLen;
}
```

### 41. Longest palindromic substring
```js
function longestPalindrome(str) {
  let start = 0, maxLen = 1;
  function expand(left, right) {
    while (left >= 0 && right < str.length && str[left] === str[right]) { left--; right++; }
    return right - left - 1;
  }
  for (let i = 0; i < str.length; i++) {
    let len1 = expand(i, i);
    let len2 = expand(i, i + 1);
    let len = len1 > len2 ? len1 : len2;
    if (len > maxLen) { maxLen = len; start = i - ((len - 1) >> 1); }
  }
  let result = "";
  for (let i = start; i < start + maxLen; i++) result += str[i];
  return result;
}
```

### 42. Check whether one string is a rotation of another
```js
function isRotation(a, b) {
  if (a.length !== b.length) return false;
  let doubled = a + a;
  for (let i = 0; i <= doubled.length - b.length; i++) {
    let match = true;
    for (let j = 0; j < b.length; j++) {
      if (doubled[i + j] !== b[j]) { match = false; break; }
    }
    if (match) return true;
  }
  return false;
}
```

### 43. Remove all spaces from a string
```js
function removeSpaces(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) if (str[i] !== ' ') result += str[i];
  return result;
}
```

### 44. Toggle the case of every character
```js
function toggleCase(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    let code = str.charCodeAt(i);
    if (code >= 65 && code <= 90) result += String.fromCharCode(code + 32);
    else if (code >= 97 && code <= 122) result += String.fromCharCode(code - 32);
    else result += str[i];
  }
  return result;
}
```

### 45. Convert snake_case to camelCase
```js
function snakeToCamel(str) {
  let result = "", capitalizeNext = false;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '_') { capitalizeNext = true; continue; }
    if (capitalizeNext) {
      let code = str.charCodeAt(i);
      result += (code >= 97 && code <= 122) ? String.fromCharCode(code - 32) : str[i];
      capitalizeNext = false;
    } else result += str[i];
  }
  return result;
}
```

### 46. Convert camelCase to snake_case
```js
function camelToSnake(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    let code = str.charCodeAt(i);
    if (code >= 65 && code <= 90) result += '_' + String.fromCharCode(code + 32);
    else result += str[i];
  }
  return result;
}
```

### 47. Count occurrences of each character
```js
function charFrequency(str) {
  let count = {};
  for (let i = 0; i < str.length; i++) count[str[i]] = (count[str[i]] || 0) + 1;
  return count;
}
```

### 48. Find all permutations of a string
```js
function permutations(str) {
  let result = [];
  function permute(current, remaining) {
    if (remaining.length === 0) { result.push(current); return; }
    for (let i = 0; i < remaining.length; i++) {
      let next = "";
      for (let j = 0; j < remaining.length; j++) if (j !== i) next += remaining[j];
      permute(current + remaining[i], next);
    }
  }
  permute("", str);
  return result;
}
```

### 49. Check whether two strings differ by exactly one character
```js
function differByOne(a, b) {
  if (a.length !== b.length) return false;
  let diffCount = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diffCount++;
  return diffCount === 1;
}
```

### 50. Longest common prefix
```js
function longestCommonPrefix(strs) {
  if (strs.length === 0) return "";
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    let j = 0;
    while (j < prefix.length && j < strs[i].length && prefix[j] === strs[i][j]) j++;
    let newPrefix = "";
    for (let k = 0; k < j; k++) newPrefix += prefix[k];
    prefix = newPrefix;
  }
  return prefix;
}
```

---

# 🟠 NUMBERS & MATHEMATICS (51–65)

### 51. Reverse a number
```js
function reverseNumber(num) {
  let isNegative = num < 0;
  if (isNegative) num = -num;
  let reversed = 0;
  while (num > 0) {
    let digit = num % 10;
    reversed = reversed * 10 + digit;
    num = (num - digit) / 10;
  }
  return isNegative ? -reversed : reversed;
}
```

### 52. Check if a number is a palindrome
```js
function isPalindromeNumber(num) {
  if (num < 0) return false;
  return num === reverseNumber(num);
}
```

### 53. Check if a number is prime
```js
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) if (num % i === 0) return false;
  return true;
}
```

### 54. Print all prime numbers in a range
```js
function primesInRange(start, end) {
  let result = [];
  for (let i = start; i <= end; i++) if (isPrime(i)) result.push(i);
  return result;
}
```

### 55. Find GCD of two numbers
```js
function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
```

### 56. Find LCM of two numbers
```js
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
```

### 57. Check if a number is Armstrong
```js
function isArmstrong(num) {
  let original = num, digits = 0, temp = num;
  while (temp > 0) { digits++; temp = (temp - temp % 10) / 10; }
  let sum = 0;
  temp = num;
  while (temp > 0) {
    let digit = temp % 10;
    let power = 1;
    for (let i = 0; i < digits; i++) power *= digit;
    sum += power;
    temp = (temp - digit) / 10;
  }
  return sum === original;
}
```

### 58. Check if a number is Perfect
```js
function isPerfect(num) {
  let sum = 0;
  for (let i = 1; i < num; i++) if (num % i === 0) sum += i;
  return sum === num && num !== 0;
}
```

### 59. Check if a number is Strong (sum of factorials of digits = number)
```js
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
function isStrong(num) {
  let temp = num, sum = 0;
  while (temp > 0) {
    let digit = temp % 10;
    sum += factorial(digit);
    temp = (temp - digit) / 10;
  }
  return sum === num;
}
```

### 60. Find all divisors of a number
```js
function divisors(num) {
  let result = [];
  for (let i = 1; i <= num; i++) if (num % i === 0) result.push(i);
  return result;
}
```

### 61. Count digits
```js
function countDigits(num) {
  if (num === 0) return 1;
  num = num < 0 ? -num : num;
  let count = 0;
  while (num > 0) { count++; num = (num - num % 10) / 10; }
  return count;
}
```

### 62. Sum of digits
```js
function sumOfDigits(num) {
  num = num < 0 ? -num : num;
  let sum = 0;
  while (num > 0) { sum += num % 10; num = (num - num % 10) / 10; }
  return sum;
}
```

### 63. Product of digits
```js
function productOfDigits(num) {
  num = num < 0 ? -num : num;
  let product = 1;
  while (num > 0) { product *= num % 10; num = (num - num % 10) / 10; }
  return product;
}
```

### 64. Power of a number without `Math.pow()`
```js
function power(base, exp) {
  let result = 1;
  for (let i = 0; i < exp; i++) result *= base;
  return result;
}
```

### 65. Check if a number is a power of two
```js
function isPowerOfTwo(num) {
  if (num < 1) return false;
  while (num % 2 === 0) num = num / 2;
  return num === 1;
}
```

---

# 🟣 RECURSION (66–75)

### 66. Factorial using recursion
```js
function factorialRec(n) {
  if (n <= 1) return 1;
  return n * factorialRec(n - 1);
}
```

### 67. Fibonacci using recursion
```js
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
```

### 68. Reverse a string using recursion
```js
function reverseStringRec(str, index) {
  index = (index === undefined) ? str.length - 1 : index;
  if (index < 0) return "";
  return str[index] + reverseStringRec(str, index - 1);
}
```

### 69. Reverse an array using recursion
```js
function reverseArrayRec(arr, start, end) {
  if (start === undefined) { start = 0; end = arr.length - 1; }
  if (start >= end) return arr;
  let temp = arr[start];
  arr[start] = arr[end];
  arr[end] = temp;
  return reverseArrayRec(arr, start + 1, end - 1);
}
```

### 70. Binary search using recursion
```js
function binarySearchRec(arr, target, low, high) {
  if (low === undefined) { low = 0; high = arr.length - 1; }
  if (low > high) return -1;
  let mid = (low + high) >> 1;
  if (arr[mid] === target) return mid;
  if (arr[mid] < target) return binarySearchRec(arr, target, mid + 1, high);
  return binarySearchRec(arr, target, low, mid - 1);
}
```

### 71. Generate all subsets
```js
function subsets(arr) {
  let result = [];
  let current = [];
  function helper(index) {
    if (index === arr.length) {
      let copy = [];
      for (let i = 0; i < current.length; i++) copy.push(current[i]);
      result.push(copy);
      return;
    }
    helper(index + 1);            // exclude arr[index]
    current.push(arr[index]);
    helper(index + 1);            // include arr[index]
    current.pop();
  }
  helper(0);
  return result;
}
```

### 72. Generate all permutations (array)
```js
function permutationsArray(arr) {
  let result = [];
  function helper(current, remaining) {
    if (remaining.length === 0) {
      let copy = [];
      for (let i = 0; i < current.length; i++) copy.push(current[i]);
      result.push(copy);
      return;
    }
    for (let i = 0; i < remaining.length; i++) {
      let nextRemaining = [];
      for (let j = 0; j < remaining.length; j++) if (j !== i) nextRemaining.push(remaining[j]);
      current.push(remaining[i]);
      helper(current, nextRemaining);
      current.pop();
    }
  }
  helper([], arr);
  return result;
}
```

### 73. Solve Tower of Hanoi
```js
function towerOfHanoi(n, from, to, aux, moves) {
  moves = moves || [];
  if (n === 1) { moves.push(`Move disk 1 from ${from} to ${to}`); return moves; }
  towerOfHanoi(n - 1, from, aux, to, moves);
  moves.push(`Move disk ${n} from ${from} to ${to}`);
  towerOfHanoi(n - 1, aux, to, from, moves);
  return moves;
}
```

### 74. Generate balanced parentheses
```js
function generateParentheses(n) {
  let result = [];
  function helper(current, open, close) {
    if (current.length === 2 * n) { result.push(current); return; }
    if (open < n) helper(current + '(', open + 1, close);
    if (close < open) helper(current + ')', open, close + 1);
  }
  helper("", 0, 0);
  return result;
}
```

### 75. Solve N-Queens
```js
function solveNQueens(n) {
  let result = [];
  let cols = [];
  for (let i = 0; i < n; i++) cols[i] = -1;

  function isSafe(row, col) {
    for (let r = 0; r < row; r++) {
      let c = cols[r];
      let diff = c - col;
      if (diff < 0) diff = -diff;
      let rowDiff = r - row;
      if (rowDiff < 0) rowDiff = -rowDiff;
      if (c === col || diff === rowDiff) return false;
    }
    return true;
  }

  function helper(row) {
    if (row === n) {
      let copy = [];
      for (let i = 0; i < n; i++) copy.push(cols[i]);
      result.push(copy);
      return;
    }
    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        cols[row] = col;
        helper(row + 1);
        cols[row] = -1;
      }
    }
  }
  helper(0);
  return result;
}
```

---

# 🟡 SEARCHING & SORTING (76–85)

### 76. Bubble Sort
```js
function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = temp;
      }
    }
  }
  return arr;
}
```

### 77. Selection Sort
```js
function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) if (arr[j] < arr[minIndex]) minIndex = j;
    let temp = arr[i]; arr[i] = arr[minIndex]; arr[minIndex] = temp;
  }
  return arr;
}
```

### 78. Insertion Sort
```js
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
    arr[j + 1] = key;
  }
  return arr;
}
```

### 79. Merge Sort
```js
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  let mid = arr.length >> 1;
  let left = [], right = [];
  for (let i = 0; i < mid; i++) left.push(arr[i]);
  for (let i = mid; i < arr.length; i++) right.push(arr[i]);
  return mergeSorted(mergeSort(left), mergeSort(right));
}
```

### 80. Quick Sort
```js
function quickSort(arr, low, high) {
  if (low === undefined) { low = 0; high = arr.length - 1; }
  if (low < high) {
    let pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      if (arr[j] < pivot) {
        i++;
        let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
      }
    }
    let temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;
    let pi = i + 1;
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}
```

### 81. Linear Search
```js
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;
  return -1;
}
```

### 82. Binary Search (iterative)
```js
function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    let mid = (low + high) >> 1;
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
```

### 83. Kth largest element
```js
function kthLargest(arr, k) {
  let copy = [];
  for (let i = 0; i < arr.length; i++) copy.push(arr[i]);
  copy = mergeSort(copy);
  return copy[copy.length - k];
}
```

### 84. Kth smallest element
```js
function kthSmallest(arr, k) {
  let copy = [];
  for (let i = 0; i < arr.length; i++) copy.push(arr[i]);
  copy = mergeSort(copy);
  return copy[k - 1];
}
```

### 85. Search in a rotated sorted array
```js
function searchRotated(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    let mid = (low + high) >> 1;
    if (arr[mid] === target) return mid;
    if (arr[low] <= arr[mid]) {
      if (arr[low] <= target && target < arr[mid]) high = mid - 1;
      else low = mid + 1;
    } else {
      if (arr[mid] < target && target <= arr[high]) low = mid + 1;
      else high = mid - 1;
    }
  }
  return -1;
}
```

---

# 🟤 HASHING / FREQUENCY (86–90)

### 86. Count the frequency of every element
```js
function frequency(arr) {
  let count = {};
  for (let i = 0; i < arr.length; i++) count[arr[i]] = (count[arr[i]] || 0) + 1;
  return count;
}
```

### 87. Find the most frequent element
```js
function mostFrequent(arr) {
  let count = {};
  for (let i = 0; i < arr.length; i++) count[arr[i]] = (count[arr[i]] || 0) + 1;
  let maxCount = 0, result = null;
  for (let key in count) if (count[key] > maxCount) { maxCount = count[key]; result = key; }
  return result;
}
```

### 88. Find the least frequent element
```js
function leastFrequent(arr) {
  let count = {};
  for (let i = 0; i < arr.length; i++) count[arr[i]] = (count[arr[i]] || 0) + 1;
  let minCount = Infinity, result = null;
  for (let key in count) if (count[key] < minCount) { minCount = count[key]; result = key; }
  return result;
}
```

### 89. Check whether two arrays have the same frequency
```js
function sameFrequency(a, b) {
  if (a.length !== b.length) return false;
  let count = {};
  for (let i = 0; i < a.length; i++) count[a[i]] = (count[a[i]] || 0) + 1;
  for (let i = 0; i < b.length; i++) {
    if (!count[b[i]]) return false;
    count[b[i]]--;
  }
  return true;
}
```

### 90. Find the first unique element
```js
function firstUniqueElement(arr) {
  let count = {};
  for (let i = 0; i < arr.length; i++) count[arr[i]] = (count[arr[i]] || 0) + 1;
  for (let i = 0; i < arr.length; i++) if (count[arr[i]] === 1) return arr[i];
  return null;
}
```

---

# ⚫ STACK & QUEUE (91–95)

### 91. Implement a Stack using an array
```js
class Stack {
  constructor() { this.items = []; this.top = -1; }
  push(item) { this.top++; this.items[this.top] = item; }
  pop() {
    if (this.top === -1) return null;
    let item = this.items[this.top];
    this.top--;
    return item;
  }
  peek() { return this.top === -1 ? null : this.items[this.top]; }
  isEmpty() { return this.top === -1; }
}
```

### 92. Implement a Queue using an array
```js
class Queue {
  constructor() { this.items = []; this.front = 0; this.rear = -1; }
  enqueue(item) { this.rear++; this.items[this.rear] = item; }
  dequeue() {
    if (this.front > this.rear) return null;
    let item = this.items[this.front];
    this.front++;
    return item;
  }
  isEmpty() { return this.front > this.rear; }
}
```

### 93. Check balanced parentheses
```js
function isBalanced(str) {
  let stack = [], top = -1;
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch === '(' || ch === '{' || ch === '[') { top++; stack[top] = ch; }
    else if (ch === ')' || ch === '}' || ch === ']') {
      if (top === -1) return false;
      let open = stack[top]; top--;
      if ((ch === ')' && open !== '(') || (ch === '}' && open !== '{') || (ch === ']' && open !== '[')) return false;
    }
  }
  return top === -1;
}
```

### 94. Evaluate a postfix expression
```js
function evaluatePostfix(expr) {
  let stack = [], top = -1;
  let tokens = [], current = "";
  for (let i = 0; i < expr.length; i++) {
    if (expr[i] === ' ') { if (current.length > 0) tokens.push(current); current = ""; }
    else current += expr[i];
  }
  if (current.length > 0) tokens.push(current);

  for (let i = 0; i < tokens.length; i++) {
    let token = tokens[i];
    if (token === '+' || token === '-' || token === '*' || token === '/') {
      let b = stack[top]; top--;
      let a = stack[top]; top--;
      let result;
      if (token === '+') result = a + b;
      else if (token === '-') result = a - b;
      else if (token === '*') result = a * b;
      else result = a / b;
      top++; stack[top] = result;
    } else {
      let num = 0, isNeg = false, start = 0;
      if (token[0] === '-') { isNeg = true; start = 1; }
      for (let j = start; j < token.length; j++) num = num * 10 + (token.charCodeAt(j) - 48);
      if (isNeg) num = -num;
      top++; stack[top] = num;
    }
  }
  return stack[top];
}
```

### 95. Reverse a queue
```js
function reverseQueue(queue) {
  let stack = [], top = -1;
  while (!queue.isEmpty()) { top++; stack[top] = queue.dequeue(); }
  while (top >= 0) { queue.enqueue(stack[top]); top--; }
  return queue;
}
```

---

# 🔴 LINKED LIST (96–100)

```js
class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
```

### 96. Reverse a linked list
```js
function reverseLinkedList(head) {
  let prev = null, current = head;
  while (current !== null) {
    let nextNode = current.next;
    current.next = prev;
    prev = current;
    current = nextNode;
  }
  return prev;
}
```

### 97. Detect a loop in a linked list (Floyd's Cycle Detection)
```js
function hasLoop(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
```

### 98. Find the middle node
```js
function findMiddle(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}
```

### 99. Merge two sorted linked lists
```js
function mergeSortedLists(l1, l2) {
  let dummy = new ListNode(0);
  let current = dummy;
  while (l1 !== null && l2 !== null) {
    if (l1.value <= l2.value) { current.next = l1; l1 = l1.next; }
    else { current.next = l2; l2 = l2.next; }
    current = current.next;
  }
  current.next = (l1 !== null) ? l1 : l2;
  return dummy.next;
}
```

### 100. Remove the Nth node from the end
```js
function removeNthFromEnd(head, n) {
  let dummy = new ListNode(0);
  dummy.next = head;
  let fast = dummy, slow = dummy;
  for (let i = 0; i < n; i++) fast = fast.next;
  while (fast.next !== null) {
    fast = fast.next;
    slow = slow.next;
  }
  slow.next = slow.next.next;
  return dummy.next;
}
```

---

## 💡 Notes
- Hashing/frequency solutions use plain `{}` objects instead of `Map`/`Set` — this is the standard manual way to hash in JS.
- `push`, `pop`, and `.length` are used only to build/manage array/stack storage — not to solve the actual logic of any problem.
- Sorting-based problems (like Kth largest/smallest, triplets) reuse the manually-written `mergeSort`/`insertionSort` from this same file instead of `.sort()`.
- Practice tip: try solving each one on paper or a blank editor first, then compare with the solution here.

Good luck! 🚀