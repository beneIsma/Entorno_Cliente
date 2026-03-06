function Employee(id, name, salary, active = true) {
    this.id = id;
    this.name = name;
    this.salary = salary;
    this.active = active
}

Employee.prototype.raise = function (percent) {
    return this.salary += this.salary * (percent / 100);
}

Employee.prototype.desactive = function () {
    return this.active = !this.active
}

Employee.prototype.info = function (empleados) {

    let activos = empleados.filter((empleado) => empleado.active === true)
    let media = empleados.reduce((cont, empleado) => {
        cont += empleado.salary
        return cont
    },0);
    let empleadoSalarioAlto = empleados.find((empleado) => {
        let max = 0
        if (empleado.salary > max) {
            max = empleado.salary
        }
        return empleado
    })
    let info = []
    info.push(activos,media,empleadoSalarioAlto)
    return info
}

let empleado1 = new Employee(1,"Isma",1200);
let empleado2 = new Employee(2, "Juan", 1000);
let empleado3 = new Employee(3, "Camilo", 1300);
let empleados = [empleado1,empleado2,empleado3]
console.log(empleado1.raise(20))
console.log(empleado1.desactive())
console.log(empleados)
console.log(empleado1.info(empleados))