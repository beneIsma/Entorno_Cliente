class Room {
    constructor (roomNumber,price,isAvailable,guestName= null) {
        this.roomNumber = roomNumber
        this.price = price
        this.isAvailable = isAvailable
        this.guestName = guestName
    }

    book (name) {
        if (this.disponibilidad()) {
            this.guestName = name;
        }else {
            return `Habitacion ${this.roomNumber} no disponible`
        }
        return `Room ${this.roomNumber} booked for ${name}`;
    }
    disponibilidad () {
        if (this.isAvailable === true) {
            this.isAvailable = !this.isAvailable;
            return true
        }else {
            return false
        }
    }
    checkout () {
        if (this.isAvailable === true) {
            return `Room ${this.roomNumber} is already free`;
        }else {
            this.isAvailable = !this.isAvailable;
            return `Guest ${this.guestName} checked out from room ${this.roomNumber}`;
        }
    }
}

let room1 = new Room(1,80,true)
let room2 = new Room(2,180,true)
console.log(room1.book("Isma"));
console.log(room2.checkout());
console.log(room1.checkout());

class Hotel {
    constructor() {
        this.rooms = [
            new Room(3,150,true),
            new Room(4,70,false),
            new Room(5,80,false),
        ]
    }
    availableRooms() {
        return this.rooms.filter((room) => room.isAvailable === true);
    }
    findRoom(number) {
        return this.rooms.find((room) => room.roomNumber === number)
    }
    revenue() {
        let habitacionesOcupadas = this.rooms.filter((room) => room.isAvailable === false)
        let totalGanado = habitacionesOcupadas.reduce((cont,room) => {
           cont += room.price;
           return cont;
        },0)
        return `Total ganado | ${totalGanado}€`;
    }
    syncWithServer() {
        let probabilidadDeExito = Math.floor(Math.random() * 100);
        let miPromesa = new Promise((resolve, reject) => {
            setTimeout(()=>{
                if (probabilidadDeExito >= 70) {
                    resolve("Hotel data synced successfully")
                }else {
                    reject("Sync failed. Try again")
                }
            },2000)
        })
        return miPromesa.then((resultado) => {
            console.log(`EXITO, ${resultado} \n Probabilidad de exito: ${probabilidadDeExito}%`);
        }).catch(error=>{
            console.log(`ERROR, ${error} \n Probabilidad de exito: ${probabilidadDeExito}%`);
        })
    }
}

console.log("------")
let Hotel1 = new Hotel();
console.log(Hotel1.availableRooms());
console.log("------")
console.log(Hotel1.findRoom(4))
console.log("------")
console.log(Hotel1.revenue());
console.log("------")
console.log(Hotel1.syncWithServer());
