export {};

type Producto = {
  nombre: string;
  precio: number;
  descuento: number; // en porcentaje
};

const productos: Producto[] = [
  { nombre: "Laptop", precio: 2000000, descuento: 10 },
  { nombre: "Celular", precio: 1200000, descuento: 25 },
  { nombre: "Audífonos", precio: 150000, descuento: 30 },
  { nombre: "Teclado", precio: 80000, descuento: 15 },
  { nombre: "Monitor", precio: 600000, descuento: 40 }
];

// Filtrar productos con descuento mayor a 20%
const enOferta = productos.filter(p => p.descuento > 20);

// Mostrar productos en oferta con precio final
console.log("Productos en oferta:\n");

enOferta.forEach(p => {
  const precioFinal = p.precio - (p.precio * p.descuento / 100);

  console.log("--------------");
  console.log(`Producto: ${p.nombre}`);
  console.log(`Precio original: $${p.precio}`);
  console.log(`Descuento: ${p.descuento}%`);
  console.log(`Precio final: $${precioFinal}`);
});