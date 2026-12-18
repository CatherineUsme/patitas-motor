const ListaEnlazada = require ("../src/estructuras/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");

/*
//casos agregarAlFinal(dato)
const listaPrueba = new ListaEnlazada();

//Lista vacia
listaPrueba.agregarAlFinal({fecha:"2026-02-02", motivo:"vacunación", veterinario:"Dra. Ríos", costo: 85000})
console.log(listaPrueba.cabeza.dato);
console.log(listaPrueba.cola.dato);
console.log(listaPrueba.obtenerTamanio());
console.log(listaPrueba.cabeza === listaPrueba.cola)

//lista con un elemento
listaPrueba.agregarAlFinal({fecha:"2026-03-15", motivo:"control de peso", veterinario:"Dr. Gómez", costo: 40000})
console.log(listaPrueba.cabeza.dato);
console.log(listaPrueba.cola.dato);
console.log(listaPrueba.obtenerTamanio());
console.log(listaPrueba.aArreglo());

//lista con varios elementos
listaPrueba.agregarAlFinal({fecha:"2026-05-20", motivo:"limpieza dental", veterinario:"Dra. Ríos", costo: 150000})
console.log(listaPrueba.cabeza.dato);
console.log(listaPrueba.cola.dato);
console.log(listaPrueba.obtenerTamanio());
console.log(listaPrueba.aArreglo());


//casos agregarAlInicio(dato)
const listaPrueba2 = new ListaEnlazada();
//Lista vacia
listaPrueba2.agregarAlInicio({fecha:"2026-02-02", motivo:"vacunación", veterinario:"Dra. Ríos", costo: 85000})
console.log(listaPrueba2.cabeza.dato);
console.log(listaPrueba2.cola.dato);
console.log(listaPrueba2.obtenerTamanio());
console.log(listaPrueba2.cabeza === listaPrueba2.cola)

//lista con un elemento
listaPrueba2.agregarAlInicio({fecha:"2026-03-15", motivo:"control de peso", veterinario:"Dr. Gómez", costo: 40000})
console.log(listaPrueba2.cabeza.dato);
console.log(listaPrueba2.cola.dato);
console.log(listaPrueba2.obtenerTamanio());
console.log(listaPrueba2.aArreglo());

//lista con varios elementos
listaPrueba2.agregarAlInicio({fecha:"2026-05-20", motivo:"limpieza dental", veterinario:"Dra. Ríos", costo: 150000})
console.log(listaPrueba2.cabeza.dato);
console.log(listaPrueba2.cola.dato);
console.log(listaPrueba2.obtenerTamanio());
console.log(listaPrueba2.aArreglo());
*/

/*
// Pruebas reto 3

//eliminar una lista vacia
const listaPrueba3 = new ListaEnlazada();
console.log("Eliminar Lista vacia", listaPrueba3.eliminar(d => d.motivo === "vacunación"));
console.log("Cabeza ", listaPrueba3.cabeza);
console.log("Cola ",listaPrueba3.cola);
console.log("tamaño", listaPrueba3.obtenerTamanio());
console.log("Arreglo", listaPrueba3.aArreglo());

//eliminar el unico nodo
listaPrueba3.agregarAlFinal({fecha:"2026-02-02", motivo:"vacunación", veterinario:"Dra. Ríos", costo: 85000})
console.log("Eliminar Lista un nodo", listaPrueba3.eliminar(d => d.motivo === "vacunación"));
console.log("Cabeza ", listaPrueba3.cabeza);
console.log("Cola ",listaPrueba3.cola);
console.log("tamaño", listaPrueba3.obtenerTamanio());
console.log("Arreglo", listaPrueba3.aArreglo());


listaPrueba3.agregarAlFinal({fecha:"2026-02-02", motivo:"vacunación", veterinario:"Dra. Ríos", costo: 85000})
listaPrueba3.agregarAlFinal({fecha:"2026-03-15", motivo:"control de peso", veterinario:"Dr. Gómez", costo: 40000})
listaPrueba3.agregarAlFinal({fecha:"2026-05-20", motivo:"limpieza dental", veterinario:"Dra. Ríos", costo: 150000})

// Eliminar la cabeza
console.log("Eliminar la cabeza", listaPrueba3.eliminar(d => d.motivo === "vacunación"));
console.log("Cabeza ", listaPrueba3.cabeza.dato);
console.log("Cola ",listaPrueba3.cola.dato);
console.log("tamaño", listaPrueba3.obtenerTamanio());
console.log("Arreglo", listaPrueba3.aArreglo());

//Insertar despues de la cola
listaPrueba3.insertarDespuesDe(d => d.motivo === "limpieza dental",{fecha:"2026-02-02", motivo:"vacunación", veterinario:"Dra. Ríos", costo: 85000})
console.log("Insertar despues de la cola");
console.log("Cabeza ", listaPrueba3.cabeza.dato);
console.log("Cola ",listaPrueba3.cola.dato);
console.log("tamaño", listaPrueba3.obtenerTamanio());
console.log("Arreglo", listaPrueba3.aArreglo());

//Eliminar la cola
console.log("Eliminar la cola", listaPrueba3.eliminar(d => d.motivo === "vacunación"));
console.log("Cabeza ", listaPrueba3.cabeza.dato);
console.log("Cola ",listaPrueba3.cola.dato);
console.log("¿Nueva cola apunta a null?", listaPrueba3.cola.siguiente === null);
console.log("tamaño", listaPrueba3.obtenerTamanio());
console.log("Arreglo", listaPrueba3.aArreglo());

//Eliminar algo que no existe
console.log("Eliminar algo que no existe:", listaPrueba3.eliminar(d => d.motivo === "radiografía"));
console.log("tamaño", listaPrueba3.obtenerTamanio());
console.log("Arreglo", listaPrueba3.aArreglo());
*/ 

