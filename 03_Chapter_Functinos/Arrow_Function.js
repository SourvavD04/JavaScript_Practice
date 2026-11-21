//Arrow Functions are a more concise way to write functions in JavaScript. They are often used for short, single-line functions, and they do not have their own 'this' context.

// Basic syntax of an arrow function    

// (parameters) => { function body }

// Example of a simple arrow function that adds two numbers
const add = (a, b) => {
    return a + b;
};

// Example of an arrow function with a single parameter and implicit return
const square = x => x * x;  

// Example of an arrow function with no parameters
const greet = () => {
    console.log("Hello, World!");
};

let result1 = add(5, 3);
console.log("Addition: " + result1); // Output: Addition: 8

let result2 = square(4);
console.log("Square: " + result2); // Output: Square: 16

greet(); // Output: Hello, World!   

// Arrow functions are particularly useful in array methods like map, filter, and reduce. For example:const numbers = [1, 2, 3, 4, 5];
// map works by applying a function to each element of the array and returning a new array with the results. Here, we use an arrow function to double each number in the array:
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(x => x * 2);
console.log("Doubled: " + doubled); // Output: Doubled: 2,4,6,8,10  

// filter works by applying a function to each element of the array and returning a new array with only the elements that pass the test. Here, we use an arrow function to filter out even numbers:
const evenNumbers = numbers.filter(x => x % 2 === 0);
console.log("Even Numbers: " + evenNumbers); // Output: Even Numbers: 2,4   

// reduce works by applying a function to each element of the array and accumulating a single result. Here, we use an arrow function to sum all the numbers in the array:
const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Sum: " + sum); // Output: Sum: 15