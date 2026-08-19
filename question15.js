// Question 15: Print all prime numbers from 1 to N

let n = 20;

console.log("Prime numbers from 1 to " + n + ":");

for (let number = 2; number <= n; number++) {
    let isPrime = true;

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(number);
    }
}