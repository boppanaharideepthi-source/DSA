/*
========================================
Question 4: First Non-Repeating Character
Difficulty: Easy-Medium
========================================

Write a function that returns the first character
that appears only once in the string.

If every character repeats, return null.

Function Signature:
function firstNonRepeatingChar(str) {}

Rules:
❌ Do NOT use Regular Expressions (RegExp)
✅ Any other approach is allowed.

Examples:
firstNonRepeatingChar("aabbcdde")      => "c"
firstNonRepeatingChar("aabbcc")        => null
firstNonRepeatingChar("leetcode")      => "l"
*/

function firstNonRepeatingChar(str) {
  let freq = {};
  // let result = '';
  // for (let i = 0; i < str.length; i++) {
  //   let ch = str[i];
  //   if (!freq[ch]) {
  //     result = ch;
  //     freq={}
  //   }
  // }
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (freq[ch]) {
      freq[ch]++;
    } else {
      freq[ch] = 1;
    }
  }

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (freq[ch] === 1) {
      return ch;
    }
  }
  return null;
}
// ======================
// Test Cases
// ======================

console.log(firstNonRepeatingChar('aabbcdde'));
// Expected: "c"

console.log(firstNonRepeatingChar('leetcode'));
// Expected: "l"

console.log(firstNonRepeatingChar('loveleetcode'));
// Expected: "v"

console.log(firstNonRepeatingChar('aabbcc'));
// Expected: null

console.log(firstNonRepeatingChar('a'));
// Expected: "a"

console.log(firstNonRepeatingChar(''));
// Expected: null

console.log(firstNonRepeatingChar('abcabcde'));
// Expected: "d"

console.log(firstNonRepeatingChar('xxyz'));
// Expected: "y"

console.log(firstNonRepeatingChar('zz'));
// Expected: null
