let ar = [1, 2, 3, 4, 5, 6];
let result = [];

for (let i = 0, j = 0; i < ar.length; i++) {
    if (ar[i] % 2 == 1) {
        result.push(ar[i]);
        j++;
    } else {
        ar[j - 1] = ar[i];
    }
}

let reslength = result.length;
for (let i = 0; i < (ar.length - reslength); i++) {
    result.push(ar[reslength + i]);
}

// console.log(result)

let str = 'sidharth tae';
// aeiou

let map = {};

for (let char of str) {
    if (/[aeiou]/i.test(char)) {
        map[char] = (map[char] || 0) + 1;
    }
}

for (let value in map) {
    if (map[value] === 1) {
        console.log(`${value}:${map[value]}`)
    }
}

function sumPrime(ar, index = 0) {
    if (ar.length <= index)
        return 0;

    let num = ar[index];

    if (num < 2) return 0 + sumPrime(ar, index + 1);

    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    return (isPrime ? num : 0) + sumPrime(ar, index + 1)
}

//map
const people = [
    { name: "Alice", age: 21 },
    { name: "Bob", age: 22 },
    { name: "Charlie", age: 21 },
    { name: "David", age: 23 },
    { name: "Eva", age: 22 }
];

//let map = new Map();

// for(let person of people){
//     if(map.has(person.age)){
//         map.get(person.age).push(person.name);
//     }else{
//         map.set(person.age,[person.name]);
//     }   
// }

// duplicate remove from array
let arr = [1, 2, 3, 4, 5, 6, 1, 2, 3,1];//456
// arr = [...new Set(arr)];

let maper = [];
let result2 = [];

for (let num of arr) {
    // maper.set(num, (maper.get(num) || 0) + 1);
    maper[num] = (maper[num] || 0) + 1;
}

// console.log(maper)


for (let key of arr) {
    if (maper[key] === 1) {
        result2.push(key);
    }
}

//  console.log(result2);



