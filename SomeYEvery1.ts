const contraseñas: string[] = [
  "user1234",
  "admin2024",
  "seguraPass",
  "12345678",
  "miClaveSegura",
  "adminRoot99"
];

const todasValidas = contraseñas.every(pass => pass.length >= 8);
const algunaAdmin = contraseñas.some(pass => pass.includes("admin"));

console.log("¿Todas tienen al menos 8 caracteres?:", todasValidas);
console.log("¿Alguna contiene 'admin'?:", algunaAdmin);