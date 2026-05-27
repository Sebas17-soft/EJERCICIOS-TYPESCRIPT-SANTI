let carrito: string[] = [];
carrito.push("Laptop");
carrito.push("Mouse");
carrito.push("Teclado");

carrito.unshift("Monitor");
console.log("Carrito después de agregar:", carrito);

const eliminado = carrito.pop();
console.log("Producto eliminado:", eliminado);

const existeMouse = carrito.includes("Mouse");
console.log("¿Está el Mouse en el carrito?", existeMouse);
console.log("Total de productos en el carrito:", carrito.length);
console.log("Carrito final:", carrito);