/*
========================================
Question 3: Count Vowels
Difficulty: Easy
========================================

Write a function that returns the total number of vowels
(a, e, i, o, u) present in a given string.

Treat uppercase and lowercase vowels the same.

Function Signature:
function countVowels(str) {}

Rules:
❌ Do NOT use Regular Expressions (RegExp)
✅ Any other approach is allowed.

Examples:
countVowels("hello")        => 2
countVowels("JavaScript")   => 3
countVowels("AEIOU")        => 5
*/

function countVowels(str) {
  let vowels = 'aeiouAEIOU';
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}

// ======================
// Test Cases
// ======================

console.log(countVowels('hello'));
// Expected: 2

console.log(countVowels('JavaScript'));
// Expected: 3

console.log(countVowels('AEIOU'));
// Expected: 5

console.log(countVowels('OpenAI'));
// Expected: 4

console.log(countVowels('bcdfg'));
// Expected: 0

console.log(countVowels(''));
// Expected: 0

console.log(countVowels('a'));
// Expected: 1

console.log(countVowels('A'));
// Expected: 1

console.log(countVowels('Interview Preparation'));
// Expected: 9

console.log(countVowels('12345'));
// Expected: 0

console.log(countVowels('!@#$%'));
// Expected: 0
