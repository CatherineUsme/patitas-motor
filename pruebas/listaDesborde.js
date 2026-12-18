const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

console.log("\n=== Prueba de desbordamiento (100.000 atenciones) ===");

//Crear lista gigante con 100.000 nodos
const listaGigante = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
    listaGigante.agregarAlFinal({ fecha: "2026-09-01", motivo: "control", costo: 1000 });
}

// Probar la versión iterativa / O(1)
console.log("Tamaño (obtenerTamanio):", listaGigante.obtenerTamanio());

// Probar la versión recursiva O(n) en pila de llamadas
try {
    console.log("Tamaño (tamanioRecursivo):", listaGigante.tamanioRecursivo());
} catch (error) {
    console.log("ERROR CAPTURADO ->", `${error.name}: ${error.message}`);
}