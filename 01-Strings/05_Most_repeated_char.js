/*
========================================
Question 5: Find Most Repeated Character
Difficulty: Easy-Medium
========================================

Write a function that returns the character
that appears the most times in the given string.

If multiple characters have the same highest frequency,
return the one that appears first.

If the string is empty, return null.

Function Signature:
function mostRepeatedChar(str) {}

Rules:
❌ Do NOT use Regular Expressions (RegExp)
✅ Any other approach is allowed.

Examples:
mostRepeatedChar("javascript")    => "a"
mostRepeatedChar("aabbbcc")       => "b"
mostRepeatedChar("abc")           => "a"
*/

function mostRepeatedChar(str) {
if(str.length===0) return null
let freq={}
for(let i=0;i<str.length;i++){
  let ch=str[i]
  if(freq[ch]){
    freq[ch]++
  }else{
    freq[ch]=1
  }
}
let count=0
let result=""
for(let i=0;i<str.length;i++){
  let ch=str[i]
  if(freq[ch]>count){
    count=freq[ch]
    result=ch
  }
}
return result
}



// ======================
// Test Cases
// ======================

console.log(mostRepeatedChar("javascript"));
// Expected: "a"

console.log(mostRepeatedChar("aabbbcc"));
// Expected: "b"

console.log(mostRepeatedChar("mississippi"));
// Expected: "i"

console.log(mostRepeatedChar("abc"));
// Expected: "a"

console.log(mostRepeatedChar("aaaa"));
// Expected: "a"

console.log(mostRepeatedChar(""));
// Expected: null

console.log(mostRepeatedChar("112233333"));
// Expected: "3"

console.log(mostRepeatedChar("aabb"));
// Expected: "a"

console.log(mostRepeatedChar("zzzzaab"));
// Expected: "z"

console.log(mostRepeatedChar("hello world"));
// Expected: "l"