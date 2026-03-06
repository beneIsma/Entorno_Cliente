let productos = [
    {id: 1, name: "Ratón", price: 15, stock: 10},
    {id: 2, name: "Teclado", price: 25, stock: 5},
    {id: 3, name: "Monitor", price: 120, stock: 0},
    {id: 4, name: "Nintendo", price: 399, stock: 2},
]

function gestionEmpresa() {
    const aplicarIva = (porcentaje) => {
        return productos.map((producto) => {
            let copia = {...producto};
            let descuento = (copia.price * (porcentaje / 100));
            copia.price -= descuento;
            return copia;
        });
    }
    const aplicarDescuento = (precioMin, porcentaje) => {
        productos.map((producto) => {
            if (producto.price >= precioMin) {
                let descuento = (producto.price * (porcentaje/100));
                producto.price -= descuento;
            }
        });
        return productos;
        }
        const reverseLista = () => {
            return productos.reverse();
        }
        const mostrarProductos = () => {
            return productos
    }
    return {
        aplicarIva,
        aplicarDescuento,
        reverseLista,
        mostrarProductos,
    }
}

const gestion = gestionEmpresa();
console.log(gestion.aplicarIva(20));
console.log(gestion.aplicarDescuento(50,20));
console.log(gestion.reverseLista());
console.log(gestion.mostrarProductos());