export {};

type Jugador = {
  nombre: string;
  puntaje: number;
};

const jugadores: Jugador[] = [
  { nombre: "Ana", puntaje: 85 },
  { nombre: "Luis", puntaje: 92 },
  { nombre: "María", puntaje: 78 },
  { nombre: "Carlos", puntaje: 100 },
  { nombre: "Sofía", puntaje: 95 },
  { nombre: "Pedro", puntaje: 88 }
];

const ordenados = [...jugadores].sort((a, b) => b.puntaje - a.puntaje);
const top3 = ordenados.slice(0, 3);
console.log("🏆 TOP 3 JUGADORES:\n");

top3.forEach((jugador, index) => {
console.log(`🏆 ${index + 1}. ${jugador.nombre} - ${jugador.puntaje}`);
});
const nombres = jugadores.map(j => j.nombre).join(", ");
console.log("\nNombres de todos los jugadores:");
console.log(nombres);