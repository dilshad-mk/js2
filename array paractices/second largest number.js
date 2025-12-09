let arr=[23,434,45435,22,333]
let large=0;
for(let i=0;i<=arr.length;i++){
    if(large<arr[i]){
        large=arr[i];
    }
}console.log(large);