
let num : number[] = [2, 3, 50, 7, 11, 13, 17, 20, 23, 28, 31, 37, 42, 43, 47]; 

const primeNumbers : number[] = num.filter((n) =>  {
    if(n<=1) return false;
    for(let i=2; i<=Math.sqrt(n);i++){
        if(n%i == 0)
            return false
    }
    return true;
});

console.log(`Total Numbers are => ${num}`);
console.log(`Prime Numbers are => ${primeNumbers}`);