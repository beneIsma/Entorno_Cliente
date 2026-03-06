function BookingManager() {
    let rooms = [
        { id: 1, name: "Room A", capacity: 6, available: true },
        { id: 2, name: "Room B", capacity: 10, available: false },
        { id: 3, name: "Room C", capacity: 4, available: true },
        { id: 4, name: "Room D", capacity: 12, available: true }
    ];
    let addRoom = (name, capacity, available) => {
        rooms.push({id:rooms.length+1,name:name,capacity:capacity,available:available});
        return rooms;
    }
    let findRoomByName = (name) =>{
        let existe = rooms.find((room) => {
            return room.name === name;
        });
        return existe;
    };
    let filterAvailable = (minCapacity) => {
        let salas = rooms.filter((room,index) => {
            return room ? room.capacity >= minCapacity : false;
        });
        return salas;
    };
    let toggleAvailability = (id) => {
        let cambiarEstadoSala = rooms.map((room) => {
            if (room.id === id) {
                room.available = !room.available;
            }
            return room;
        });
        return cambiarEstadoSala;
    };
    let summary = () => {
        let totalSalas = rooms.length;
        let salasDisponibles = rooms.filter((room) => {
            let cont = 0;
            if (room.available) {
                cont++;
            }
            return cont;
        });
        let capacidadTotal = rooms.reduce((contador, room) => {
            if (room.available) {
                contador += room.capacity;
            }
            return contador;
        },0);
        return {TotalSalas: totalSalas, salasDisponibles: salasDisponibles, capacidadTotal: capacidadTotal};
    };
    return {
        addRoom,
        findRoomByName,
        filterAvailable,
        toggleAvailability,
        summary,
    }
};

const bookingManager = new BookingManager();
console.log(bookingManager.addRoom("Room E",20,true));
console.log(bookingManager.findRoomByName("Room A"));
console.log(bookingManager.filterAvailable(11));
console.log(bookingManager.toggleAvailability(1));
console.log(bookingManager.summary());