function Movie (id,title,genre,ratings = []) {
    this.id = id;
    this.title = title;
    this.genre = genre;
    this.ratings = ratings;
}

Movie.prototype.addRating = function (score) {
    if (score < 1 || score > 10) {
        return `Invalid rating for ${this.title}`
    } else {
        this.ratings.push({"movie": this.title,"score": score})
        return `Rating added to ${this.title}`
    }
}
Movie.prototype.average = function () {
    if (this.ratings.length === 0) {
        return `No ratings for ${this.title} yet`
    }else {
        return this.ratings.reduce((cont,movie) => {
           cont += movie.score
            return cont / this.ratings.length
        },0).toFixed(2)
    }
}
Movie.prototype.info = function () {
    return `Movie: ${this.title} | Genre: ${this.genre} | Average: ${this.average()}`
}

let pelicula1 = new Movie(1,"The lord of the rings", "fantasy");
let pelicula2 = new Movie(2,"Narnia", "accion");
let pelicula3 = new Movie(2,"Harry Potter", "magia");
console.log(pelicula1.addRating(9))
console.log(pelicula1.addRating(8))
console.log(pelicula2.addRating(5))
console.log(pelicula2.addRating(8))
console.log(pelicula2.addRating(7))
console.log(pelicula1.ratings)
console.log(pelicula2.ratings)

let peliculas = [pelicula1,pelicula2,pelicula3]
peliculas.forEach((pelicula) => {
    console.log(`Media: ${pelicula.title} | ${pelicula.average()}`)
})
console.log(pelicula1.info())
//movies.forEach((pelicula) => {
//    console.log(`Movie: ${pelicula.title} | Genre: ${pelicula.genre} | Average: ${pelicula.average()}`)
//})
console.log("\n")
function buscarMovieId (id) {
    return peliculas.find((movie) => id === movie.id)
}
function busquedaPorGenero (genero) {
    return peliculas.filter((movie) => genero === movie.genre)
}
function mostrarTitulos () {
    return peliculas.map((movie) => movie.title)
}
function mediaGlobalConValoraciones () {
    let peliculasConValoraciones = peliculas.filter((pelicula) => pelicula.ratings.length > 0)

    let mediaGlobal = peliculasConValoraciones.reduce((cont, movie) => {
      cont += Number(movie.average())
        return cont
    },0)
    return (mediaGlobal / peliculasConValoraciones.length).toFixed(2)
}
console.log(buscarMovieId(1))
console.log(busquedaPorGenero("magia"))
console.log(mostrarTitulos())
console.log(mediaGlobalConValoraciones())





