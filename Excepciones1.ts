function retirar(saldo: number, monto: number): number {
  if (monto < 0) {
    throw new Error("El monto no puede ser negativo");
  }

  if (monto > saldo) {
    throw new Error("Fondos insuficientes");
  }

  return saldo - monto;
}

let saldo = 1000;

try {
  saldo = retirar(saldo, 200);
  console.log("Retiro exitoso. Nuevo saldo:", saldo);
} catch (error) {
  console.log("Error:", (error as Error).message);
}

try {
  saldo = retirar(saldo, -50);
  console.log("Retiro exitoso. Nuevo saldo:", saldo);
} catch (error) {
  console.log("Error:", (error as Error).message);
}

try {
  saldo = retirar(saldo, 2000);
  console.log("Retiro exitoso. Nuevo saldo:", saldo);
} catch (error) {
  console.log("Error:", (error as Error).message);
}