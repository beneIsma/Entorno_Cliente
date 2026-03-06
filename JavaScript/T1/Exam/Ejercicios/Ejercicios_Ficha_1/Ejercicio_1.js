/*Menú visible en consola: Recorre las secciones con for...of y muestra por consola solo las que tengan permiso
true. Luego usa for...in para imprimir cada clave de permisos con su valor. (No usar métodos, solo accesos por

*/
let secciones = ["home", "admin", "profile", "settings"];
let permisos = {
    home: true,
    admin: false,
    profile: true,
    settings: false};

for (let seccion of secciones) {
    if (permisos[seccion]) {
        console.log(seccion);
    }
}
console.log("\n")
for (let seccion in permisos) {
    console.log(`${seccion} - ${permisos[seccion]}`)
}
permisos.isma = true;
console.log(permisos);
delete permisos.isma;
console.log(permisos);
