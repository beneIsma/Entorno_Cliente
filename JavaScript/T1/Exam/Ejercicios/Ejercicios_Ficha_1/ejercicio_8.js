let eventos = [
    {section: "header"},
    {section: "main"},
    {section: "footer"},
    {section: "main"},
    {section: "header"}
];
let contador = {
    header: 0,
    main: 0,
    footer: 0
};

for (let evento of eventos) {
    if (evento.section === "header") {
        contador.header++;
    }else if (evento.section === "main") {
        contador.main++;
    } else if (evento.section === "footer") {
        contador.footer++;
    }
}
for (let contadorKey in contador) {
    console.log(`${contadorKey} - ${contador[contadorKey]}`);
}
console.log("\n")
let cont = 1
while(cont < eventos.length) {
    console.log(`Evento: ${cont} \n ${eventos[cont].section}`);
    cont++;
}


