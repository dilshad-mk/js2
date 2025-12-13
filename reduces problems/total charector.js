let arr =["hello","world"];
const newarr = arr.reduce((acc,val)=>{
    return acc+val.length;
},0)
console.log(newarr)