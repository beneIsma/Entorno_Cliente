let contraseñas = [
    "abc123",
    "PAssworddd1",
    "12345678",
    "HolaMundo9",
    "claveSegura99"];
let resumen = {
    valid: 0,
    invalid: 0};

let i = 1;
for (let contra of contraseñas) {
    let tieneMayusculas = false;
    let tieneDigito = false;
    for (let char of contra) {
        if (char >="A" && char <= "Z") {
            tieneMayusculas = true;
        }if (char >= 0 && char <= 9) {
            tieneDigito = true;
        }
    }
    if (contra.length >= 8 && tieneMayusculas && tieneDigito) {
        console.log(`Password ${i} valida`);
        resumen.valid++;
    }else {
        console.log(`Password ${i} invalida`);
        resumen.invalid++;
    }
    i++;
}

for (let elemento in resumen) {
    console.log(`${elemento} - ${resumen[elemento]}`);
}