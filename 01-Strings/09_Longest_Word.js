function longestWord(sentence) {
  let words = sentence.split(' ');
  let max = 0;
  let result = '';

  for (let i = 0; i < words.length; i++) {
    let wordCount = words[i].length;

    if (wordCount > max) {
      max = wordCount;
      result = words[i];
    }
  }

  return result;
}

// Test Cases
console.log(longestWord('I love JavaScript programming')); // programming
console.log(longestWord('The quick brown fox')); // quick
console.log(longestWord('Hello world')); // Hello