//Pruebas reto 11
const registro = new RegistroClinico();

registro.registrarAtencion("Lola", { fecha: "2026-09-01", motivo: "vacunación", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "2026-09-10", motivo: "consulta general", costo: 60000 });
registro.registrarAtencion("Lola", { fecha: "2026-09-20", motivo: "limpieza dental", costo: 150000 });
registro.registrarAtencion("Toby", { fecha: "2026-09-05", motivo: "desparasitación", costo: 40000 });
registro.registrarAtencion("Toby", { fecha: "2026-09-15", motivo: "vacunación", costo: 85000 });
registro.registrarAtencion("Mía", { fecha: "2026-09-12", motivo: "control", costo: 50000 });

// Función auxiliar para comparar cada mascota
function verificarMascota(nombre, motivoExistente, motivoInexistente) {
    const historial = registro.obtenerHistorial(nombre);
    console.log(`\n=== Verificando historial de ${nombre} ===`);

    // Comparar tamaño
    const tamIter = historial.obtenerTamanio();
    const tamRec = historial.tamanioRecursivo();
    console.log(`Tamaño: iter=${tamIter}, rec=${tamRec} -> ${tamIter === tamRec ? "OK" : "ERROR"}`);

    // Comparar costo total
    const costoIter = historial.costoTotal ? historial.costoTotal() : historial.aArreglo().reduce((s, a) => s + a.costo, 0);
    const costoRec = historial.costoTotalRecursivo();
    console.log(`Costo: iter=${costoIter}, rec=${costoRec} -> ${costoIter === costoRec ? "OK" : "ERROR"}`);

    // Comparar búsqueda existente
    const buscadoIter = historial.buscar ? historial.buscar(a => a.motivo === motivoExistente) : null;
    const buscadoRec = historial.buscarRecursivo(a => a.motivo === motivoExistente);
    const okExistente = JSON.stringify(buscadoIter) === JSON.stringify(buscadoRec);
    console.log(`Buscar "${motivoExistente}": ${okExistente ? "OK" : "REVISAR"} ->`, buscadoRec);

    // Comparar búsqueda inexistente
    const noExisteRec = historial.buscarRecursivo(a => a.motivo === motivoInexistente);
    console.log(`Buscar "${motivoInexistente}": ${noExisteRec === null ? "OK (null)" : "ERROR"}`);
}

verificarMascota("Lola", "consulta general", "cirugía");
verificarMascota("Toby", "vacunación", "peluquería");
verificarMascota("Mía", "control", "radiografía");

// Probar imprimirAlReves() con el historial de Lola
console.log("\n=== Historial de Lola al revés (más reciente a más antigua) ===");
registro.obtenerHistorial("Lola").imprimirAlReves();