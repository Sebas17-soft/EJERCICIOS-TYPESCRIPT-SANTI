export {};

type Producto = {
  nombre: string;
  bodega: "A" | "B" | "C";
  unidades: number;
};

const productos: Producto[] = [
  { nombre: "Laptop", bodega: "A", unidades: 10 },
  { nombre: "Mouse", bodega: "B", unidades: 25 },
  { nombre: "Teclado", bodega: "A", unidades: 15 },
  { nombre: "Monitor", bodega: "C", unidades: 8 },
  { nombre: "Audífonos", bodega: "B", unidades: 12 },
  { nombre: "Tablet", bodega: "C", unidades: 5 }
];

const inventario = productos.reduce(
  (acc, producto) => {
    acc[producto.bodega] += producto.unidades;
    return acc;
  },
  { A: 0, B: 0, C: 0 }
);

console.log("Inventario por bodega:", inventario);