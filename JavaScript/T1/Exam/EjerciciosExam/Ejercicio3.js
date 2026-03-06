/*Ejercicio 3: Sistema de registro de asistencia de empleados (2’5 puntos)
Una empresa necesita un sistema para registrar la asistencia diaria de sus empleados.
    El objetivo es llevar un control simple de quién ha llegado y quién no, sin necesidad de crear
una base de datos, solo usando objetos y métodos de arrays.
    El programa debe partir de un array con la lista de empleados y permitir, desde
consola, distintas operaciones para registrar la asistencia, calcular estadísticas y mostrar
resultados. Los datos a usar son los siguientes (Puedes ver que present en todos es false).
let employees = [
    { id: 1, name: "Ana", present: false },
    { id: 2, name: "Luis", present: false },
    { id: 3, name: "Sandra", present: false },
    { id: 4, name: "Marcos", present: false }
];
El programa debe de hacer lo siguiente:
    - Marcar asistencia: cuando un empleado llega, se cambia su valor present a true
- Listar presentes: listar empleados presentes (Imprimir sólo nombres).
- Listas ausentes: lista de empleados que no han llegado todavía (imprime sólo nombre).
- Contar presentes: cuenta cuántos empleados hay presentes (uso de reduce).
- ¿Todos han llegado?: verifica si todos los empleados han llegado.
- Reiniciar el registro: Devuelve todos los valores present a false (uso de map o foreach).*/
function gestionEmpresa () {
    let employees = [
        { id: 1, name: "Ana", present: false },
        { id: 2, name: "Luis", present: false },
        { id: 3, name: "Sandra", present: false },
        { id: 4, name: "Marcos", present: false }
    ];

    let marcarAsistencia = (name) => {
        let existe = false;
        let cont = 0;
        while (!existe && cont < employees.length) {
            if (name === employees[cont].name) {
                existe = true;
                employees[cont].present = true;
            }
            cont++;
        }
        return employees;
    }

    let listarPresentes = () => {
        return employees.map ((empleado) => {
            if (empleado.present) {
                return empleado.name;
            }
        }).filter(empleado => empleado !== undefined);
    }

    let listaAusentes = () => {
        return employees.map ((empleado) => {
            if (empleado.present === false) {
                return empleado.name;
            }
        }).filter(empleado => empleado !== undefined);
    }

    let totalPresentes = () => {
        return listarPresentes().reduce(() => {
            return listarPresentes().length;
        },0);
    }

    let hanLlegadoTodos = () => {
        return employees.every(empleado => empleado.present);
    }

    let reiniciarRegistro = () => {
        return employees.map(empleado => {
            if (empleado.present) {
                empleado.present = false;
                return empleado;
            }
            return empleado;
        });
    }

    return {
        marcarAsistencia,
        listarPresentes,
        listaAusentes,
        totalPresentes,
        hanLlegadoTodos,
        reiniciarRegistro
    }
}

const gestor = new gestionEmpresa();
console.log(gestor.marcarAsistencia("Luis"));
console.log(`Presentes: ${gestor.listarPresentes()}`);
console.log(`Ausentes: ${gestor.listaAusentes()}`);
console.log(gestor.totalPresentes());
console.log(`¿Todos llegaron? \n ${gestor.hanLlegadoTodos()}`);
console.log(gestor.reiniciarRegistro());
