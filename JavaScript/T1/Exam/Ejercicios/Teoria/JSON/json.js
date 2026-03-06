let persona = {
    nombre: "isma",
    nota: 10,
}
console.log("JSON A STRING")
persona = JSON.stringify(persona)
console.log(persona);
console.log("STRING A JSON")
persona = JSON.parse(persona)
console.log(persona)

//LocalStorage no se borran los parámetros, se almacena en el navegador hasta que queramos eliminarlo.
//SessionStorage son valores que se borran al cerrar el navegador. Ahi se guarda los tokens, las cookies.