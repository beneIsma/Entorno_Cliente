let settings = {
    theme: "dark",
    language: "es",
    cookiesAccepted: true};
let componentes = [
    "Header",
    "Footer",
    "Sidebar",
    "Content"];

for (let elemento in settings) {
    console.log(`Clave: ${elemento} - Valor: ${settings[elemento]}`);
}
console.log("\n")
for (let i = 0; i < componentes.length; i++) {
    console.log(`Componente ${i+1} usando el tema ${componentes[i]}`);
}

let temaActual = settings.theme;
let vuelta = 0
while(vuelta < 3) {
    console.log(`El tema actual es: ${temaActual}`)
        if (temaActual === "dark") {
            temaActual = "light";
        } else {
            temaActual = "dark";
        }
    console.log("\n")
    vuelta++
}