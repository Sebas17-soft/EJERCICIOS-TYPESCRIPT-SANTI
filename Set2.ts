const paisesVisitados: string[] = [
  "Taiwan", "corea del sur", "tailandia", "japon", "francia",
  "italia", "colombia", "Usa", "China", "vietnam",
  "japon", "francia", "italia", "colombia",
  "corea del sur", "tailandia", "China", "vietnam",
  "Usa", "Taiwan", "japon", "francia"
];

const paisesUnicos = new Set<string>(paisesVisitados);

const listaOrdenada = Array.from(paisesUnicos).sort();

console.log("Países únicos visitados:", paisesUnicos.size);
console.log("Lista ordenada alfabéticamente:");
console.log(listaOrdenada);