let str = "malayalam is pallindrom like racecar and madam and also level";
let word = str.split(" ");
console.log(str);
console.log("pallindroms are::");
// let pallindroms ="";
for(let words of word){
   let rev = words.split("").reverse().join("");
   if( rev == words){
    console.log(words);
   }
}