//take a string input from user and check whether it is palindrome or not
let str = "A man, a plan, a canal: Panama";

let cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, ''); // Convert to lowercase and remove non-alphanumeric characters

let revStr = "";
for (let i = cleanedStr.length - 1; i >= 0; i--) {
    revStr += cleanedStr[i];
}
if (revStr === cleanedStr) {
    console.log(str + " is a palindrome.");
} else {
    console.log(str + " is not a palindrome.");
}