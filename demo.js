const {
    catalogo,
    listarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("./src/dominio/Catalogo");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");

console.log("========================================");
console.log("   PATITAS v1.0 - DEMOSTRACIÓN OFICIAL  ");
console.log("========================================\n");

// 1. Catálogo de servicios con su jerarquía
console.log("1. CATÁLOGO DE SERVICIOS");
console.log("----------------------------------------");
listarCatalogo(catalogo, 0);

// 2. Simulación de la mañana con urgencias
console.log("\n2. SIMULACIÓN DE LA MAÑANA (RECEPCIÓN)");
console.log("----------------------------------------");
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Lola", tipo: "normal" });
recepcion.registrarLlegada({ mascota: "Toby", tipo: "urgencia" });
recepcion.registrarLlegada({ mascota: "Mía", tipo: "normal" });
console.log("Siguiente en atender:", recepcion.llamarSiguiente());
console.log("Siguiente en atender:", recepcion.llamarSiguiente());
console.log("Siguiente en atender:", recepcion.llamarSiguiente());

// 3. Corrección con deshacer y rehacer
console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER");
console.log("----------------------------------------");
const registro = new RegistroClinico();
const editor = new Editor(registro);
editor.agregar("Lola", { fecha: "2026-09-01", motivo: "Vacunación anual", costo: 85000 });
editor.agregar("Lola", { fecha: "2026-09-02", motivo: "Error de tipeo", costo: 0 });
console.log("Antes de deshacer:", registro.obtenerHistorial("Lola").aArreglo().map(a => a.motivo));
editor.deshacer();
console.log("Después de deshacer:", registro.obtenerHistorial("Lola").aArreglo().map(a => a.motivo));
editor.rehacer();
console.log("Después de rehacer:", registro.obtenerHistorial("Lola").aArreglo().map(a => a.motivo));

// 4. Historiales finales
console.log("\n4. HISTORIALES FINALES");
console.log("----------------------------------------");
for (const [mascota, historial] of registro.historiales) {
    console.log(`${mascota}: ${historial.obtenerTamanio()} atenciones`);
    historial.recorrer(a => console.log(`  - ${a.fecha}: ${a.motivo} ($${a.costo.toLocaleString("es-CO")})`));
}

// 5. Búsqueda de servicio, ruta y precio de paquete
console.log("\n5. BÚSQUEDA, RUTA Y PRECIO DE PAQUETE");
console.log("----------------------------------------");
const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
console.log("Servicio encontrado:", servicio);
console.log("Ruta completa:", ruta ? ruta.join(" > ") : "No encontrado");
console.log(`Precio paquete Cirugías (10% desc.): $${precioPaquete(catalogo.subcategorias[1]).toLocaleString("es-CO")}`);