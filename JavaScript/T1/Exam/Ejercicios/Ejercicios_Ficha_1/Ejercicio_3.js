let productos = [
    {nombre: "Pan", precio: 2, stock: 10, selected: true},
    {nombre: "Leche", precio: 1.5, stock: 0, selected: false},
    {nombre: "Huevos", precio: 3, stock: 4, selected: true},
    {nombre: "Queso", precio: 5, stock: 7, selected: false}
];

for (let producto of productos) {
    if (producto.stock === 0){
        console.log(`${producto.nombre} - "Agotado"`)
    }else if (producto.stock < 5){
        console.log(`${producto.nombre} - "Pocas unidades"`)
    }else if (producto.stock > 5){
        console.log(`${producto.nombre} -"Disponible"`)
    }
}
let contadorProductos = 0
let sumaPrecios = 0
    while(contadorProductos < productos.length){
        if (productos[contadorProductos].selected === true) {
            sumaPrecios += productos[contadorProductos].precio
        }
        contadorProductos++
}
console.log(sumaPrecios);
