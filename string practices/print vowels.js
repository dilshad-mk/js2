let str =(string)=>{
    let vowels = "aeiouAEIOU";
    let count = 0;
    // let sep = string.split("");
    for(let char of string){
        // console.log(char)
        if(vowels.includes(char)){
            count++ ;
        }
    }
    return count;
}
console.log(str("aeibfd"));