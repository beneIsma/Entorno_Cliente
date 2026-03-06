let products = [
    { id: 1, name: "Mouse", price: 15, stock: 10 },
    { id: 2, name: "Keyboard", price: 25, stock: 0 },
    { id: 3, name: "Monitor", price: 120, stock: 4 }
];

function mostrarProductos () {
    products.forEach(product => {
        console.log(`Product: ${product.name} | Stock: ${product.stock} | Price: ${product.price}€`);
    })
}

function filtrarStocks () {
    return products.filter((product) => product.stock > 0);
}

function precioTotal() {
    return products.reduce((cont, product) => {
        cont += product.price * product.stock;
        return cont;
    },0)
}

function algunProductoSinStock () {
    return products.some(product => product.stock === 0);
}

function formateoProductosConMap () {
    return products.map((product) => {
        return product.name
    })
}
function formateoProductosConJoin () {
    let nombres = []
    products.forEach((producto) => nombres.push(producto.name))
    return nombres.join(",")
}
mostrarProductos();
console.log(filtrarStocks());
console.log(`Total ${precioTotal()}€`);
console.log(algunProductoSinStock());
console.log(formateoProductosConMap());
console.log(formateoProductosConJoin());

