function compressString(str) {
  let count = 1;
  let result = '';

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += str[i] + count;
      count = 1;
    }
  }

  return result;
}

// Test Cases
console.log(compressString('aaabbc')); // a3b2c1
console.log(compressString('abcd')); // a1b1c1d1
console.log(compressString('aabcccccaaa')); // a2b1c5a3
