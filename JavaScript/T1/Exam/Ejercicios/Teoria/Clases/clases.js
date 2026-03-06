let empleados = []
function gestionEmpleados() {
    this.id = () => {
        if (empleados.length === 0) {
            return 1
        }else {
            return empleados[empleados.length - 1].id + 1
        }
    };
}


gestionEmpleados.prototype.agregarEmpleado = function (name,salary,department,active = true) {
    empleados.push({id:this.id(),name:name,salary:salary,active,department:department});
}
gestionEmpleados.prototype.aumentarSalario = function (id,porcentaje) {
    for (let empleado of empleados) {
        if (id === empleado.id) {
            empleado.salary = empleado.salary + ((porcentaje/100)* empleado.salary);
        }
    }
}
gestionEmpleados.prototype.buscarEmpleado = function (id) {
    for (let i = 0; i < empleados.length; i++) {
        if (id === empleados[i].id) {
            return empleados[i]
        }
    }
}
gestionEmpleados.prototype.mostrarEmpleados = function () {
    for (const empleado of empleados) {
        console.log(`${empleado.name} tiene un salario de ${empleado.salary}$`)
    }
}
gestionEmpleados.prototype.desactivar = function (id) {
    for (let i = 0; i < empleados.length; i++) {
        if (id === empleados[i].id) {
            empleados[i].active = !empleados[i].active
            return `${empleados[i].name} ahora esta desactivado`
        }
    }
}
gestionEmpleados.prototype.topSalary = function (empleados) {
    let cont = 0
    empleados.forEach(empleado => {
        if (empleado.salary > cont) {
            cont = empleado.salary
        }
    })
    return cont
}


let gestion = new gestionEmpleados()
gestion.agregarEmpleado("isma",1200, "Daw")
gestion.agregarEmpleado("Juan",1500, "Daw")
console.log(1)
console.log(empleados)
gestion.aumentarSalario(1,20)
console.log(2)
console.log(empleados)
let empl = JSON.stringify(empleados)
console.log(empl)
console.log(gestion.buscarEmpleado(1))
console.log(3)
console.log(gestion.mostrarEmpleados())
console.log(4)
console.log(gestion.desactivar(1))
console.log(5)
console.log(gestion.topSalary(empleados))


