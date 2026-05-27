type Estudiante = {
  nombre: string;
  promedio: number;
  asistencia: number; // porcentaje (0 - 100)
};

const estudiantes: Estudiante[] = [
  { nombre: "Ana", promedio: 4.5, asistencia: 95 },
  { nombre: "Luis", promedio: 3.8, asistencia: 92 },
  { nombre: "María", promedio: 4.2, asistencia: 88 },
  { nombre: "Carlos", promedio: 4.0, asistencia: 93 },
  { nombre: "Sofía", promedio: 4.8, asistencia: 97 },
  { nombre: "Pedro", promedio: 3.9, asistencia: 91 }
];

const destacados = estudiantes.filter(
  e => e.promedio >= 4.0 && e.asistencia > 90
);

const nombres = destacados.map(e => e.nombre).join(", ");

console.log("Estudiantes destacados:", nombres);
console.log("Cantidad:", destacados.length);