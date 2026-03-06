function checkProductAvailability(productId) {
    let delay = Math.floor(Math.random() * 1200) + 800;
    let miPromesa = new Promise((resolve,reject) => {
        setTimeout(() => {
            if (productId % 2 === 0) {
                resolve("Product AVAILABLE in warehouse")
            }else {
                reject("Product OUT OF STOCK")
            }
        },delay)
    })
    return miPromesa.then(resultado => {
        console.log("¡Exito!" + resultado)
    }).catch(error => {
        console.log("¡Error!" + error)
    })
}

console.log(checkProductAvailability(2))