const {
    catalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/Catalogo");

console.log("\n---------PRUEBAS CATALOGO ---------------------");

// 1. buscarServicio
console.log("\n--- buscarServicio ---");
console.log("Primer nivel (Rabia):", buscarServicio(catalogo, "Rabia"));
console.log("Más profundo (Revisión de retina):", buscarServicio(catalogo, "Revisión de retina"));
console.log("Inexistente (Peluquería):", buscarServicio(catalogo, "Peluquería")); // null

// 2. rutaDeServicio
console.log("\n--- rutaDeServicio ---");
console.log("Primer nivel (Rabia):", rutaDeServicio(catalogo, "Rabia"));
// ["Patitas", "Vacunas", "Rabia"]
console.log("Más profundo (Revisión de retina):", rutaDeServicio(catalogo, "Revisión de retina"));
// ["Patitas", "Consultas", "Especializada", "Oftalmología", "Revisión de retina"]
console.log("Inexistente (Peluquería):", rutaDeServicio(catalogo, "Peluquería")); // null

// 3. precioPaquete (probado por categoría)
console.log("\n--- precioPaquete ---");
console.log("Vacunas (primer nivel):", precioPaquete(catalogo.subcategorias[2])); // (45000 + 85000) * 0.9 = 117000
console.log("Cirugías:", precioPaquete(catalogo.subcategorias[1]));               // 780000 * 0.9 = 702000
console.log("Catálogo completo:", precioPaquete(catalogo));

// 4. serviciosEnRango
console.log("\n--- serviciosEnRango ---");
console.log("Entre 80.000 y 150.000:", serviciosEnRango(catalogo, 80000, 150000));
console.log("Rango sin resultados (500.000 a 900.000):", serviciosEnRango(catalogo, 500000, 900000)); // []