let arr= [12,3,24,23];
const arrnew=arr.reduce((acc,crr)=>{
    return acc*crr
},1)
console.log(arrnew)