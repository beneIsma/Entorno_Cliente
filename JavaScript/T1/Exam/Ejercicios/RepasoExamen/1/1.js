let products = [
    { id: 1, name: "Mouse", stock: 10, price: 15 },
    { id: 2, name: "Keyboard", stock: 0, price: 25 },
    { id: 3, name: "Monitor", stock: 5, price: 120 }
];

function mostrarInfo() {
    products.forEach((producto) => {
        console.log(`${producto.name} | ${producto.stock}`)
    })
}
function stockDisponible() {
    return products.filter((producto) => producto.stock > 0)
}
function precioTotal() {
    return products.reduce((cont, producto) => {
       cont += producto.price * producto.stock
        return cont
    },0)
}
function mostrarProductosAgotados() {
    let productosAgotados = []
    products.some((producto) => {
        if (producto.stock === 0) {
            productosAgotados.push(producto)
        }
    })
    return productosAgotados
}
function formateoNombres() {
    //return products.map((producto) => {
    //    return producto.name + ","
    //})
    nombres = []
    products.forEach((producto) => nombres.push(producto.name))
    return nombres.join(",")
}

mostrarInfo()
console.log(stockDisponible())
console.log(precioTotal())
console.log(mostrarProductosAgotados())
console.log(formateoNombres())
