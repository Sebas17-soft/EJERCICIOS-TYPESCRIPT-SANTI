const frase: string = "hola mundo hola programacion mundo mundo typescript";
const contador = new Map<string, number>();
const palabras = frase.split(" ");

for (const palabra of palabras) {
if (contador.has(palabra)) {
contador.set(palabra, contador.get(palabra)! + 1);
} else {
contador.set(palabra, 1);
}
}

console.log("Conteo de palabras:");
contador.forEach((valor, clave) => {
console.log(`${clave}: ${valor}`);
});