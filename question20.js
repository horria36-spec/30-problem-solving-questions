// Question 20: Print all even numbers from 1 to N

let n = 20;

console.log("Even numbers from 1 to " + n + ":");

for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}