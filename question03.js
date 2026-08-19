// Question 3: Find the largest of three numbers

let number1 = 25;
let number2 = 40;
let number3 = 15;

if (number1 >= number2 && number1 >= number3) {
    console.log(number1 + " is the largest number");
} else if (number2 >= number1 && number2 >= number3) {
    console.log(number2 + " is the largest number");
} else {
    console.log(number3 + " is the largest number");
}