let arr = [1, 2, 3, 4, 5];
let arr2 = [6, 7, 8, 9, 10];

// Concatenating two arrays
let combinedArr = arr.concat(arr2);
console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]    

// Concatenating two arrays
let newArr = arr.concat([6, 7, 8]);
console.log(newArr); // Output: [1, 2, 3, 4, 5, 6, 7, 8]


// Using the spread operator to concatenate arrays
let d = [...arr, ...arr2];
console.log(d); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

