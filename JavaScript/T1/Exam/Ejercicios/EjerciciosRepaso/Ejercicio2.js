function CartManager() {
    let items = [
        { sku: "A1", name: "Book", price: 15, qty: 1 },
        { sku: "B2", name: "Headset", price: 30, qty: 2 },
        { sku: "C3", name: "USB", price: 8, qty: 3 }
    ];
    let coupons = []; // strings
    let addItem = (sku, name, price, qty) => {
        items.push({sku:sku,name: name,price: price,qty: qty });
        return items;
    };
    let addCoupon = (code) => {
        let mensaje = "El cupon ya existe";
        let existe = coupons.some((nameCode) => {
            return nameCode === code;
        });
        if (!existe) {
            coupons.push(code);
            return coupons;
        }else {
            return mensaje;
        }
    };
    let list = () => {
      let productosListados = items.map((item) => {
         return (item.name + " x " + item.qty + " = " + item.qty * item.price);//.toString(",");
      });
      return productosListados.join(" | ");
    };
    let total = () => {
        let totalCarrito = items.reduce((contador,item) => {
            contador += item.price * item.qty;
            if (coupons.includes("SAVE10")) {
                let descuento = contador * (10/100);
                contador -= descuento;
            }
            if (contador < 50) {
                contador += 5;
            }
            return contador;
        },0);
        let mensaje = "Total del carrito: " + totalCarrito + "$";
        return mensaje;
    };
    let removeLowQty = (minQty) => {
        return items.filter((item) => {
            return item.qty >= minQty;
        })
    };
    return {
        addItem,
        addCoupon,
        list,
        total,
        removeLowQty,
    }
};

const gestorTienda = new CartManager();
console.log(gestorTienda.addItem("D4","Laptop",100,2));
console.log(gestorTienda.addCoupon("HH123"));
console.log(gestorTienda.list());
console.log(gestorTienda.total());
console.log(gestorTienda.removeLowQty(3));