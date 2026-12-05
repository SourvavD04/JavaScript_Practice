let str = "Hello123 World!"

let rev = ""

for(let i = str.length - 1;i>=0;i--){
    rev += str[i]
}
console.log("The Reversed String is :"+rev)