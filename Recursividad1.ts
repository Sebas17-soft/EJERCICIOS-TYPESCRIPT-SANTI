function potencia(base: number, exponente: number): number {
  // Caso base
  if (exponente === 0) {
    return 1;
  }

  return base * potencia(base, exponente - 1);
}

// Pruebas con tres valores diferentes
console.log("2^3 =", potencia(2, 3));   // 8
console.log("5^4 =", potencia(5, 4));   // 625
console.log("3^5 =", potencia(3, 5));   // 243