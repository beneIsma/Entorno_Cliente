/*let edad = 27
let tieneCarnet = true
let mayorDeEdad = edad >= 18
if(edad >= 18 && tieneCarnet == true){
console.log("Puede conducir")}
else {
    console.log("No puede conducir")

}
if(edad < 18 || tieneCarnet == false){
    console.log("No puede conducir")}
else {
    console.log("Puede conducir")
}

const edad2 = 16
let tieneAcompañante = false
if (edad2 >= 16 || tieneAcompañante == true){
    console.log("Puede entrar al cine")
    } else if (edad2 < 16 && tieneAcompañante == true){
        console.log("Puede entrar al cine a pesar de ser menor de edad")
    }
    else if (edad2 >=16 && tieneAcompañante == false){
        console.log("Puede entrar al cine porque tiene más de 16 años")
    }
    else
        console.log("No puede entrar al cine")

const password = "210120", nameUser = "Ismael"
let usuario = prompt("Usuario: ")
let passwordUser = prompt("Contraseña: ")

if (password === passwordUser && nameUser === usuario){
    console.log("Puede acceder a la aplicación")
}else if(password === passwordUser && usuario !== nameUser){
    console.log("Usuario no identificado")
} else if(password !== passwordUser && usuario === nameUser){
    console.log("Contraseña incorreta")
}
else
    console.log("No puede acceder a la aplicación")

 */

/*let tieneCupon = prompt("Tienes cupon? s/n ")
let eresSocio = prompt('Eres socio? s/n')
let producto = parseFloat(prompt("Dime el precio de tu producto: "))
let descuentos = [20,10]
let cupon = 5
let descuento,precioFinal

if (tieneCupon === 's') {
    if (eresSocio === 's' && producto > 50) {
        descuento = ((producto * (descuentos[0] + cupon)) / 100)
        precioFinal = producto - descuento
        console.log('Descuento aplicado con cupon: ' + precioFinal.toFixed(2) + '$')
    }else if (eresSocio === 'n' && producto > 100) {
        descuento = ((producto * (descuentos[1] + cupon)) / 100)
        precioFinal = producto - descuento
        console.log('Descuento aplicado con cupon: ' + precioFinal.toFixed(2) + '$')
    }else {
        console.log('No aplica descuento: ' + producto + '$')
    }
}
else {
    if (eresSocio === 's' && producto > 50) {
        descuento = ((producto * descuentos[0]) / 100)
        precioFinal = producto - descuento
        console.log('Obtienes un 20 % tu producto se queda en: ' + precioFinal.toFixed(2) + '$')
    } else if (eresSocio === 'n' && producto > 100) {
        descuento = ((producto * descuentos[1]) / 100)
        precioFinal = producto - descuento
        console.log('Obtienes un 10 %, tu producto se queda en: ' + precioFinal.toFixed(2) + '$')
    } else {
        console.log('Tu producto se queda en: ' + producto + '$')
    }
}*/



/*let puntos = parseInt(prompt("Puntos: "))
let vida = parseInt(prompt('Vidas: '))
let restringido = prompt('Restringido: s/n')
let paseVip = prompt('Pase Vip: s/n')
if (paseVip === 's') {
    alert("Accede")
} else {
    if (restringido === 's') {
        alert('No accede')
    } else {
        if (puntos > 1000 && vida >= 3) {
            alert('Accede')
        } else {
            alert('No accede')
        }
    }
}*/