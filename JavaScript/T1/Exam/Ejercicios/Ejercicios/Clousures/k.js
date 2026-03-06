/*### Segundo ejercicio Vamos a crear un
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
const empleados = {

    1: {
        nombre: "Ismael",
        rol: "Admin"
    },
    2: {
        nombre: "Abigail",
        rol: "Admin"
    },
    3: {
        nombre: "Luna",
        rol: "Cliente",
    }
}

function gestionarEmpleados() {

    const mostrarEmpleados = (empleados) => {
        return empleados;
    }
    const busquedaEmpleado = (id) => {
        let existe = false;
        let cont = 1;
        let mensaje = "Empleado no existe";
        while (!existe && cont <=Object.keys(empleados).length) {
            if (id === cont) {
                existe = true;
                mensaje = `"Nombre: ${empleados[id].nombre} \n Rol: ${empleados[id].rol} \n`
            }
            cont++;
        }
        return mensaje;
    }
    const modificiarRol = (id, nuevoRol) => {
        let existe = false;
        let cont = 1;
        let mensaje = "Empleado no encontrado";
        while (!existe && cont <=Object.keys(empleados).length) {
            if (id === cont) {
                existe = true;
                empleados[id].rol = nuevoRol;
                mensaje = "A " + empleados[id].nombre + " se le ha asignado un nuevo rol."
                return empleados;
            }
            cont++;
        }
        return mensaje;
    }
    const borrarEmpleado = (id) => {
        let existe = false;
        let cont = 1;
        let mensaje = "Empleado no encontrado";
        while (!existe && cont <=Object.keys(empleados).length) {
            if (id === cont) {
                existe = true;
                delete empleados[id];
                return empleados;
            }
            cont++;
        }
        return mensaje;
    }
    return {
        mostrarEmpleados,
        busquedaEmpleado,
        modificiarRol,
        borrarEmpleado,
    }
}

const gestor = gestionarEmpleados();


console.log(gestor.mostrarEmpleados(empleados));
console.log(`2 \n ${gestor.busquedaEmpleado(4)}`)
console.log("3 \n")
console.log(gestor.modificiarRol(1,"Cliente"));
console.log(gestor.borrarEmpleado(3))
console.log(empleados);