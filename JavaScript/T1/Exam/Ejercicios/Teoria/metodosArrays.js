let frutas = ["pera", "manzana", "uva", "mango"]
//let frutas = new Array("pera", "manzana", "uva", "mango")


for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}

for (let fruta in frutas) {
    console.log(fruta);
}

console.log(frutas.indexOf("uva")) //Busca la posición del elemento indicado, si esta devuelve el índice
// y sino devuelve un -1 (false)
frutas.push("melocotón"); // Se añade al final de mi array
console.log(frutas);
frutas.pop() //Eliminamos el último elemento de mi array#
console.log(frutas);
frutas.shift() //Elimina el primer elemento del array
console.log(frutas);
frutas.unshift("kiwi") //Añade al primer elemento del array
console.log(frutas);
frutas.sort() //Ordena un array
console.log(frutas);
console.log(Array.isArray(frutas)) // Comprueba si el array frutas es un array devuelve un booleano

console.log(frutas.includes("uva")) //Verifica si dentro del array se encuentra devuelve un booleano
console.log(frutas.join(" : ")); // Junta todos los elementos de un array y devuelve como una cadena de texto simple o bien
//si le queremos que se imprima con lo que queramos.
let indexMelocoton = frutas.indexOf("melocoton");
console.log(typeof indexMelocoton); //Comprueba el tipo de dato

//Métodos de iteración de ARRAYS

const numeros = [1,2,3,4,5,6,7,8,9,10];
//Índice parámetro opcional. Es la i del for i(){}
numeros.forEach((numero,indice) => {
    console.log(`Elemento ${indice}: ${numero}`);
});
//Se usa .map() en T1 para transformar los elementos de un array
// y crear uno nuevo con los resultados, sin modificar el original.
let multiplicar = numeros.map((numero ,indice)=> {return numero * 2});
console.log(multiplicar);

let multiplicarOtraForma = numeros.map((numero ,indice) => numero * 2);
console.log(multiplicarOtraForma);

//Se usa el método filter() en T1 cuando quieres crear un nuevo array con
// elementos de un array original que cumplen una condición específica.
const pares = numeros.filter((numero) => {
    if (numero % 2 === 0) {
        return numero;
    }
})
console.log(pares);

//Se usa reduce en T1 cuando quieres transformar un array de elementos en un
//único valor, ya sea un número, un string, un objeto o incluso otro array.
const suma = numeros.reduce((contador, numero) =>
    contador + numero,0);
console.log(suma);

const sumaOtraForma = numeros.reduce((contador, numero) => {
    return contador + numero;
},0);
console.log(sumaOtraForma);

//En T1, find() se utiliza para encontrar el primer elemento de un array que cumple una condición específica.
const primerElementoMayorA5 = numeros.find((numero) => {
    if (numero > 5) {
        return numero;
    }
})
console.log(primerElementoMayorA5);

//.some() en T1 para verificar si al menos un elemento de un array cumple con una condición específica,
// devolviendo un valor booleano true o false.
//.every() en T1 para verificar si todos los elementos de un array cumplen una condición específica

const comprobarSiHayValorMayorA10 = numeros.some((numero) => {
    if (numero > 10) {
        return true;
    }
})

console.log(comprobarSiHayValorMayorA10);
const comprobarSiTodosSonNumeros = numeros.every((numero) => {
    return typeof numero === "number";
});
console.log(comprobarSiTodosSonNumeros);

frutas = ["pera", "manzana", "uva", "mango"];
for(let [index, fruta] of frutas.entries()) {
    console.log(index, fruta);
}

for (let indice of frutas.keys()) {
    console.log(indice);
}

for (let fruta of frutas.values()) {
    console.log(fruta);
}

//Se usa Array.from() para crear nuevos arrays a partir de objetos iterables (como Map y Set) o
// de objetos similares a un array (con una propiedad length y elementos indexados).
const str = "hola";
const caracterArray = Array.from(str);
console.log(caracterArray);

//Crea una copia exacta de un array y en la posición indicada en el primer parámetro quiero cambiarlo por el 100
const copiaArray = numeros.with(0,100)
console.log(copiaArray);

// Pone el array al reves
numeros.reverse();
console.log(numeros);

const numeroEnString = numeros.toString();
console.log(numeroEnString);
const numeroEnStringOtraForma = numeros.join(" : ").toString();
console.log(numeroEnStringOtraForma);