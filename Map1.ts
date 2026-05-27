const agenda = new Map<string, string>();

agenda.set("Ana", "3001234567");
agenda.set("Carlos", "3109876543");
agenda.set("Luisa", "3205558899");
agenda.set("Pedro", "3157771122");
agenda.set("Sofía", "3114449988");

console.log("Teléfono de Ana:", agenda.get("Ana"));
console.log("Teléfono de Pedro:", agenda.get("Pedro"));
agenda.delete("Carlos");

console.log("\nContactos restantes:");
agenda.forEach((telefono, nombre) => {
console.log(`${nombre}: ${telefono}`);
});