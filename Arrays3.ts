export {};

// Tipo de empleado
type Empleado = {
  id: number;
  nombre: string;
  cargo: string;
};

const empleados: Empleado[] = [
  { id: 1, nombre: "Ana", cargo: "Desarrolladora" },
  { id: 2, nombre: "Luis", cargo: "Analista" },
  { id: 3, nombre: "María", cargo: "Diseñadora" },
  { id: 4, nombre: "Carlos", cargo: "Gerente" },
  { id: 5, nombre: "Sofía", cargo: "QA" },
  { id: 6, nombre: "Pedro", cargo: "Soporte" }
];

const empleadoId5 = empleados.find(e => e.id === 5);
const posicionId5 = empleados.findIndex(e => e.id === 5);
const existeGerente = empleados.some(e => e.cargo === "Gerente");

console.log("Empleado con id 5:", empleadoId5);
console.log("Posición del empleado id 5:", posicionId5);
console.log("¿Existe algún Gerente?:", existeGerente);