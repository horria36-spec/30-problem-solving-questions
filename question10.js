// Question 10: Check whether a number is a palindrome

let number = 121;
let originalNumber = number;
let reverse = 0;

while (number > 0) {
    let digit = number % 10;
    reverse = reverse * 10 + digit;
    number = Math.floor(number / 10);
}

if (originalNumber === reverse) {
    console.log(originalNumber + " is a palindrome");
} else {
    console.log(originalNumber + " is not a palindrome");
}