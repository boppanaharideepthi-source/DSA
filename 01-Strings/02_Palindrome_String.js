/*
========================================
Question 2: Check Palindrome
Difficulty: Easy
========================================

Write a function that returns true if the given string is a palindrome,
otherwise return false.

A palindrome reads the same forward and backward.

Function Signature:
function isPalindrome(str) {}

Rules:
❌ Do NOT use Array.prototype.reverse()
✅ Any other approach is allowed.

Examples:
isPalindrome("madam")      => true
isPalindrome("racecar")    => true
isPalindrome("hello")      => false
*/

function isPalindrome(str) {
  let result = '';
  let reversed = str;
  for (let i = reversed.length - 1; i >= 0; i--) {
    result += reversed[i];
  }
  return str == result;
}

// ======================
// Test Cases
// ======================

console.log(isPalindrome('madam'));
// Expected: true

console.log(isPalindrome('racecar'));
// Expected: true

console.log(isPalindrome('hello'));
// Expected: false

console.log(isPalindrome('a'));
// Expected: true

console.log(isPalindrome(''));
// Expected: true

console.log(isPalindrome('aa'));
// Expected: true

console.log(isPalindrome('ab'));
// Expected: false

console.log(isPalindrome('12321'));
// Expected: true

console.log(isPalindrome('12345'));
// Expected: false

console.log(isPalindrome('race car'));
// Expected: false
