const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const { catalogo, rutaDeServicio, precioPaquete } = require("../src/dominio/Catalogo");

let aprobadas = 0;
let fallidas = 0;

function verificar(nombrePrueba, condicion) {
    if (condicion) {
        console.log(`OK    - ${nombrePrueba}`);
        aprobadas++;
    } else {
        console.log(`FALLA - ${nombrePrueba}`);
        fallidas++;
    }
}

console.log("=== PRUEBAS FINALES PATITAS v1.0 ===\n");

// 1. ListaEnlazada
const lista = new ListaEnlazada();
lista.agregarAlFinal({ motivo: "Vacuna", costo: 85000 });
lista.agregarAlFinal({ motivo: "Control", costo: 40000 });
verificar("ListaEnlazada (normal): tamaño y orden", lista.obtenerTamanio() === 2 && lista.aArreglo()[0].motivo === "Vacuna");

const listaVacia = new ListaEnlazada();
verificar("ListaEnlazada (borde): eliminar en lista vacía devuelve null", listaVacia.eliminar(d => d.motivo === "X") === null);

// 2. Cola (ajusta encolar/desencolar si en tu Cola.js se llaman distinto)
const cola = new Cola();
cola.encolar("Lola");
cola.encolar("Toby");
verificar("Cola (normal): orden FIFO", cola.desencolar() === "Lola" && cola.desencolar() === "Toby");
verificar("Cola (borde): desencolar en cola vacía devuelve null", cola.desencolar() === null);

// 3. Pila (ajusta apilar/desapilar si en tu Pila.js se llaman distinto)
const pila = new Pila();
pila.apilar("Acción 1");
pila.apilar("Acción 2");
verificar("Pila (normal): orden LIFO", pila.desapilar() === "Acción 2" && pila.desapilar() === "Acción 1");
verificar("Pila (borde): desapilar en pila vacía devuelve null", pila.desapilar() === null);

// 4. Catálogo (Árbol y Recursión)
const rutaGata = rutaDeServicio(catalogo, "Gata");
verificar("Catálogo (normal): rutaDeServicio('Gata')", JSON.stringify(rutaGata) === JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"]));
verificar("Catálogo (normal): precioPaquete(Cirugías) === 702000", precioPaquete(catalogo.subcategorias[1]) === 702000);
verificar("Catálogo (borde): servicio inexistente devuelve null", rutaDeServicio(catalogo, "Peluquería") === null);

console.log(`\nResumen: ${aprobadas} OK, ${fallidas} FALLA`);