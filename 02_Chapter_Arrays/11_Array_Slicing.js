//what is array slicing in javascript?
//Array slicing in JavaScript refers to the process of extracting a portion of an array and creating a new array from that portion. This is typically done using the `slice()` method, which takes two arguments: the starting index (inclusive) and the ending index (exclusive). The original array remains unchanged, and a new array is returned containing the selected elements.

let arr = [1, 2, 3, 4, 5, 6];
// Slicing from index 2 to 4 (elements at index 2 and 3)
let slicedArr = arr.slice(2, 4);
console.log(slicedArr); // Output: [3, 4]

// Slicing from index 0 to 3 (elements at index 0, 1, and 2)
let slicedArr2 = arr.slice(0, 3);
console.log(slicedArr2); // Output: [1, 2, 3] 

let slicedArr3 = arr.slice(3); // Slicing from index 3 to the end of the array
console.log(slicedArr3); // Output: [4, 5, 6]

let slicedArr4 = arr.slice(-3); // Slicing the last 3 elements of the array
console.log(slicedArr4); // Output: [4, 5, 6]

