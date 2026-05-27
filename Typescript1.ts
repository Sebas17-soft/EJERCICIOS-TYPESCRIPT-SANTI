type Libro = {
  readonly isbn: string;
  titulo: string;
  autor: string;
  paginas: number;
  anio: number;
  generos?: string[];
};

const libro1: Libro = {
  isbn: "978-1234567890",
  titulo: "El misterio del código",
  autor: "Juan Pérez",
  paginas: 320,
  anio: 2020
};

const libro2: Libro = {
  isbn: "978-0987654321",
  titulo: "TypeScript desde cero",
  autor: "María Gómez",
  paginas: 250,
  anio: 2022,
  generos: ["Tecnología"]
};

libro1.anio = 2024;

if (!libro2.generos) {
  libro2.generos = [];
}
libro2.generos.push("Programación");

console.log("Libro 1:");
console.log(libro1);

console.log("\nLibro 2:");
console.log(libro2);