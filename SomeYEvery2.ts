export {};

type Producto = {
  nombre: string;
  dias_vencimiento: number;
};

const productos: Producto[] = [
  { nombre: "Leche", dias_vencimiento: 5 },
  { nombre: "Arroz", dias_vencimiento: 60 },
  { nombre: "Pan", dias_vencimiento: 3 },
  { nombre: "Atún", dias_vencimiento: 90 },
  { nombre: "Yogurt", dias_vencimiento: 10 }
];

const proximosAVencer = productos.some(p => p.dias_vencimiento < 7);
const todosDuraderos = productos.every(p => p.dias_vencimiento > 30);

console.log("¿Hay productos por vencer (<7 días)?:", proximosAVencer);
console.log("¿Todos tienen más de 30 días de vida?:", todosDuraderos);