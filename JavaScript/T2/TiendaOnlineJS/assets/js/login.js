function toggleBtn (btn) {

    const registroForm = document.querySelector("[data-id='registro'] form");
    const steps = registroForm.querySelectorAll(".steps");
    const steps1 = steps[0];
    const steps2 = steps[1];

    let cont = 0,errores = 0


    if (btn.getAttribute("data-type") === "next") {
        /* Validaciones Se puede hacer con for también*/
        const inputs = steps1.querySelectorAll("input");
        while (cont < inputs.length) {
            if(inputs[cont].value === "") {
                errores += 1
                inputs[cont].classList.add("is-invalid")
            }else {
                if (inputs[cont].classList.contains("is-invalid")) {
                    inputs[cont].classList.remove("is-invalid")
                }
                inputs[cont].classList.add("is-valid")
            }
            cont++
        }
        if (errores === 0) {
            steps1.classList.remove("active")
            steps2.classList.add("active")
        }

    }else if (btn.getAttribute("data-type") === "back") {
        steps1.classList.add("active")
        steps2.classList.remove("active")
    }else if (btn.getAttribute("data-type") === "registro") {

        const registro = document.querySelector("[data-id='registro']");
        const login = document.querySelector("[data-id='login']");

        const registroForm = registro.querySelector("form");
        const steps = registroForm.querySelectorAll(".steps");
        const steps2 = steps[1];

        let errores = 0;
        const inputs = steps2.querySelectorAll("input");

        inputs.forEach(input => {
            if (input.value.trim() === "") {
                errores++;
                input.classList.add("is-invalid");
            } else {
                input.classList.remove("is-invalid");
                input.classList.add("is-valid");
            }
        });
        if (errores > 0) {
            registro.classList.add("active");
            login.classList.remove("active");
            return;
        }

        registro.classList.remove("active");
        login.classList.add("active");
    }

}

// Acordaos que este elemento es un array[elementos HTML con la clase btn-steps]
const btnSteps = document.querySelectorAll(".btn-steps");

btnSteps.forEach(btn => {
    btn.addEventListener("click", () => {
        toggleBtn(btn);
    })
})



function validateNumeroTelefonoString(numeroEnString) {
    // +3412345678910
    //Reemplaza todos los caracteres que NO sean dígitos por una cadena vacía.
    //
    // \D → coincide con cualquier carácter que no sea un número (0–9)
    //
    // g → indica que lo haga globalmente (en toda la cadena)
    const valueInt = String(numeroEnString).replace(/\D/g, "")

    // Validamos que el valor numérico tiene 11 caracteres numéricos SI o SI
    console.log(/^\d{11}$/.test(valueInt))
    console.log(/^[0-9]{11}$/.test(valueInt))

    console.log(/^(?:34[0-9]{11}|[0-9]{11})$/.test(valueInt))
}

function validatePassword(password) {
    return /^[a-zA-Z0-9]{6,}$/.test(password.value)
    // console.log(/^[a-zA-Z]+$/.test(input.value))
    // console.log(/^[a-zA-Z]*$/.test(input.value))
    //
    // console.log(/^[a-z]+$/i.test(input.value)) // hola, Hola, HOLa, holA
    // console.log(/^[a-z]*$/i.test(input.value))
    //
    // console.log(/^[a-zA-Z]{6,}$/.test(input.value))
    // console.log(/^[a-zA-Z]{1,6}$/.test(input.value))
}

function validateEmail(email) {
    // "camilo@gmail.com"
    return /^[a-zA-Z]+@[a-zA-Z]+\.[a-zA-Z]{3,4}$/.test(email)
}


const forms = document.querySelectorAll("form");
forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        console.log("entramos")

        const inputs = form.querySelectorAll("input");

        inputs.forEach((input) => {
            if (input.type === "email") {
                if (!input.value.includes("@")) {
                    console.log("Al correo le falta el @")
                }
            }
            if (input.type === "password") {
                if (!input.value.length < 6) {
                    console.log("Contraseña necesita mínimo 6 caracteres")
                }
            }
            if (input.id === "registerPhone") {
                validateNumeroTelefonoString(input.value);
                // if (input.value !== "" && )
            }

        })

    })
})