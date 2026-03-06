let rutas = [
    "/home",
    "/dashboard",
    "/admin",
    "/profile"];
let rolesGranted = {
    user: true,
    editor: false,
    admin: false
};
let currentRole = "user";

for (let ruta of rutas) {
    if (rolesGranted[currentRole]) {
        console.log(`Tiene acceso a: ${ruta}`)
    }else {
        console.log(`No tiene acceso a ${ruta}`);
    }
}
console.log("\n")
for (let rol in rolesGranted) {
    console.log(`Rol: ${rol} - ${rolesGranted[rol]}`)
}
