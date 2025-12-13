// let arr = [13, 44, 235, 99];

// let max = arr.reduce((acc, curr) => {
//     return acc > curr ? acc : curr;
// },0);

// console.log(max);
const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 800 }
];

const formattedProducts = products.map(product => ({
  ...product,
  price: `₹${product.price}`
}));
console.log(formattedProducts)