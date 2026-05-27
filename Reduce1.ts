export {};

const notas: number[] = [4.2, 3.5, 2.8, 4.8, 3.0, 3.7, 4.1, 2.9, 3.9, 4.5];
const suma = notas.reduce((acumulador, nota) => acumulador + nota, 0);
const promedio = suma / notas.length;

console.log("Suma total:", suma.toFixed(2));
console.log("Promedio:", promedio.toFixed(2));