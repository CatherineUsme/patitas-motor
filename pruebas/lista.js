const ListaEnlazada = require ("../src/ListaEnlazada");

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