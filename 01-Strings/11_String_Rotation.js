function isRotation(str1, str2) {
  if (str1.length !== str2.length) return false;

  let combined = str1 + str1;

  return combined.includes(str2);
}

// Test Cases
console.log(isRotation('waterbottle', 'erbottlewat')); // true
console.log(isRotation('abcde', 'cdeab')); // true
console.log(isRotation('abcde', 'abced')); // false
console.log(isRotation('hello', 'llohe')); // true
console.log(isRotation('abc', 'acb')); // false
