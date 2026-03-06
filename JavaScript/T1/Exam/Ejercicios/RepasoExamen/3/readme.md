Ejercicio 3 (Promesas)
Crea una función llamada checkProductAvailability(productId) que simule consultar un
almacén remoto para saber si un producto está disponible.
Requisitos
La función debe devolver una Promesa.
Debe simular un retardo aleatorio entre 800 y 2000 ms, usando:
let delay = Math.floor(Math.random() * 1200) + 800;
El servidor remoto responderá según este criterio:
1. Si el productId es par → resolve("Product AVAILABLE in warehouse")
2. Si el productId es impar → reject("Product OUT OF STOCK")
3. Muestra los mensajes en consola usando .then() y .catch()