type Evento = {
descripcion: string;
prioridad: "alta" | "media" | "baja";
};

const eventos: Evento[] = [
  { descripcion: "Fallo en el servidor", prioridad: "alta" },
  { descripcion: "Actualización de sistema", prioridad: "media" },
  { descripcion: "Limpieza de logs", prioridad: "baja" },
  { descripcion: "Error en login", prioridad: "alta" },
  { descripcion: "Revisión de reportes", prioridad: "media" }
];

eventos.forEach(evento => {
let emoji = "";

switch (evento.prioridad) {
case "alta":
emoji = "🔴";
break;
case "media":
emoji = "🟡";
break;
case "baja":
emoji = "🟢";
break;
}

console.log(`${emoji} ${evento.descripcion}`);
});