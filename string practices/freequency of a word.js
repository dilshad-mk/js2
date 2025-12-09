let str = 'hello world is world is rounded?';
let words = str.split(" ");
let result = {};

for (let word of words) {
    if (result[word]) {
        // console.log(result[word])
        result[word]++; 
    } else {
        result[word] = 1;
    }
}

console.log(result);
