// Remove Duplicates
let nums: number[] = [3, 6, 55, 2, 347, 55, 89, 23, 34, 998, 347];

const uniqueNumbers: number[] = nums.filter((n) => {
    let index: number = nums.indexOf(n);
    if (nums.indexOf(n, index + 1) < 0) {
        return true;
    } else {
        return false;
    }
});

console.log(`After Duplicates are removed -> ${uniqueNumbers}`);

// Find Maximum 

const maxNum: number = Math.max(...nums);
console.log(`Maximum number in the given array is-> ${maxNum}`);

// Find Minimum 

const minNum: number = Math.min(...nums);
console.log(`Minimum number in the given array is-> ${minNum}`);

// Find Frequency of Array Elements

let freq: number;

const freqe = nums.map((n) => {
    freq=0;
    const ind = nums.indexOf(n);
    freq++;
    for (let i = ind + 1; i < nums.length; i++) {
        if (nums.indexOf(n, i) < 1) {
            continue;
        } else {
            freq++;
            i=nums.indexOf(n,i);
        }
    }
    return (n.toString() + ' -> '+ freq.toString());
})

console.log(`Array Elements along with their frequency -> ${freqe}`);


// duplicates  <-> Remove Duplicates and Find Duplicates
// frequency
