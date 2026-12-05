// Find Consonants and Vowels in a String
let str = "Hello123 World!"

let vowels = ""
let consonants = ""

let vowelsCount = 0
let consonantsCount = 0

for(let i=0; i<str.length; i++){
    let char = str[i].toLowerCase();
    if(char >= 'a' && char <= 'z'){ // Check if the character is a letter
        if(char ==='a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
            vowels+=char; // Append to vowels if it's a vowel
            vowelsCount++;
        }   else{
            consonants+=char; // Append to consonants if it's a consonant
            consonantsCount++;
        }
    }
}

console.log("Vowels: " + vowels +" Count is: "+vowelsCount); // Output: Vowels: eoo
console.log("Consonants: " + consonants +" Count is: "+consonantsCount); // Output: Consonants: hllwrld

