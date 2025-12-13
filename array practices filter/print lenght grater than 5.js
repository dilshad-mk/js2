let arr = ["apple","banana",'orenge',"greenapple",'kiwi'];
const newarr = arr.filter((val)=>{
 if(val.length==5)
 {
    return val
 }
})
console.log(newarr)