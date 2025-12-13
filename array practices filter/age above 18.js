let age=[{name: 'john', age: 32},
         {name: 'jithu', age: 12},   
         {name: 'husn', age: 15} ,  
         {name: 'sagar', age: 23} ,  
         {name: 'joshi', age: 22}   
];
const eigteen = age.filter((val)=>{
    if(val.age>18){
        return val
    };
})
console.log( 'people above 18:',eigteen);