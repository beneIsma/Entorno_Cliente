Tienes un array de productos con esta estructura:
let products = [
{ id: 1, name: "Mouse", price: 15, stock: 10 },
{ id: 2, name: "Keyboard", price: 25, stock: 0 },
{ id: 3, name: "Monitor", price: 120, stock: 4 }
];
Realiza las siguientes operaciones MOSTRANDO TODO POR CONSOLA:
- Muestra cada producto en formato: Product: NAME | Stock: X | Price: Y€
- Filtrar solo los que tengan stock > 0.
- Obtén el precio medio usando reduce.
- Muestra true/false si existe algún producto sin stock. (Con que encuentres el primero
  vale).
- Muestra una sola línea con los nombres separados por coma (map + join)