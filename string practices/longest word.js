let str = "hello programmers welcome to real world";
let split = str.split(" ");
let longest = "";
for (let word of split){
    if(word.length > longest.length){
        longest = word;
        
    }
}
console.log("longest world is: ",longest);