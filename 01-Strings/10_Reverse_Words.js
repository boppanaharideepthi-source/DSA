function reverseWords(sentence) {
  let words = sentence.split(' ');
  let result = '';

  for (let i = words.length - 1; i >= 0; i--) {
    result += words[i];

    if (i > 0) {
      result += ' ';
    }
  }

  return result;
}

// Test Cases
console.log(reverseWords('I love JavaScript'));
// JavaScript love I

console.log(reverseWords('Hello World'));
// World Hello
