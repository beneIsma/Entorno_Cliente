Ejercicio 6: Ejercicio de exámen
Vas a desarrollar un sistema más completo usando clases, arrays, condicionales, métodos y
promesas.
Crea una clase OrderSystem que gestione pedidos con esta estructura:
let orders = [
{ id: 1, customer: "Ana", total: 50, delivered: false },
{ id: 2, customer: "Luis", total: 120, delivered: true },
{ id: 3, customer: "Marta", total: 75, delivered: false }
];
Requisitos
1. En el constructor inicializa orders.
2. Método addOrder(customer, total) → añade un nuevo pedido con delivered = false
3. Método markDelivered(id) → marca el pedido como entregado.
4. Método pendingOrders() → muestra los no entregados (filter).
5. Método totalRevenue() → calcula los ingresos totales (reduce).
6. Método anyBigOrder(limit) → devuelve true si hay pedidos superiores al límite
   (some).
7. Método simulateDelivery(id) → devuelve una Promesa que, tras 2 segundos,
   a. si el pedido existe → resolve("Order delivered")
   b. si no existe → reject("Order not found").
   Ejemplo:
   let system = new OrderSystem();
   system.addOrder("Nora", 90);
   system.markDelivered(1);
   system.pendingOrders();
   system.totalRevenue();
   system.anyBigOrder(100);
   system.simulateDelivery(2).then(msg => console.log(msg))
   .catch(err => console.log(err))
   .finally(() => console.log("Delivery simulation finished"));