let arr = [12,10,5,7556,8,14,9,24,11];
let reuslt;
let even_count=0;
let odd_count=0;

for(let i=0;i<arr.length;i++){
    if(arr[i]%2==0){
        even_count++;
    }
    else{
        odd_count++
    }
};
console.log(`${odd_count} number of odd numbers`);
console.log(`${even_count} number of even numbers`);