// Question 17: Find the GCD of two numbers

let number1 = 12;
let number2 = 18;

let a = number1;
let b = number2;

while (b !== 0) {
    let remainder = a % b;
    a = b;
    b = remainder;
}

console.log("GCD of " + number1 + " and " + number2 + " is: " + a);