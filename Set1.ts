const etiquetas = new Set<string>();

etiquetas.add("tecnología");
etiquetas.add("IA");
etiquetas.add("tecnología");
etiquetas.add("desarrollo");
etiquetas.add("IA");

console.log("Tamaño del Set:", etiquetas.size);

console.log("Etiquetas:");
etiquetas.forEach(etiqueta => {
console.log(etiqueta);
});

console.log("¿Tiene 'IA'?:", etiquetas.has("IA"));
etiquetas.delete("desarrollo");

console.log("Set final:");
etiquetas.forEach(etiqueta => {
console.log(etiqueta);
});