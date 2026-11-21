const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function findMaxNumber(arr) {
    let maxNum = arr[0];
    for (let i=1; i < arr.length; i++) {
        if (arr[i] > maxNum) {
            maxNum = arr[i];
        }
    }
    return maxNum;
}

rl.question('Enter numbers separated by commas: ', function(input) {
    const arr = input.split(',').map(Number);
    const maxNumber = findMaxNumber(arr);
    console.log('The maximum number in the array is:', maxNumber);
    rl.close();
});