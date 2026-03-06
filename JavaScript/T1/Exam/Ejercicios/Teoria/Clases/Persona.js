class Persona {
    constructor(nombre, edad, estado) {
        this.nombre = nombre; //Sin barra baja es publico
        this._edad = edad; //Con una barra es privada
        this.__estado = estado; //Con dos barras en protected
    }
    saludar() {
        console.log("Hola mundo")
    }
    toString() {
        console.log(`{nombre: ${this.nombre}}`);
    }
    get getNombre() {
        return this.nombre;
    }
    get getEdad() {
        return this.edad;
    }

    static tieneCarnet(edad) {
        return edad >= 18;
    }
}

let p1 = new Persona("Isma", 27);
p1.saludar();
p1.toString();
console.log(p1.getNombre);
console.log(p1.getEdad);
console.log(Persona.tieneCarnet(p1.getEdad)); //Los metodos estaticos pertenecen a la clase y no al objeto.