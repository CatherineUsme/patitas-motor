const ListaEnlazada = require ("../src/ListaEnlazada");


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