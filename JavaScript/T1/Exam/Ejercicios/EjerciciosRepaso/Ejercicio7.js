function StudentManager() {
    let students = [
        { id: 1, name: "Ana",  grades: [7, 8, 9] },
        { id: 2, name: "Luis", grades: [4, 5, 6] },
        { id: 3, name: "Sara", grades: [9, 9, 10] }
    ];
    let addStudent = (name, gradesArray) => {
        students.push({id:students.length+1,name: name,grades: gradesArray});
        return students;
    }
    let findByName = (name) => {
        let existe = false;
        let cont = 0;
        let mensaje = "Estudiante no encontrado";
        while (!existe && cont < students.length) {
            if (name === students[cont].name){
                existe = true;
                return students[cont];
            }
            cont++;
        }
        return mensaje;
    }
    let avg = (name) => {
        let mensaje = "Estudiante no existe";
        let estudiante = null;
        let existe = () => {
            let existe = false;
            let cont = 0;
            while (!existe && cont < students.length) {
                if (name === students[cont].name){
                    existe = true;
                    estudiante = students[cont];
                }
                cont++;
            }
            return existe;
        }
        if (existe()) {
            let total = estudiante.grades.reduce((contador, grado) => contador + grado,0);
            let promedio = (total / estudiante.grades.length).toFixed(2);
            return {Estudiante: name,Media: promedio};
        }else {
            return mensaje;
        }
    }
    let honorRoll = (minAvg) => {
        return students.map(student => {
            return student
        }).filter(student => {
            let media = avg(student.name).Media;
            return media >= minAvg;
        });
    }
    let anyFailing = (max) => {
        return students.some(student => {
            let nota = avg(student.name).Media;
            return nota < max;
        });
    }
    return {
        addStudent,
        findByName,
        avg,
        honorRoll,
        anyFailing
    }
}

const gestor = new StudentManager();
console.log(gestor.addStudent("Isma",[10,10,10]));
console.log(gestor.findByName("Isma"));
console.log(gestor.avg("Ana"));
console.log(gestor.honorRoll(8));
console.log(gestor.anyFailing(5));