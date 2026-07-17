/*
========================================
Question 7: Check Anagram
Difficulty: Easy-Medium
========================================

Write a function that returns true if two strings
are anagrams of each other, otherwise return false.

Two strings are anagrams if they contain the same
characters with the same frequency.

Return false if the lengths are different.

Function Signature:
function isAnagram(str1, str2) {}

Rules:
❌ Do NOT sort the strings.
❌ Do NOT use Regular Expressions (RegExp)
✅ Any other approach is allowed.

Examples:
isAnagram("listen", "silent")      => true
isAnagram("triangle", "integral")  => true
isAnagram("hello", "world")        => false
*/

function isAnagram(str1, str2) {
  let freq = {};
  for (let i = 0; i < str1.length; i++) {
    let ch = str1[i];
    if (freq[ch]) {
      freq[ch]++;
    } else {
      freq[ch] = 1;
    }
  }
  for (let i = 0; i < str2.length; i++) {
    let ch = str2[i];
    if (!freq[ch]) {
      return false;
    }
    freq[ch]--;
  }
  return true;
}

// ======================
// Test Cases
// ======================

console.log(isAnagram('listen', 'silent'));
// Expected: true

console.log(isAnagram('triangle', 'integral'));
// Expected: true

console.log(isAnagram('anagram', 'nagaram'));
// Expected: true

console.log(isAnagram('hello', 'world'));
// Expected: false

console.log(isAnagram('rat', 'car'));
// Expected: false

console.log(isAnagram('aabbcc', 'abcabc'));
// Expected: true

console.log(isAnagram('', ''));
// Expected: true

console.log(isAnagram('a', 'a'));
// Expected: true

console.log(isAnagram('ab', 'abc'));
// Expected: false

console.log(isAnagram('abcd', 'abce'));
// Expected: false
console.log(isAnagram('aab', 'abb'));
// Expected: false
// Your Output: true ❌
