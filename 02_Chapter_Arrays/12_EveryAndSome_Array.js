console.log([10,20,30].every(num => num > 5)); // true
console.log([10,20,30].every(num => num > 15)); // false

console.log([10,20,30].some(num => num > 15)); // true
console.log([10,20,30].some(num => num > 35)); // false