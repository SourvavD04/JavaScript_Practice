//Function
function greet(name) {
    console.log("Hello, " + name + "!");
}
greet("Alice"); // Output: Hello, Alice!


//Function with return value
function add(a,b) {
    return a + b;
}

function substract(a,b) {
    return a - b;
}

function multiply(a,b) {
    return a * b;
}

let result1 = add(5, 3);
console.log("Addition: " + result1); // Output: Addition: 8

let result2 = substract(10, 4);
console.log("Subtraction: " + result2); // Output: Subtraction: 6   

let result3 = multiply(6, 7);
console.log("Multiplication: " + result3); // Output: Multiplication: 42