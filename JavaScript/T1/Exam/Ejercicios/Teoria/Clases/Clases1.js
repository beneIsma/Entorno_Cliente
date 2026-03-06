

class Curso {
    constructor(id,titulo,estudiantes ,completado = false) {
        this.id = id;
        this.titulo = titulo;
        this.estudiantes = estudiantes;
        this.completado = completado;
    }
    addEstudiante(Estudiante) {
        this.estudiantes.push(Estudiante);
    }
    marcarCompleto() {
        this.completado = !this.completado;
        return 'Se cambio'
    }
    mostrarInfo() {
        return `${this.titulo} | Estudiantes: ${this.estudiantes.length}`;
    }
    mediaEstudiante() {
        return this.estudiantes.reduce((cont, estudiante) => {
            cont += estudiante.nota
            return cont/this.estudiantes.length
        },0).toFixed(2)
    }
}
class Estudiante {
    constructor(id,nombre, nota) {
        this.id = id;
        this.nombre = nombre;
        this.nota = nota;
    }

    verificarNota () {
        if (this.nota < 0 || this.nota > 10) {
            return "nota no valida";
        }
        return "nota valida";
    };

    estaAprobado() {
        return this.nota>=5;
    }

    info() {
        return `Nombre: ${this.nombre} | Nota: ${this.nota}`;
    }
}


Estudiante1 = new Estudiante(1,"isma",8);
Estudiante2 = new Estudiante(2,"Diana",8);
Estudiante3 = new Estudiante(3,"Kaana",6);

estudianteslista = [Estudiante1, Estudiante2];

curso = new Curso(1,"Daw",estudianteslista, false);
curso.addEstudiante(Estudiante3);

console.log(curso.marcarCompleto());
console.log(curso.mostrarInfo());
console.log(curso.mediaEstudiante());

console.log(Estudiante2.verificarNota())
console.log(Estudiante1.estaAprobado())
console.log(Estudiante2.info())
