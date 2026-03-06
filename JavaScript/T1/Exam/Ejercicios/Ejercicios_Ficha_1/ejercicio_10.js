let wishlist = [
    {nombre: "Tablet", precio: 200, categoria: "tecnologia"},
    {nombre: "Libro", precio: 15, categoria: "lectura"},
    {nombre: "Auriculares", precio: 50, categoria: "tecnologia"},
    {nombre: "Camiseta", precio: 20, categoria: "lectura"}
];
let userPrefs = {
    maxPrice: 100,
    categoriesAllowed: ["tecnologia", "lectura"]};
let conteoCategorias = {
    tecnologia: 0,
    lectura: 0,
    ropa: 0};

for (let producto of wishlist) {
    let cumplePreferencia = false;
    for (let i = 0; i < userPrefs.categoriesAllowed.length; i++) {
        if (producto.precio <= userPrefs.maxPrice && producto.categoria === userPrefs.categoriesAllowed[i]) {
            cumplePreferencia = true;
            if (producto.categoria === "tecnologia") {
                conteoCategorias.tecnologia++;
            }
            if (producto.categoria === "lectura") {
                conteoCategorias.lectura++;
            }
            break;
        }
    }
    if (cumplePreferencia){
        console.log(`${producto.nombre} cumple los requisitos`)
    }else {
        console.log(`${producto.nombre} no cumple los requisitos`)
    }
}
console.log("\n");
for (let elemento in conteoCategorias) {
    console.log(`Categoria: ${elemento} - ${conteoCategorias[elemento]}`);
}
console.log("\n");
let cont = 1;
let indice = 0;
while(cont <= wishlist.length) {
    let producto = wishlist[indice];
    console.log(`${cont}-Producto: ${producto.nombre} (${producto.categoria}, ${producto.precio})`);
    indice++;
}