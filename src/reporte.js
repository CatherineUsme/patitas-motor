const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

// Cargar las atenciones de Lola (gata)
registro.registrarAtencion("Lola (gata)", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola (gata)", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola (gata)", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

// Cargar las atenciones de Toby (perro)
registro.registrarAtencion("Toby (perro)", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby (perro)", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby (perro)", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });

// Cargar las atenciones de Mía (gata)
registro.registrarAtencion("Mía (gata)", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía (gata)", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

//Reporte de atenciones
const formatoCOP = (valor) => `$${valor.toLocaleString("es-CO")}`;

console.log("=================================================================");
console.log("             REPORTE CLÍNICO - VETERINARIA PATITAS v0.1          ");
console.log("=================================================================\n");

for (const [mascota, historial] of registro.historiales) {
  let costoTotal = 0;

  console.group(`PACIENTE: ${mascota}`);
  console.log(`Total de atenciones: ${historial.obtenerTamanio()}`);
  console.log("-----------------------------------------------------------------");

  // 1. Recorrer la ListaEnlazada en orden cronológico y acumular costo
  historial.recorrer((atencion) => {
    costoTotal += atencion.costo;
    console.log(
      `  ${atencion.fecha.padEnd(8)} | ${atencion.motivo.padEnd(23)} | ${atencion.veterinario.padEnd(11)} | ${formatoCOP(atencion.costo).padStart(10)}`
    );
  });

  // 2. Buscar última vacunación usando el método buscar (sin índices)
  const ultimaVacuna = historial.buscar((a) =>
    a.motivo.toLowerCase().includes("vacunación")
  );
  const infoVacuna = ultimaVacuna ? ultimaVacuna.fecha : "sin registro";

  console.log("-----------------------------------------------------------------");
  console.log(`  Costo total acumulado: ${formatoCOP(costoTotal)}`);
  console.log(`  Última vacunación:     ${infoVacuna}`);
  console.groupEnd("=================================================================\n");
  console.log("");
}