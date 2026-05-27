interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descuento?: number;     // opcional
  descripcion?: string;    // opcional
}

const producto1: Producto = {
  id: 1,
  nombre: "Audífonos Gamer",
  precio: 150000,
  descuento: 10,
  descripcion: "Audífonos con sonido envolvente y micrófono"
};

const producto2: Producto = {
  id: 2,
  nombre: "Mouse",
  precio: 50000
};

function calcularPrecioFinal(producto: Producto): number {
  if (producto.descuento) {
    return producto.precio - (producto.precio * producto.descuento / 100);
  }
  return producto.precio;
}

function imprimirProducto(producto: Producto): void {
  const precioFinal = calcularPrecioFinal(producto);

  console.log("----- Producto -----");
  console.log(`ID: ${producto.id}`);
  console.log(`Nombre: ${producto.nombre}`);
  console.log(`Precio base: $${producto.precio}`);
  
  if (producto.descripcion) {
    console.log(`Descripción: ${producto.descripcion}`);
  }

  if (producto.descuento) {
    console.log(`Descuento: ${producto.descuento}%`);
  }

  console.log(`Precio final: $${precioFinal}`);
  console.log("--------------------\n");
}

imprimirProducto(producto1);
imprimirProducto(producto2);
