let products = [
    { id: 1, name: "Laptop", price: 80000, quantity: 2 },
    { id: 2, name: "Mouse", price: 1500, quantity: 5 },
    { id: 3, name: "Keyboard", price: 3000, quantity: 3 },
    { id: 4, name: "Monitor", price: 25000, quantity: 2 },
    { id: 5, name: "Headphones", price: 5000, quantity: 4 }
];

let numbers = [10, 20, 30, 40, 50];

let total = numbers.reduce((acc, current) => acc + current );

console.log(total)

let totalPrice = products.reduce((acc, product) => {
    return acc + product.price;
}, 0);

let averagePrice = totalPrice / products.length;

console.log("Average Product Price:", averagePrice);

let totalStock = products.reduce((acc, product) => {
    return acc + product.quantity;
}, 0);

console.log("Total Available Stock:", totalStock);

let mostExpensive = products.reduce((acc, product) => {
    if (product.price > acc.price) {
        return product;
    }
    else {
        return acc;
    }
});

console.log("Most Expensive Product:", mostExpensive);