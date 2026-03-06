Ejercicio 5 (Clases)
Crea una clase llamada HotelReservation que gestione habitaciones, reservas,
disponibilidad y pagos.
Estado interno por objeto:
- roomNumber
- pricePerNight
- isAvailable (true/false)
- guestName (por defecto null)
- nights (número de noches, por defecto 0)
  Métodos obligatorios:
1. book(guestName, nights) =>
   a. Si isAvailable es false, mostrar: Room X is not available.
   b. Si está disponible:
   i. Guardar el nombre, el número de noches
   ii. Cambiar isAvailable → false
   iii. Mostrar: Room X reserved for Ana (3 nights)
2. checkout() =>
   a. Si la habitación ya estaba libre mostrar: Room X is already free.
   b. Si había reserva, mostrar: Guest Ana checked out. Total: 240€
3. info() =>
   a. Muestra: Room 101 | Price: 80€/night | Available: true
   b. o si está ocupada: Room 101 | Occupied by Ana (3 nights)
   Crea un array para probar la clase:
   let rooms = [
   new HotelReservation(101, 80),
   new HotelReservation(102, 60),
   new HotelReservation(201, 120)
   ];
   Usa métodos de arrays:
- filter → habitaciones disponibles
- find → encontrar habitación por número
- reduce → total ganado tras varios checkouts (No pasa nada si no lo conseguis)