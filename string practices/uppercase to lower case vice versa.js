let str = "hELlO World";
let result ="";
for(let char of str){
    if(char === char.toUpperCase()){
        result+=char.toLowerCase();
    }
    else{
        result+=char.toUpperCase();
    }
}
console.log(result);