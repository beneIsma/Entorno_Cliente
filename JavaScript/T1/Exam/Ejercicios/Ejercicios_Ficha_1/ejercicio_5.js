let titulos = [
    "Pan integral",
    "Leche descremada",
    "Huevos camperos",
    "Queso manchego",
    "Jugo de naranja",
    "Cereales",
    "Tomate",
    "Lechuga",
    "Leche descremada",
    "Leche"]

let searchTerm = "Leche descremada";
let resultados = []
for (let elemento of titulos) {
    if (elemento === searchTerm) {
        resultados.push(`COINCIDE: ${elemento}`);
    }else {
        resultados.push(`NO COINCIDE: ${elemento}`);
    }
}
for (let resultado of resultados) {
    console.log(resultado);
}

console.log("\n")
let i = 0
while (i < titulos.length) {
    if (i === 0){
        console.log("Bloque 1")
    }
    if (i < 5){
        console.log(titulos[i]);
    }
    if (i === 5){
        console.log("Bloque 2")
    }
    if (i >= 5){
        console.log(titulos[i]);
    }

    i++
}
