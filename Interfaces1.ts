interface Vehiculo {
readonly placa: string;
marca: string;
modelo: string;
año: number;
kilometraje: number;
disponible: boolean;
}

const vehiculo1: Vehiculo = {
placa: "ABC123",
marca: "Toyota",
modelo: "Corolla",
año: 2020,
kilometraje: 45000,
disponible: true
};

const vehiculo2: Vehiculo = {
placa: "XYZ789",
marca: "Honda",
modelo: "Civic",
año: 2018,
kilometraje: 80000,
disponible: false
};

const vehiculo3: Vehiculo = {
placa: "LMN456",
marca: "Mazda",
modelo: "3",
año: 2022,
kilometraje: 15000,
disponible: true
};

function mostrarVehiculo(v: Vehiculo): void {
console.log(
`Vehículo ${v.marca} ${v.modelo} (${v.año}) - Placa: ${v.placa}\n` +
`Kilometraje: ${v.kilometraje} km\n` +
`Estado: ${v.disponible ? "Disponible ✅" : "No disponible ❌"}\n`
);
}

// Imprimir vehículos
mostrarVehiculo(vehiculo1);
mostrarVehiculo(vehiculo2);
mostrarVehiculo(vehiculo3);