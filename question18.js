// Question 18: Find the LCM of two numbers

let number1 = 12;
let number2 = 18;

let max = Math.max(number1, number2);
let lcm = max;

while (lcm % number1 !== 0 || lcm % number2 !== 0) {
    lcm++;
}

console.log("LCM of " + number1 + " and " + number2 + " is: " + lcm);