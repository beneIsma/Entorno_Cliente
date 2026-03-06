/*Ejercicio 1:
Panel de pedidos del día (2’5 puntos)
Una cafetería quiere un resumen claro de los pedidos del día a partir de un array de
objetos. Escribe un script que, solo por consola, muestre un listado legible de los pedidos (por
ejemplo: Order: NAME x QTY = SUBTOTAL), calcule el total de unidades vendidas, detecte si
hubo algún producto agotado (fueraDeStock === true) y genere una vista invertida de los
pedidos según se cerraron al final del día sin mutar el array original.*/



let orders = [
    { id: 1, nombre: "Espresso", cantidad: 2, precio: 1.5, fueraDeStock: false },
    { id: 2, nombre: "Latte", cantidad: 3, precio: 2.8, fueraDeStock: false },
    { id: 3, nombre: "Mocha", cantidad: 1, precio: 3.2, fueraDeStock: true }
];

for (let order of orders) {
    console.log(`Order: ${order.id} | ${order.nombre} x ${order.cantidad} = ${(order.precio * order.cantidad).toFixed(2)}`);
}
function total() {
    let total = 0;
    for (let order of orders) {
        total += order.precio * order.cantidad;
    }
    return (total).toFixed(2);
}
function detectarProductoAgotado() {
    let productoAgotado = orders.some(order => order.fueraDeStock);
    return productoAgotado;
}

function revertirLista() {
    let listaInvertida = orders.map(order => {return order});
    listaInvertida.reverse();
    return listaInvertida;
}
console.log(`Total: ${total()}$\n`);
console.log(detectarProductoAgotado());
console.log(revertirLista());

