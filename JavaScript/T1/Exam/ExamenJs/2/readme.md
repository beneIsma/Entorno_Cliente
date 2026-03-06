Crea una función llamada processPayment(amount) que devuelva una Promesa.
Requisitos:
- La promesa debe tardar entre 1 y 3 segundos (usa setTimeout, con el valor que tu
  quieras y que esté en el rango).
- Si amount >= 50 → resolve("Payment approved: AMOUNT €")
- Si amount < 50 → reject("Payment denied: minimum is 50€")
- Muestra en consola el flujo completo usando .then(), .catch().
  Extra (obligatorio):
  Crea una función runPayments() que llame tres veces a processPayment() con tres cantidades
  distintas para ver casos de éxito y fallo.