function persona(nombre) {
    this.nombre = nombre;
    //function saludar() {
    //    console.log("saludamos")
    //}
}
//A la funcion persona se le va a añadir una nueva función llamada saludar.
persona.prototype.saludar = function(){
    console.log("saludamos")
}

let persona1 = new persona("Camilo");
let persona2 = new persona("Camilo");
let persona3 = new persona("Camilo");
persona1.saludar();

function Inventario() {
    this.carrito = [];
}

Inventario.prototype.addProducto = function(nombre){
    this.carrito.push(nombre);
}

let cart = new Inventario();
cart.addProducto("Iphone 14");
console.log(cart);


function Persona (nombre, apellido, edad) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
}

Persona.prototype.esMayorDeEdad = function(){
    return this.edad >= 18;
}
let p1 = new Persona("Isma","Garcia",25);
let p2 = new Persona("Cliente","Cliente",22);
let p3 = new Persona("Admin","Admin",20);

console.log(p1.esMayorDeEdad());