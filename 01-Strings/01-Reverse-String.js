/*
========================================
Question 1: Reverse a String
Difficulty: Easy
========================================

Write a function that reverses the given string.

Function Signature:
function reverseString(str) {}

Rules:
❌ Do NOT use Array.prototype.reverse()
✅ Any other approach is allowed.

Examples:
reverseString("hello")       => "olleh"
reverseString("JavaScript")  => "tpircSavaJ"
reverseString("madam")       => "madam"
*/

function reverseString(str) {
  let reversedStr = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversedStr += str[i];
  }
  return reversedStr;
}

// ======================
// Test Cases
// ======================

console.log(reverseString('hello'));
// Expected: "olleh"

console.log(reverseString('JavaScript'));
// Expected: "tpircSavaJ"

console.log(reverseString('madam'));
// Expected: "madam"

console.log(reverseString('a'));
// Expected: "a"

console.log(reverseString(''));
// Expected: ""

console.log(reverseString('12345'));
// Expected: "54321"

console.log(reverseString('race car'));
// Expected: "rac ecar"

console.log(reverseString('!@#$'));
// Expected: "$#@!"

console.log(reverseString(' '));
// Expected: " "

console.log(reverseString('aa'));
// Expected: "aa"

console.log(reverseString('ab'));
// Expected: "ba"
