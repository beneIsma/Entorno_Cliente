//let persona = {
//    nombre: "Isma",
//    apellido: "Garcia",
//    edad: 25,
//    isActive: true,
//    nombreCompleto: function (){
//        console.log(this.nombre + " " + this.apellido);
//    },
//    esMayorDeEdad: function(){
//        return this.edad >=18;
//    }
//}
//
//function imprimirObjeto(){
//    for (let prop in persona) {
//        console.log(`${prop}: ${persona[prop]}`)
//    }
//
//}
//console.log("Imprimiendo nombre \n");
//persona.nombreCompleto();
//imprimirObjeto();
//console.log("\n");
//if(persona.esMayorDeEdad()){
//    console.log("Es mayor");
//}else {
//    console.log("Es menor");
//}
//
//console.log("\n");
////Borrar clave-valor del objeto y de paso en memoria.
//delete persona.isActive;
//imprimirObjeto();
//console.log(persona.isActive);
//console.log("\n");
//Añadir propiedad al objeto.
//persona.isActive = true;
//imprimirObjeto();

saludar("Isma")
function saludar(nombre= "") {
    console.log(`1-Hola ${nombre}`);
}

const saludar2 = function (nombre= "") {
    console.log(`2-Hola ${nombre}`);
}
//Funcion arrow
const saludar3 = (nombre = "") => {
    console.log(`3-Hola ${nombre}`);
}
() => {

}
//Funcion asincrona que se ejecuta al finalizar el tiempo proporcionado
setTimeout(function () {
    saludar2("SetTimeOut")
},2000);

setTimeout(function () {
    return "hola"
}, 2000);

saludar3("SetTimeOut");

//Funcion autoejecutable o estricta
(function (){

})();

(function () {
    console.log("Hola ejecuta esto automaticamente");
})();
//Funcion estricta arrow
(() => {

})();

(() => {
    console.log("Hola ejecuta esto es un arrow function");
})();

const sumarSalario = (...salarios) => {
    return salarios.reduce((contador,salario) => {
        return contador + salario;
    },0)
}
console.log(sumarSalario(1,2,3,4,5,6));