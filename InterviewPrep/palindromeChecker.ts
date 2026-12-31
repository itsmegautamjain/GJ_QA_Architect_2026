// Method #1
let nums: number[] = [121, 786, 4554, 252, 4556, 9009];

const palindromeNumbers: number[] = nums.filter((n) => {
    let temp: number = 0;
    let tempNum: number = n;
    while (tempNum > 0) {
        temp = temp * 10 + tempNum % 10;
        tempNum = Math.floor(tempNum / 10);
    };
    return temp == n;
});

console.log(`Palindrome Numbers are: -> ${palindromeNumbers}`);

// Method #2 -> Using String Reverse

let numString: string[] = nums.map((n) => n.toString());

const reverseNumString: string[] = numString.map((str) => str.split('').reverse().join(''));
console.log(`Reverse String Array -> ${reverseNumString}`);

const reverseNums: number[] = reverseNumString.map((str) => parseInt(str));
console.log(`Reverse number Array -> ${reverseNums}`);

const palindromeNumberArray: number[] = reverseNums.filter((n) => nums.includes(n));
console.log(`Palindrome Numbers are: -> ${palindromeNumberArray}`);

// String reverse <-> Reverse Array Elements
// palindrome