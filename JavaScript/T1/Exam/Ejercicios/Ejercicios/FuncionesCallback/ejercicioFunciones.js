//# Ejercicios completos hasta Arrow Functions
//
//- Crear una variable con una función que multiplique numeros (...) y devuelva el total.
//- Crea una arrow function llamada dividir que reciba dos numeros (a, b) y devuelva su división
// (Ten en cuenta que b no puede ser 0).
//- crea una función anónima llamada operar que reciba 2 parámetros. Dentro de esta función
//tendrás que llamar a la función de dividir. El resultado de esta división lo usaremos para
//comprobar si el valor es menor a 10 (Retorna true o false).


const multiplicar = (...numeros) => {
    return numeros.reduce((contador,numero) => {
        return contador * numero
    },1);
};

console.log(multiplicar(2,2));

const dividir = (a,b) => {
    if (b === 0) {
        return 0;
    } else {
        return a / b
    }
};
console.log(dividir(6,0 ));

//const operar = (a,b) => {
//    return dividir(a,b) < 10
//};
// Callback es una función que se pasa como argumento a otra función para ser
// ejecutada más tarde, usualmente después de que se complete una tarea
const operar = (a,b,callback) => {
    const resultado = callback(a,b);
    return resultado < 10;
}

console.log(operar(2,2,dividir));
//console.log(operar(100,2));
console.log("Ejercicio 2");
//Cread un objeto llamado coche. Este objeto debe de tener parámetros
// como id, marca, combustible (Si es diesel o gasolina),
// luego creamos un metodo que sea esDeportivo.
// Aquí tendremos una función que compruebe que si el coche es gasolina,
// diremos que es "deportivo" en caso contrario "No es deportivo".
// Quiero que comprobéis la diferencia entre arrow function y una función normal.

//En objetos el arrow function no reconoce los valores.
const coche = {
    id: 1,
    marca: "volvo",
    combustible: "gasolina",
    esDeportivo: function () {
         if(this.combustible === "gasolina"){
            console.log("Es deportivo");
        }else {
            console.log("No es deportivo");
        }
        this.combustible = "diesel";
    },
    esDeportivo1: () => {
        if(this.combustible === "gasolina"){
            console.log("Es deportivo");
        }else {
            console.log("No es deportivo");
        }
        this.combustible = "diesel";
    }
};
coche.esDeportivo1();
console.log(coche)

//Palindromo
let palabra = (palabra) => {
    for (let i = 0; i < palabra.length / 2; i++) {
        if (palabra[i] !== palabra[palabra.length-i-1]) {
            return false;
        }
    }
    return true;
}
console.log(palabra("ana"));