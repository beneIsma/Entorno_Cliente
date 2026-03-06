let notificaciones = [
    {mensaje: "Nuevo mensaje", read: false},
    {mensaje: "Actualización disponible", read: true},
    {mensaje: "Amigo conectado", read: false}
];
let contadores = {info: 2, warning: 1, error: 0};

for (let notificacion of notificaciones) {
    if (notificacion.read === false){
        console.log("Mensaje no leido")
    }else{
        console.log("Mensaje leido")
    }
}
let cont = 0
let contNot = 0
while (contNot < notificaciones.length){
    if (notificaciones[contNot].read === false){
        cont++
    }
    contNot++
}
console.log(`Hay: ${cont} mensajes no leidos.`)

for (let contador in contadores) {
    console.log(contador)
}