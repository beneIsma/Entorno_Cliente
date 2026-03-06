const numeros = [1, 2, 3, 4, 5, 6];
let total = 0
for (let i = 0; i < numeros.length; i++) {
    total += numeros[i]
}
console.log(total);

const texto = "Hola Mundo";

function contarVocales(texto) {
    const vocales = ['a','e','i','o','u'];
    let cont = 0;
    for (let i = 0; i < texto.length; i++) {
        if (vocales.includes(texto[i])){
            cont++;
        }
    }
    return cont;
}

console.log(`El texto '${texto}' tiene ${contarVocales(texto)} vocales`)

const arr = [1, 2, 3, 4, 5];


function revertirArray(array) {
    const arrayRever = []

    for (let i = array.length-1; i>=0; i--) {
        arrayRever.push(array[i])
    }
    return arrayRever
}

console.log(revertirArray(arr));

const arra = [1, 2, 3, 2, 4, 3, 5];

function noDuplicados(array){
    const arraySinRepes = []
    for (let i = 0; i < array.length; i++) {
        if (!arraySinRepes.includes(array[i])){
            arraySinRepes.push(array[i])
        }
    }
    return arraySinRepes;
}
console.log(noDuplicados(arra));

const productos = [
    { nombre: "A", precio: 100 },
    { nombre: "B", precio: 200 },
    { nombre: "C", precio: 50 },
];

const filtro = productos.filter(p => p.precio > 100)
// Devuelve un array solo con productos cuyo precio sea mayor a 100
console.log(filtro);

// Escribe una función que reciba un número y devuelva true si es primo, false si no
function esPrimo(n) {
    return n % 2 === 0;
}

console.log(esPrimo(4))

const estudiantes = [
    { nombre: "ana", nota: 8 },
    { nombre: "auis", nota: 10 },
    { nombre: "bedro", nota: 8 },
];

function ordenarEstudiantes(array) {
    const ordenadoPorNota = array.sort((a,b) => {
        if (a.nota !== b.nota){
            return a.nota - b.nota
        }
        if (a.nombre < b.nombre) return -1
        if (a.nombre > b.nombre) return 1
        return 0
    });
    return ordenadoPorNota
}

console.log(ordenarEstudiantes(estudiantes));
// Ordena primero por nota descendente y si hay empate, por nombre ascendente

const texto1 = "hola hola mundo mundo hola hola";

// Devuelve un objeto con la cantidad de veces que aparece cada palabra
// { hola: 3, mundo: 2 }

function contarPalabras(texto) {

    const array = texto.split(' ');
    const obj = {}

    for (let p of array) {
        if (obj[p]) {
            obj[p] +=1
    } else {
            obj[p] = 1
        }
    }
    return obj
}

console.log(contarPalabras(texto1));

const arraa = ["1", "b", "c"];
const text = "hola, s, h, j, ñ"
console.log(text.split(", "))
console.log(text.split(", ")[0])
let numero = "1"
console.log(Number.parseInt(numero))
console.log(Number.isNaN(numero))