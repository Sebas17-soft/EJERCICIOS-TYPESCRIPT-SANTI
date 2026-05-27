const usuarioGuardado = "admin";
const contraseñaGuardada = "123456";

function login(usuario: string, contraseña: string): string {
  if (!usuario) {
    throw new Error("El usuario no puede estar vacío");
  }

  if (contraseña.length < 6) {
    throw new Error("La contraseña debe tener al menos 6 caracteres");
  }

  if (usuario !== usuarioGuardado || contraseña !== contraseñaGuardada) {
    throw new Error("Usuario o contraseña incorrectos");
  }

  return "Inicio de sesión exitoso";
}

try {
  console.log(login("admin", "123456"));
} catch (error) {
  console.log("Error:", (error as Error).message);
}

try {
  console.log(login("", "123456"));
} catch (error) {
  console.log("Error:", (error as Error).message);
}

try {
  console.log(login("admin", "123"));
} catch (error) {
  console.log("Error:", (error as Error).message);
}