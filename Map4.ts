type Empleado = {
  nombre: string;
  cargo: string;
  salario: number;
};

const empleados: Empleado[] = [
  { nombre: "Ana", cargo: "Desarrolladora", salario: 3000000 },
  { nombre: "Luis", cargo: "Analista", salario: 2500000 },
  { nombre: "María", cargo: "Diseñadora", salario: 2800000 },
  { nombre: "Carlos", cargo: "Gerente", salario: 4500000 }
];

const tarjetas = empleados.map(
  e => `🏷 ${e.nombre} - ${e.cargo} - $${e.salario}`
);

tarjetas.forEach(tarjeta => {
  console.log(tarjeta);
});