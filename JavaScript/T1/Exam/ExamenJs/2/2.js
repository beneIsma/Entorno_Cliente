function processPayment(amount) {
    const miPromesa = new Promise((resolve, reject) => {
        setTimeout(() => {
            if (amount >= 50) {
                resolve(`Payment approved: ${amount} €`)
            } else {
                reject("Payment denied: minimum is 50€")
            }
        },2000)
    })

    return miPromesa.then((resultado) => {
        console.log(`EXITO, ${resultado}`);
    }).catch((error) => {
        console.log(`ERROR, ${error}`);
    })
}

function runPayments () {
    let amount = [49,50,51]
    for (let i = 0; i <3; i++) {
        console.log(processPayment(amount[i]));
    }
}

runPayments();