function rest(...num)//... => stand for rest oprator.
{
    console.log(num)
    console.log(typeof num)
    sum=num[0]+num[1]+num[2];
    console.log(sum)
}
rest(13,55,65);
//here numbers 13,55,65 is passed as an argument for num parameter by grouping all values to num parameter using ...(rest)
// and its typeof is object 