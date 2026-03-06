Crea una función constructora Book con:
- id, title, author, available (boolean), ratings (array)
  Métodos en el prototipo:
- addRating(score):
- Solo acepta valores entre 1 y 10.
- Añade al array ratings.
- Muestra mensaje como:
- Rating 8 added to TITLE
- toggleStatus():
- Cambia available al valor contrario y muestra un mensaje.
- average():
- Devuelve la media (usa reduce).
- i no hay ratings → mostrar No ratings yet
- info():
- Muestra: Book: TITLE | Author: AUTHOR | Available: true/false | Average: X
  Crea un array books = [ new Book(...), ... ] y usa:
- filter → libros disponibles
- find → libro por id
- map → lista de títulos
- reduce → media global de valoraciones