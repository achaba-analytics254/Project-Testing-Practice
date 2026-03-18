 function sum(a, b) {
    return a + b;
}

 function subtract(a, b) {
    return a - b;
}

 function divide(a, b) {
    return a / b;
}

 function multiply(a, b) {
    return a * b;
}

function myName(name) {
    return name[0].toUpperCase() + name.slice(1);
}

function reverseString(str) {
    return str.split('').reverse().join('');
}

function ceasarCypher(str, shift) {
    return str.split('').map(char => {
        if (char.match(/[a-z]/i)){
            const code = char.charCodeAt(0);
            const base = code >= 65 && code <= 90 ? 65 : 97;

            return String.fromCharCode(
                ((code - base + shift) % 26) + base
            )
        }
        return char;
    })
    .join('');
}

function analyzeArray(arr) {
  const arrLength = arr.length;

  const average =
    arr.reduce((sum, num) => sum + num, 0) / arrLength;

  const minimumNum = Math.min(...arr);
  const maximumNum = Math.max(...arr);

  return {
    average,
    minimumNum,
    maximumNum,
    arrLength,
  };
}

module.exports = {
    sum,
    subtract,
    divide,
    multiply,
    myName,
    reverseString,
    ceasarCypher,
    analyzeArray
}
