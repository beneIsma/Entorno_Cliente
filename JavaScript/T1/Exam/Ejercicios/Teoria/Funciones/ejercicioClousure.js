//#  Ejercicios ## Primer  ejercicio
// Crearemos  un  sistema  de  inicio  de  sesión.  Usaremos  una  función
// de cierre  para  llevar  a  cabo  esta  funcionalidad.
// -Debemos  de  llevar  la  cuenta  de  los  intentos
// de  inicio  de  sesión  que  el  usuario  realiza.
// - Debemos  tener una función que  sea
// login(nombre de usuario, contraseña).
// - Debemos de crear una función a la cual le ha de llegar un callback.
// Esta devolución de llamada será la función de iniciar sesión. Acto seguido, en esta función es
// donde se aumentarán los intentos de inicio de sesión (O se reiniciará el contador) si se identificó correctamente.

let usuarios = {
    usuario: 'isma',
    password: 1
}

function login() {

    let cont = 0;
    const incrementar = (usuario, password) => {
        if (usuario === usuarios.usuario && password === usuarios.password) {
            return cont;
        } else {
            console.log("Usuario o password no funciona")
            return ++cont;
        }
    }
    return {
        incrementar
    }
}


//let login = login("isma",1);
const log = (usuario,password,callback) => {
    return callback(usuario, password);
}

const l = login()
console.log(log("ismae",1, l.incrementar))
/*
### Segundo ejercicio Vamos a crear un
 sistema de gestión interna de una empresa. Dentro del cierre tendremos un diccionario con diferentes
 empleados. Tendrá la siguiente estructura: ```
 const empleados = {

 identificador: {
 nombre: "", rol: ""
 }, identificador: {
 nombre: "", rol: ""
 },
 identificador: {
 nombre: "", rol: ""
 },

} ``` 1. identificador => es un número o cadena de texto elegido por vosotros.
 2. nombre => es el nombre del empleado
 3. rol => es el  rol  del  empleado  en  la  empresa.  (ADMIN  |  EMPLEADO)
Vamos  a  construir  una  estructura  de  busqueda  de  empleado  por  identificador,
 modificación  de  rol  de  un  empleado,  borrado  de  un  empleado,  mostrar  a todos
  los  empleados.
  -  busquedaEmpleado(id)
  -  modificarRol(id,  nuevoRol)
  -  mostrarEmpleados()
  -  borrarEmpleado(id)

9:22*/

/*function em() {
    function mostrarEmpleado() {
        return empleados;
    }

    function buscarEmpleado(id){
        existe = false;
        cont = 1;
        while(!existe && cont <= Object.keys(empleados).length){
            if (id === cont) {
                existe = true;
                return {
                    encontrado:existe,
                    empleado: {
                        nombre:empleados[cont].nombre,
                        rol:empleados[cont].rol}
                };
            }else {
                cont++;
            }
        }return existe;
    }

    console.log(buscarEmpleado(3).empleado);

    function modificarRol(id,nuevoRol) {
        if (buscarEmpleado(id).encontrado) {
            empleados[cont].rol = nuevoRol;
        } else {
            console.log("Empleado no encontrado");
        }return console.log(mostrarEmpleado());
    }
    console.log(modificarRol(1,"empleado"));

    function borrarEmpleado(id) {
        if (buscarEmpleado(id).encontrado) {
            delete empleados[id]
            console.log(mostrarEmpleado());
        }else {
            console.log("Empleado no encontrado");
        }
    }
    borrarEmpleado(2);
}*/

const empleados = {

    1: {
        nombre: "isma", rol: "admin"
    },
    2: {
        nombre: "juan", rol: "empleado"
    },
    3: {
        nombre: "diana", rol: "empleado"
    }
};
//Contenedor
function em() {
    let mostrarEmpleado = (empleados) => {
        return empleados;
    }

    let buscarEmpleado = (id) => {
        let cont = 1;
        let empleado = "";
        let existe = false;
        while (!existe && cont <= Object.keys(empleados).length) {
            if (id === cont) {
                existe = true;
                empleado = empleados[id].nombre;
            } else {
                cont++;
            }
        }
        return [existe,empleado];
    }

    let modificarRol = (id,nuevoRol) =>  {
        if (buscarEmpleado(id)[0]) {
            empleados[id].rol = nuevoRol;
        } else {
            console.log("Empleado no encontrado");
        }return mostrarEmpleado(empleados);
    }

    let borrarEmpleado = (id) => {
        if (buscarEmpleado(id)[0]) {
            delete empleados[id]
        }else {
            console.log("Empleado no encontrado");
        }return mostrarEmpleado(empleados);
    }
    return {
        mostrarEmpleado,
        buscarEmpleado,
        borrarEmpleado,
        modificarRol
    }
}

const llamadaBBDD = em();
console.log('1-----------------------------')
console.log(llamadaBBDD.mostrarEmpleado(empleados));
console.log('2-----------------------------')
console.log(llamadaBBDD.buscarEmpleado(1)[1]);
console.log('3-----------------------------')
console.log(llamadaBBDD.borrarEmpleado(2));
console.log('4-----------------------------')
console.log(llamadaBBDD.modificarRol(1,"empleado"));
