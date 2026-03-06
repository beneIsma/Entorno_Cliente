Debes crear dos clases:
Clase Room()
Propiedades:
- roomNumber
- price
- isAvailable
- guestName (por defecto null)
  Métodos:
- book(name)
- Si isAvailable es false → mostrar Room X is not available
- Si está libre → asignar huésped, marcar como no disponible
- Mostrar:
- Room X booked for NAME
- checkout()
- Si ya está libre → Room X is already free
- Si estaba ocupada → liberar y mostrar:
- Guest NAME checked out from room X
  Clase Hotel()
  Propiedades:
- rooms (array con instancias de Room)
  Métodos:
- availableRooms()
- Muestra las habitaciones libres (filter).
- findRoom(number)
- Devuelve la habitación que tenga ese número (find).
- revenue()
- Muestra cuánto dinero se ha ganado con las habitaciones ocupadas (reduce).
- syncWithServer() (Promesa)
- Simula sincronizar datos con un servidor.
- Tarda 2–3 segundos.
- 70% probabilidad de éxito →resolve("Hotel data synced successfully")
- 30% probabilidad →
- reject("Sync failed. Try again")