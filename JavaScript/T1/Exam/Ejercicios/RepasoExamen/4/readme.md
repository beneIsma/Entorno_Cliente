Ejercicio 4 (Prototipos)
En este ejercicio crearás un sistema básico para gestionar un catálogo de películas y
registrar valoraciones de usuarios. Crear una función constructora con métodos en el
prototipo.
Constructor Movie
Propiedades:
- id
- title
- genre
- ratings (array vacío)
  function Movie(id, title, genre) {
  this.id = id;
  this.title = title;
  this.genre = genre;
  this.ratings = [];
  }
  Se esperan que se encuentren presentes los siguientes métodos:
1. addRating(score) => Acepta valores de 1 a 10.
   a. Si el valor no es válido muestra por consola: Invalid rating for TITLE
   b. Si es válido muestra: Rating added to TITLE
2. average() => Devuelve la media de las valoraciones. Si no hay valoraciones retorna:
   “No ratings for TITLE yet”.
3. info() => Muestra: Movie: Inception | Genre: Sci-Fi | Avg rating: 9.1
   Crea un array:
   let movies = [
   new Movie(1, "Inception", "Sci-Fi"),
   new Movie(2, "Coco", "Animation"),
   new Movie(3, "Gladiator", "Action")
   ];
   Usa métodos de arrays:
- find → para buscar una película por id.
- filter → para obtener solo las de un género.
- map → para obtener la lista de títulos.
- reduce → para calcular la media global de todas las películas con valoraciones.