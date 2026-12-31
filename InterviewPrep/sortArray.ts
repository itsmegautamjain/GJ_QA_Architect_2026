// Sorting of Array of numbers

let nums: number[] = [3, 6, 55, 2, 347, 55, 89, 23, 34, 998, 347];

nums.sort((a, b) => a - b);
console.log(`Sorted Array in ascending order is -> ${nums}`);


nums.sort((a, b) => b - a);
console.log(`Sorted Array in descending order is -> ${nums}`);

let cities: string[] = ['Newyork', 'Chicago', 'Denver', 'Anchorage', 'Kansas City'];

cities.sort((a, b) => a.localeCompare(b));
console.log(`Sorted array of cities in ascending order -> ${cities}`);

cities.sort((a, b) => b.localeCompare(a));
console.log(`Sorted array of cities in descending order -> ${cities}`);

// Anagrams 

let strAnagram : string[] = ['evil','live'];

const strAnagramEnriched: string[] = strAnagram.map((s)=>s.toLowerCase().replaceAll(/[^A-Za-z0-9]/g,'').split('').sort().join(''));

console.log(`${strAnagramEnriched}`);

if(strAnagramEnriched[0] === strAnagramEnriched[1]){
    console.log(`Both Strings are anagram`);
}else{
    console.log(`Both Strings are not anagram`);
}