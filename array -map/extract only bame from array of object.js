let arr = [
    { id: 1, name: 'dilshad' },
    { id: 2, name: 'dilu' }
]
const newarr = arr.filter((val) => val).map((val) =>
    val.name)
console.log(newarr)