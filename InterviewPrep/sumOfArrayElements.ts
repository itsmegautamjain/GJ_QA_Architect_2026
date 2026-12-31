
let nums: number[] = [3, 6, 55, 2, 347, 55, 89, 23, 34, 998, 347];

const sum:number = nums.reduce((n1,n2)=> n1+n2,0);

console.log(`Sum of the numbers -> ${sum}`);