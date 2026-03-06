class OrderSystem {

    constructor() {
        this.orders = [
            { id: 1, customer: "Ana", total: 50, delivered: false },
            { id: 2, customer: "Luis", total: 120, delivered: true },
            { id: 3, customer: "Marta", total: 75, delivered: false }
        ];
    }

    addOrder(customer,total) {
        let id = this.orders.length +1
        let newOrder = {
            id: id,
            customer,
            total,
            delivered: false
        }
        this.orders.push(newOrder)
    }
    markDelivered(id) {
        for (let i = 0; i < this.orders.length; i++) {
            if (id === this.orders[i].id) {
                this.orders[i].delivered = true
                return;
            }
        }
        console.log("Pedido no encontrado")
    }
    mostrarOrder () {
        this.orders.forEach((order) => {
            console.log(order)
        })
    }
    pendingOrders() {
        return this.orders.filter((order) => order.delivered === false)
    }
    totalRevenue() {
        return this.orders.reduce((cont,order) => {
            cont += order.total
            return cont
        },0)
    }
    anyBigOrder(limit) {
        return this.orders.some((order) => order.total > limit)
    }
    simulateDelivery(id) {
        let miPromesa = new Promise((resolve,reject) => {
            setTimeout(()=> {
                for (let i = 0; i <this.orders.length; i++) {
                    if (this.orders[i].id === id) {
                        resolve("Order delivered")
                        return;
                    } else {
                        reject("Order not found")
                        return;
                    }
                }
            },2000)
        })
        return miPromesa.then(resultado => {
            console.log(`Existe | ${resultado}`)
        }).catch(error => {
            console.log(`No existe ${error}`)
        })
    }
}

let order = new OrderSystem()
order.addOrder("Isma",50)
order.addOrder("Juan",60)
order.addOrder("Camilo",10)
order.mostrarOrder()
order.markDelivered(1)
console.log("")
order.mostrarOrder()
console.log(order.pendingOrders())
console.log(`Ingreso Total | ${order.totalRevenue()}€`)
console.log(order.anyBigOrder(500))
console.log(order.simulateDelivery(10))