
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}


console.log(`Factorial de 0: ${factorial(0)}`);
console.log(`Factorial de 1: ${factorial(1)}`);
console.log(`Factorial de 3: ${factorial(3)}`);
console.log(`Factorial de 5: ${factorial(5)}`);
console.log(`Factorial de 7: ${factorial(7)}`);
console.log(`Factorial de 10: ${factorial(10)}`);