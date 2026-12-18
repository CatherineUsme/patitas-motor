const Nodo = require ("../src/estructuras/Nodo")

const nodo1 = new Nodo({fecha:"2026-02-02", motivo:"vacunación", veterinario:"Dra. Ríos", costo: 85000})
const nodo2 = new Nodo({fecha:"2026-03-15", motivo:"control de peso", veterinario:"Dr. Gómez", costo: 40000})
const nodo3 = new Nodo({fecha:"2026-05-20", motivo:"limpieza dental", veterinario:"Dra. Ríos", costo: 150000})

const cabeza=nodo1;
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

let actual = cabeza;
while( actual !== null ){
    console.log(actual.dato);
    actual = actual.siguiente
}

actual = cabeza;
let totalCosto=0;
while( actual !== null ){
    totalCosto += actual.dato.costo
    actual = actual.siguiente
}
console.log("Costo total del historial", totalCosto)