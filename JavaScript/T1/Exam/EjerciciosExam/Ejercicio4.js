/*Ejercicio 4: Gestor de gastos personales (2’5 puntos)
Crea un closure llamado ExpenseTracker() que permite gestionar gastos personales
clasificados por categoría. Crea una variable interna llamada gastos y tendrá la siguiente
estructura.
    let gastos = [
    { id: 1, descripcion: "Coffee", cantidad: 2.5, categoria: "Food" },
    { id: 2, descripcion: "Bus", cantidad: 1.8, categoria: "Transport" },
    { id: 3, descripcion: "Book", cantidad: 12, categoria: "Leisure" }
];
Métodos requeridos:
    - addGasto(description, amount, category): añade un nuevo gasto a mi array de gastos
con un id consecutivo. En este array que te pongo hay un id: 3. Si ejecuto esta función
de addGasto, el siguiente elemento debería de tener un id: 4.
- Eso tiene que hacerse de forma automática.
- Después de añadirse procura que aparezca un mensaje por terminal (Gasto
añadido correctamente, o algo).
- filtrarPorCategoria(categoria): muestra todos los gastos de una categoría.
- total(): calcula el gasto total de este mes. Suma todas las cantidades de mis gastos para
saber cuánto me he gastado en total este mes.
- hayGastoSuperior(limit): comprueba si hay algún gasto superior al límite. Si lo hay, que
me diga el nombre del producto que supera el límite*/

function ExpenseTracker() {

    let gastos = [
        { id: 1, descripcion: "Coffee", cantidad: 2.5, categoria: "Food" },
        { id: 2, descripcion: "Bus", cantidad: 1.8, categoria: "Transport" },
        { id: 3, descripcion: "Book", cantidad: 12, categoria: "Leisure" }
    ];

    let addGasto = (description, amount, category) => {
        let mensaje = "Gasto agregado correctamente";
        gastos.push({id: gastos.length+1, description: description, cantidad: amount, categoria: category});
        console.log(mensaje);
        return gastos;
    }

    let filtrarPorCategoria = (categoria) => {
        let resumen = gastos.reduce((cont, gasto) => {
            if (gasto.categoria === "Food") {
                cont.FOOD++;
            }else if (gasto.categoria === "Transport") {
                cont.TRANSPORT++;
            }else if (gasto.categoria === "Leisure") {
                cont.LEISURE++;
            }else if (gasto.categoria === "Technology") {
                cont.TECHNOLOGY++;
            }
            return cont;
        },{FOOD: 0, TRANSPORT: 0, LEISURE: 0, TECHNOLOGY: 0});

        if (categoria) {
            return resumen[categoria.toUpperCase()];
        }
        return resumen;
    }

    let total = () => {
        return gastos.reduce((cont, gasto) => {
            return cont + gasto.cantidad;
        },0);
    }

    let hayGastoSuperior = (limit) => {

        let producto = "";
        let mensaje = "Noy hay productos que superen el límite establecido";
        let supera = gastos.some(gasto => gasto.cantidad > limit);
        if (supera){
            for (let gasto of gastos) {
                if (gasto.cantidad > limit) {
                    producto = gasto.descripcion;
                }
            }
            return `El ${producto} supera el límite establecido de ${limit}$`;
        }else {
            return mensaje;
        }
    }
    return {
        addGasto,
        filtrarPorCategoria,
        total,
        hayGastoSuperior
    }
}

const gestor = new ExpenseTracker();
console.log(gestor.addGasto("juguete", 10,"Technology"));
console.log(`Hay: ${gestor.filtrarPorCategoria("Food")} gasto`);
console.log(`Total gasto del mes: ${gestor.total()}$`);
console.log(gestor.hayGastoSuperior(11));