// Question 12: Find the largest digit in a number

let number = 58321;
let largestDigit = 0;

while (number > 0) {
    let digit = number % 10;

    if (digit > largestDigit) {
        largestDigit = digit;
    }

    number = Math.floor(number / 10);
}

console.log("Largest digit:", largestDigit);