// index.js
import { isPrime } from './isPrime.js';

const numbers = [2, 10, 17, 21, 29, -3, 'hello'];

for (const num of numbers) {
    if (typeof num !== 'number' || !Number.isFinite(num) || !Number.isInteger(num)) {
        console.log(`${num} is not a valid integer.`);
    } else if (isPrime(num)) {
        console.log(`${num} is a prime number.`);
    } else {
        console.log(`${num} is not a prime number.`);
    }
}
