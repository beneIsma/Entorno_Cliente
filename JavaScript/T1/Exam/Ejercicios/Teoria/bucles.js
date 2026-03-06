// Es lo mmismo si utilizamos el array asi que con corchetes
/*let x = Array()
let frutas = ['manzana','pera','tomate']
for (let i = 0; i < frutas.length; i++) {
    console.log(i+1,frutas[i])
}
// Para cada fruta de mi array frutas, es decir la 'y'
// Control + r para recargar la pagina.
for (let fruta of frutas) {
    console.log(fruta)
}
let persona = {
    'id': 1,
    edad:27
}
//En un objeto json, si el campo es un string(id) hay que llamarlo asi,
// y si es un int se puede llamar, llamando al objeto seguido de un punto y la clave.
console.log(persona['id'])
console.log(persona.edad)

for (let per in persona) {
    console.log(persona[per])
}

let cont = 0
while (cont < 5){
    console.log(cont);
    cont++;
}
let aux = 0
console.log('\n');
do {
    console.log(aux);
    aux++
}while (aux < 5)
*/
let cont = 1

while (cont <= 20){
    if (cont % 2 === 0){
        console.log(`Es par:${cont}`)
    }
    cont++
}
console.log('\n')

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(`Impar: ${i}`)
    }
}
console.log('\n')
let coche = {
    marca: 'Toyota',
    modelo: 'Corolla',
    anio: 2020
}
//Alt + 96, hace comilla invertida ` y con el $ se formatea el texto.
for (let atributo in coche) {
    console.log(`${atributo}, ${coche[atributo]}`)
}

