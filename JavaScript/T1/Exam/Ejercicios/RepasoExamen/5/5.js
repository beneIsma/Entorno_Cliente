class HotelReservation {

    constructor(roomNumber,pricePerNight,isAvailable = true,guestName = null,nights = 0) {
        this.roomNumber = roomNumber;
        this.pricePerNight = pricePerNight;
        this.isAvailable = isAvailable;
        this.guestName = guestName;
        this.nights = nights;
    }

    book(guestName, nights) {
        if (this.isAvailable === false) {
            console.log(`Room ${this.roomNumber} is not available`)
        } else {
            this.guestName = guestName
            this.nights = nights
            this.isAvailable = !this.isAvailable
            console.log(`Room ${this.roomNumber} reserved for ${guestName} ${nights} nights`)
        }
    }

    checkout() {
        if (this.isAvailable === true) {
            console.log(`Room ${this.roomNumber} is already free`)
        } else {
            console.log(`Guest ${this.guestName} checked out. Total: ${this.nights * this.pricePerNight}€`)
        }
    }
    info() {
        if (this.isAvailable === true) {
            console.log(`Room ${this.roomNumber} | Price: ${this.pricePerNight}€/night | Available: ${this.isAvailable}`)
        } else {
            console.log(`Room ${this.roomNumber} | Occupied by ${this.guestName} ${this.nights} nights`)
        }
    }
}


let room1 = new HotelReservation(1,80)
let room2 = new HotelReservation(2,100)
let room3 = new HotelReservation(3,120)
room1.book("Isma",5)
room2.book("Juan",2)
room3.book("Camilo",3)
room1.checkout()
room2.checkout()
room3.checkout()
room1.info()
let roomsPersonalizada = [room1,room2,room3]
let rooms = [
    new HotelReservation(101, 80),
    new HotelReservation(102, 60),
    new HotelReservation(201, 120)
];

console.log(rooms.filter((room) => room.isAvailable === true))
function roomId (id) {
    let existe = false
    let habitacion = rooms.find((room) => {
        if (id === room.roomNumber) {
            existe = true
            return room
        }
    })
    if (existe) {
        return habitacion
    } else {
        console.log("Habitacion no encontrada")
    }
}
console.log(roomId(102))
function totalGanado() {
    return roomsPersonalizada.reduce((cont,room) => {
        cont += room.pricePerNight * room.nights
        return cont
    },0)
}

console.log(`Total ganado | ${totalGanado()}€`)