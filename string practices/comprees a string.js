let str = "hello every one how is the day going it is good?";
let words = str.split(" ").join("");
let count = 1;
let result ="";

    for(i=0 ; i < str.length; i++){
        if(words[i]===words[i+1]){
            count ++;
            // result += str + count;
        }
        else
        {
            result += words[i]+count;
            count =1 
            // result += str + count
            
        }
    }


        console.log(result)
