const puntajes: number[] = [85, 92, 78, 100, 66, 89, 95, 73];
const ordenados = [...puntajes].sort((a, b) => b - a);
const top3 = ordenados.slice(0, 3);
const sumaTop3 = top3.reduce((acumulado, valor) => acumulado + valor, 0);
const promedioTop3 = sumaTop3 / top3.length;

console.log("Puntajes originales:", puntajes);
console.log("Ordenados:", ordenados);
console.log("Top 3:", top3);
console.log("Suma top 3:", sumaTop3);
console.log("Promedio top 3:", promedioTop3);