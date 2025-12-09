let str = "Piece of String stock photo Image of background material A can refer to a flexible cord for tying or a sequence of characters in computer science It can also refer to the wire or cord on musical instruments or rackets a line of things or the one dimensional entities in physics known as cosmic strings and";

let spl = str.toLowerCase().split(" ");
let map = {};
let duplicates = [];

for (let word of spl) {
    map[word] = (map[word] || 0) + 1;
}

for (let word in map) {
    if (map[word] > 1) {
        duplicates.push(word);
    }
}

console.log("Duplicates:", duplicates);
