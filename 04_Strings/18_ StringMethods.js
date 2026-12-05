//String methods used in Playwright are similar to those in JavaScript. Here are some commonly used string methods:

// 1. charAt(index): Returns the character at the specified index.
let str = "Hello, World!";
console.log(str.charAt(7)); // Output: W

// 2. concat(string1, string2, ...): Combines two or more strings and returns a new string.
let str1 = "Hello";
let str2 = "World";
console.log(str1.concat(", ", str2, "!")); // Output: Hello, World!         

// 3. includes(searchString): Checks if a string contains the specified substring and returns true or false.
let str3 = "Playwright is a powerful tool.";
console.log(str3.includes("powerful")); // Output: true 

// 4. indexOf(searchValue): Returns the index of the first occurrence of the specified value, or -1 if not found.
let str4 = "JavaScript is fun.";
console.log(str4.indexOf("is")); // Output: 11

// 5. replace(searchValue, newValue): Replaces the first occurrence of a specified value with a new value.
let str5 = "I love JavaScript.";
console.log(str5.replace("JavaScript", "Playwright")); // Output: I love Playwright.

// 6. slice(startIndex, endIndex): Extracts a section of a string and returns it as a new string.
let str6 = "Playwright is awesome!";
console.log(str6.slice(0, 10)); // Output: Playwright

// 7. split(separator): Splits a string into an array of substrings based on the specified separator.
let str7 = "apple,banana,cherry";
console.log(str7.split(",")); // Output: ["apple", "banana", "cherry"]

// 8. toLowerCase(): Converts a string to lowercase letters.
let str8 = "HELLO, WORLD!";
console.log(str8.toLowerCase()); // Output: hello, world!

// 9. toUpperCase(): Converts a string to uppercase letters.
let str9 = "hello, world!";
console.log(str9.toUpperCase()); // Output: HELLO, WORLD!\

// 10. trim(): Removes whitespace from both ends of a string.
let str10 = "   Hello, World!   ";
console.log(str10.trim()); // Output: Hello, World!

//11 Compare two strings using the === operator
let str11 = "Hello";
let str12 = "Hello";
console.log(str11 === str12); // Output: true

//12 Check if a string starts with a specific substring using startsWith()
let str13 = "Playwright is awesome!";
console.log(str13.startsWith("Playwright")); // Output: true

//13 Check if a string ends with a specific substring using endsWith()
let str14 = "Playwright is awesome!";
console.log(str14.endsWith("awesome!")); // Output: true

//14 Repeat a string a specified number of times using repeat()
let str15 = "Hello! ";
console.log(str15.repeat(3)); // Output: Hello! Hello! Hello!

//15. suppose we have a string = $123.99 , u have to split the string and get the number 123.99 and convert it to a number
let str16 = "$123.99";
let numberStr = str16.slice(1);
let number = parseFloat(numberStr); //parseFloat() is used to convert the string to a floating-point number
console.log(number); // Output: 123.99  

//16 Remove spaces from a string using replace() method
let str17 = "   Hello, World!   ";
let trimmedStr = str17.replace(/\s+/g, ''); // /\s+/g is a regular expression that matches one or more whitespace characters globally in the string
console.log(trimmedStr); // Output: Hello,World!