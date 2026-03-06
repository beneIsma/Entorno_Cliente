/*Ejercicio 2:
 Marcador de lectura con progreso (2’5 puntos)
Implementa un closure llamado ReadingProgress() que gestione el progreso de
lectura de un libro. Para que este programa funcione es necesario que crees variables internas
que se llamarán totalPaginas, paginaActual, historial.
- Crea un método inicial que establece la cantidad de páginas que tiene un libro.
- El estado (totalPaginas, paginaActual, historial) deben de permanecer privados, es
decir, que no se pueda acceder a estas variables fuera del closure.
- Después de crear el módulo, se ha de establecer totalPaginas (número entero > 0).
- Se parte de paginaActual = 0
    - Debe registrar un historial (historial) que será un array y este almacenará las acciones
realizadas y la página resultante. Es decir, se almacenarán cadenas de texto:
    - Avanza de página 20 a página 40.
- Avanza de página 30 a página 120.
- Retrocede a la página 50.
- Avanza de página 120 a 120 (máximo).
- siguiente(paginas): avanza páginas leídas pero no puede superar el máximo del libro.
    Si llega al máximo o lo supera, la página actual se quedará en el máximo de páginas
del libro.
- atras(paginas): retrocede páginas pero nunca puede bajar de 0. Si 0 o inferior, la
página actual se queda en 0.
- estaCompletado(): muestra si la persona ha terminado de leer el libro true/false.
- .mostrarHistorial(): Muestra el historial almacenado cada vez que se llama alguna
función de las anteriores.
    const rp = ReadingProgress();
rp.setPaginas(120);
rp.siguiente(20); // Avanza de la página 20 a la 120
rp.siguiente(15); // Avanza de la página 35 a la 120
rp.atras(10); // Retrocede a la página 25
rp.estaCompletado(); // false
rp.siguiente(200); // Avanza de la página 120 a la 120 (máximo)
rp.estaCompletado(); // true
rp.mostrarHistorial(); // Muestra la secuencia de acciones*/

function ReadingProgress() {
    let libro = null;
    let inicializarLibro = (totalPag) => {
        libro = totalPag;
        return libro;
    }
    let paginaActual = 0;
    let historial = [];
    let avanzarPag = (numeroPag) => {
        if (paginaActual + numeroPag > libro) {
            paginaActual = libro;
            console.log(`Error has superado el límite de ${libro} páginas`)
        }else {
            historial.push(`Avanza de la pagina ${paginaActual} a pagina ${paginaActual + numeroPag}`);
            let mensaje = `Avanza de la pagina ${paginaActual} a pagina ${paginaActual + numeroPag}`
            paginaActual = paginaActual + numeroPag;
            return mensaje;
        }
    }

    let retrocederPag = (totalPag) => {
        if (paginaActual - totalPag < 0) {
            console.log(`Error has intentado retroceder de la pagina ${paginaActual} a la pagina ${paginaActual-totalPag} y eso no es posible`);
        }else {
            historial.push(`Retrocede de la pagina ${paginaActual} a la pagina ${paginaActual - totalPag}`);
            let mensaje = `Retrocede de la pagina ${paginaActual} a la pagina ${paginaActual - totalPag}`;
            paginaActual = paginaActual - totalPag;
            return mensaje;
        }
    }
    let estaCompletado = () => {
        if (paginaActual === libro) {
            return {mensaje: "Has terminado el libro", estado: true};
        }else {
            return {mensaje: "No has terminado el libro", estado: false};
        }
    }

    let mostrarHistorial = () => {
        return historial;
    }
    return {
        inicializarLibro,
        avanzarPag,
        retrocederPag,
        estaCompletado,
        mostrarHistorial
    }
}

const gestorLibro = new ReadingProgress();
console.log(`Total paginas del libro: ${gestorLibro.inicializarLibro(120)}`)
console.log(gestorLibro.avanzarPag(20));
console.log(gestorLibro.retrocederPag(10));
console.log(gestorLibro.avanzarPag(110));
console.log(gestorLibro.estaCompletado());
console.log(`Historial: \n ${gestorLibro.mostrarHistorial()}`);