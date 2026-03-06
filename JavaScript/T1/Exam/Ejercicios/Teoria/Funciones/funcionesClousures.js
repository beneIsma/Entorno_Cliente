function contador(){
    const incrementar = (contador) => {
        return ++contador;
    }
    const reducir = (contador) => {
        //if(contador !== 0){
        //    return contador--;
        //}else {
        //    return 0;
        //}
        return contador !==0 ? --contador : 0;
    }
    const mostrarContador = (contador) => {
        console.log("Mi contador es :", contador);
    }
    return {
        incrementar,
        reducir,
        mostrarContador,
    }
};

let miContador = contador(); //LLAMAMOS A CONTADOR(FUNCION) Y ESTA NOS RETORNA 3 VARIABLES
console.log(miContador.incrementar(1));
console.log(miContador.reducir(4));
miContador.mostrarContador(miContador.incrementar(2));

function contador(){
    let contador = 0;
    const incrementar = () => {
        return ++contador;
    }
    const reducir = () => {
        //if(contador !== 0){
        //    return contador--;
        //}else {
        //    return 0;
        //}
        return contador !==0 ? --contador : 0;
    }
    const mostrarContador = () => {
        console.log("Mi contador es :", contador);
    }
    return {
        incrementar,
        reducir,
        mostrarContador,
    }
};

let miContador2 = contador();
console.log(miContador2.incrementar());


function carrito () {
    let productos = []
    const aniadirProducto = (nombre,precio) => {
        productos.push({nombre: nombre,precio: precio});
    }
    const removeProducto = (nombre) => {
        productos = productos.filter(producto => producto.nombre !== nombre);
    }
    const totalCarrito = () => {
        return productos.reduce((total,producto) => {
            return total + producto.precio;
        },0)
    }
    const mostrarCarrito = () => {
        console.log(productos)
    }
    return {
        aniadirProducto,
        removeProducto,
        totalCarrito,
        mostrarCarrito,
    }
}

let compra = carrito();
compra.mostrarCarrito();
compra.aniadirProducto("nike",90);
compra.mostrarCarrito();
compra.aniadirProducto("jordan",90);
compra.mostrarCarrito();
compra.removeProducto("nike");
compra.mostrarCarrito();
compra.aniadirProducto("jordan",10);
compra.mostrarCarrito();
console.log(compra.totalCarrito());


