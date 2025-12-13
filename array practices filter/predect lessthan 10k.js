let arr=[{name: 'phone', price: 32000},
         {name: 'jet', price: 1299999999999},   
         {name: 'electronics', price: 1005} ,  
         {name: 'ship', price: 323433223} ,  
         {name: 'jeep', price: 2233432}   
];
const newarr = arr.filter((val)=>{
    if(val.price<10000){
        return val
    };
})
console.log( 'people lessthan 10k:',newarr);