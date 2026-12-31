// Method #1

let myStr : string = `Happy New Year`;
console.log(myStr);

let newStr : string[] = myStr.split('');
let vowels: string[] = [`a`,`e`,`i`,`o`,`u`];

let vowelsCount: number = 0;
let spaceCount : number = 0;

for(const ch of newStr) {
    if(ch === ' '){
        spaceCount++;
    }
    for(const vow of vowels){
        if(ch === vow){
            vowelsCount++;
        }
    }
}

console.log(`Count of Vowels is: -> ${vowelsCount}`);
console.log(`Count of Consonents is: -> ${newStr.length - vowelsCount - spaceCount}`);

// Method #2

const onlyVowels : string[] = newStr.filter((ch) => vowels.includes(ch));

const onlySpace = newStr.filter((ch) => ch === ' ');

console.log(`Count of Vowels is: -> ${onlyVowels.length}`);
console.log(`Count of consonents is: -> ${newStr.length - onlySpace.length - onlyVowels.length}`);
