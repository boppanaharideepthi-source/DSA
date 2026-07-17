/*
========================================
Question 6: Remove Duplicates from a String
Difficulty: Easy-Medium
========================================

Write a function that removes duplicate characters
from a string while keeping the first occurrence.

The order of characters should remain the same.

If the string is empty, return an empty string.

Function Signature:
function removeDuplicates(str) {}

Rules:
❌ Do NOT use Set
❌ Do NOT use Regular Expressions (RegExp)
✅ Any other approach is allowed.

Examples:
removeDuplicates("programming")   => "progamin"
removeDuplicates("aabbcc")        => "abc"
removeDuplicates("hello")         => "helo"
*/

function removeDuplicates(str) {
  let freq = {};
  let result = '';
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (!freq[ch]) {
      result += ch;
      freq[ch] = 1;
    }
  }
  return result;
}

// ======================
// Test Cases
// ======================

console.log(removeDuplicates('programming'));
// Expected: "progamin"

console.log(removeDuplicates('aabbcc'));
// Expected: "abc"

console.log(removeDuplicates('hello'));
// Expected: "helo"

console.log(removeDuplicates('mississippi'));
// Expected: "misp"

console.log(removeDuplicates('aaaa'));
// Expected: "a"

console.log(removeDuplicates(''));
// Expected: ""

console.log(removeDuplicates('abc'));
// Expected: "abc"

console.log(removeDuplicates('112233'));
// Expected: "123"

console.log(removeDuplicates('banana'));
// Expected: "ban"

console.log(removeDuplicates('interview'));
// Expected: "intervw"
