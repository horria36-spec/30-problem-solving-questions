// Question 13: Find the smallest digit in a number

let number = 58321;
let smallestDigit = 9;

while (number > 0) {
    let digit = number % 10;

    if (digit < smallestDigit) {
        smallestDigit = digit;
    }

    number = Math.floor(number / 10);
}

console.log("Smallest digit:", smallestDigit);