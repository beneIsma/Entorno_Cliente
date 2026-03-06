/*La empresa TechCorp Solutions quiere implementar un sistema básico en T1 para gestionar su base de datos interna de empleados.

    Cada empleado tiene información sobre su nombre, salario, estado activo, departamento y años de antigüedad.

    El objetivo del programa es realizar distintas operaciones sobre esta base de datos usando únicamente los métodos de arrays modernos.

    No se permiten bucles tradicionales (for, while, for...of), solo métodos nativos de los arrays.

    let employees = [

    { name: "Ana", salary: 1800, active: true, department: "Ventas", years: 2 },

    { name: "Luis", salary: 2500, active: true, department: "IT", years: 5 },

    { name: "Sara", salary: 2100, active: false, department: "Marketing", years: 3 },

    { name: "Iván", salary: 3200, active: true, department: "IT", years: 7 },

    { name: "Nora", salary: 1500, active: true, department: "Soporte", years: 1 }

];

Mostrar listado general (uso de map):
"Empleado: NOMBRE | Departamento: DEPTO | Salario: SALARIO €"
Detectar empleados con salario alto
Crear un nuevo array highSalary usando filter con los empleados que ganen más de 2000 €. Mostrar el resultado por consola.
    Aplicar incremento salarial
Usar map para crear un nuevo array updatedEmployees donde cada empleado tenga un salario aumentado un 5%.
Mostrar el nuevo array sin modificar el original.
    Buscar un empleado específico
Usar find para localizar a la persona llamada "Sara".
    Si existe, mostrar Empleado encontrado: NOMBRE (${department}); si no, mostrar Empleado no encontrado.
    Comprobar condiciones generales
Usar some para comprobar si algún empleado gana más de 3000 €.
    Usar every para verificar si todos los empleados están activos.
    Calcular el gasto total en nóminas
Usar reduce para obtener la suma de todos los salarios.
    Mostrar el total con un mensaje: Gasto total en nóminas: X €.
    Invertir el orden de la lista
Usar reverse sobre una copia del array para mostrar los empleados desde el más reciente (último) hasta el primero.
    Actualizar un registro concreto
Usar with (nuevo método ECMAScript 2023) para generar una copia del array donde el empleado en la posición 2 sea reemplazado por:
{ name: "Rebeca", salary: 2800, active: true, department: "IT", years: 4 }
Mostrar la nueva lista sin alterar la original.


- Todos los resultados deben mostrarse en consola con console.log() y comillas invertidas

- No se pueden usar bucles tradicionales (for, while, for...of, for...in).

- Debe hacerse todo con los métodos de Array vistos en clase.*/

let employees = [

    { name: "Ana", salary: 1800, active: true, department: "Ventas", years: 2 },

    { name: "Luis", salary: 2500, active: true, department: "IT", years: 5 },

    { name: "Sara", salary: 2100, active: false, department: "Marketing", years: 3 },

    { name: "Iván", salary: 3200, active: true, department: "IT", years: 7 },

    { name: "Nora", salary: 1500, active: true, department: "Soporte", years: 1 }

];


console.log("Ejercicio 1");
let mostrarListado = employees.map((empleado) => {
   return (`Nombre :${empleado.name}, Departamento :${empleado.department}, Salario :${empleado.salary}`);
});
console.log(mostrarListado);


console.log("Ejercicio 2");
let highSalary = employees.filter((empleado) => empleado.salary > 2000);
console.log(highSalary);


console.log("Ejercicio 3");
let updatedEmployees = employees.map((empleado) => {
    let descuento = empleado.salary * 0.05
    empleado.salary += descuento;
    return empleado;
});
console.log(updatedEmployees);


console.log("Ejercicio 4");
let mostrarPersona = employees.find((empleado,index) => {
    let existe = false;
    if (empleado.name === "Sara") {
        existe = true
        console.log(`Empleado encontrado \n ${empleado.name} : ${empleado.department}`);
    }else {
        existe = false
        console.log("Empleado no encontrado");
    }
});
console.log(mostrarPersona);

console.log("Ejercicio 5");
let comprobarSiGanaMasDe3000 = employees.some((empleado ) => {
    if (empleado.salary > 3000) {
        console.log(`Salario : ${empleado.salary} - Nombre : ${empleado.name}`);
        return empleado.name;
    }
});
console.log(comprobarSiGanaMasDe3000);

console.log("Ejercicio 6");
let estarActivos = employees.every((empleado) => {
    if(empleado.active) {
        return true
    }
});
console.log(estarActivos);


console.log("Ejercicio 7");
let gastoEmpresa = employees.reduce((contador,empleado) => {
    return contador + empleado.salary
},0);
console.log(`Gasto total : ${gastoEmpresa} €`);


console.log("Ejercicio 8");
employees.reverse()
console.log(employees)


console.log("Ejercicio 9");
let copiaEmpleados = employees.with(2,{ name: "Rebeca", salary: 2800, active: true, department: "IT", years: 4 });
console.log(copiaEmpleados);