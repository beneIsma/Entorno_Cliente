function Book (id,title,author,available = false,ratings = []) {
    this.id=id;
    this.title=title;
    this.author=author;
    this.available=available;
    this.ratings=ratings;
}

Book.prototype.addRating = function (score) {
    if (score < 1 || score > 10) {
        return "Score invalido";
    }else {
        this.ratings.push(score);
        return `Rating ${score} added to ${this.title}`;
    }
}

Book.prototype.toggleStatus = function () {
    this.available = !this.available;
    return `Disponibilidad: ${this.available}`;
}

Book.prototype.average = function () {
    let media = this.ratings.reduce((cont, score) => {
       cont += score;
       return cont / this.ratings.length;
    },0)
    if (this.ratings.length === 0) {
        return "No ratings yet";
    } else {
        return `Media ${media}`;
    }
}
Book.prototype.info = function () {
    return `Book: ${this.title} | Author: ${this.author} | Available: ${this.available} | Average: ${this.average()}`;
}

let libro1 = new Book(1,"The lord of the rings", "Isma");
let libro2 = new Book(2,"Harry Potter", "Camilo");
let libro3 = new Book(3,"Narnia", "Juanjo");
console.log(libro1.addRating(5));
console.log(libro1.addRating(0));
console.log(libro2.addRating(7));
console.log(libro1.toggleStatus());
console.log(libro1.average());
console.log(libro2.average());
console.log(libro1.info());

let books = [libro1, libro2, libro3];

function librosDisponibles () {
    return books.filter((book) => book.available === true)
}
function encontrarLibro (id) {
    let existe = false;
    let cont = 0;
    while (cont < books.length && !existe) {
        if (id === books[cont].id) {
            return books[cont];
            existe = true;
        }
        cont++;
    }
    return "Este libro no existe en nuestra base de datos";
}
function listarTitulos () {
    return books.map((book => book.title));
}
function mediaGlobalConValoraciones () {
    let booksConValoraciones = books.filter((book) => book.ratings.length > 0)
    let mediaGlobal = booksConValoraciones.reduce((cont, book) => {
        cont += Number(book.ratings)
        return cont
    },0);
    return `Media global ${mediaGlobal / booksConValoraciones.length}`;
}
console.log(librosDisponibles());
console.log(encontrarLibro(2))
console.log(listarTitulos());
console.log(mediaGlobalConValoraciones());
