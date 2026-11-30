# Patitas Motor v0.1 — Registro Clínico Veterinario

## ¿Qué es el proyecto?

**Patitas Motor v0.1** es una aplicación de consola desarrollada en **JavaScript (Node.js)** para gestionar y consultar historiales clínicos veterinarios en orden cronológico utilizando estructuras de datos dinámicas implementadas desde cero (sin depender de arreglos nativos para el almacenamiento secuencial de las consultas).

El sistema permite registrar atenciones médicas por paciente (como **Lola**, **Toby** y **Mía**), insertar consultas intermedias o finales, eliminar registros manteniendo la integridad de la cadena y generar reportes consolidados con el historial cronológico, el costo total acumulado y la última vacunación registrada por mascota.

---

## Estructuras de datos y arquitectura

El proyecto está organizado en capas mediante **composición de clases**:

* **`Nodo` (`src/Nodo.js`):** Unidad mínima de almacenamiento que encapsula el objeto de una atención clínica (`dato`) y el puntero hacia la siguiente consulta (`siguiente`).
* **`ListaEnlazada` (`src/ListaEnlazada.js`):** Lista simplemente enlazada con punteros directos a `cabeza` y `cola`, además del contador `tamanio`. Soporta inserciones en $O(1)$ (`agregarAlInicio`, `agregarAlFinal`), recorrido secuencial (`recorrer`, `aArreglo`), búsqueda por predicado (`buscar`), inserción intermedia (`insertarDespuesDe`) y eliminación segura de cabeza, nodos intermedios o cola (`eliminar`).
* **`RegistroClinico` (`src/RegistroClinico.js`):** Estructura principal del dominio que utiliza un `Map` como índice para asociar el nombre de cada mascota con su propia instancia independiente de `ListaEnlazada`.

---

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js              # Clase base del nodo (dato + puntero siguiente)
│   ├── ListaEnlazada.js     # Implementación de la lista simplemente enlazada
│   ├── RegistroClinico.js   # Gestión multi-mascota mediante composición y Map
│   └── reporte.js           # Carga de datos y generación del reporte clínico v0.1
├── pruebas/
│   └── lista.js             # Suite de pruebas unitarias y casos borde
├── bitacora.md              # Diagramas de punteros, casos borde y análisis Big O
└── README.md                # Documentación general del proyecto