let articulos = [
    "Articulo 1",
    "Articulo 2",
    "Articulo 3",
    "Articulo 4",
    "Articulo 5",
    "Articulo 6",
    "Articulo 7"]
let pagina = 1
let articulosPorPagina = 5;
while(pagina <=2){
    for (let i = 0; i < articulos.length; i++) {
        if (i % articulosPorPagina === 0) {
            console.log(`Avanzando a la pagina ${pagina}`);
            console.log(`Pagina "${pagina}`)
            pagina++
        }
        console.log(`${articulos[i]} esta en la pagina ${pagina - 1}`);
    }
}