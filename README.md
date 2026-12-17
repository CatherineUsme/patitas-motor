# Patitas Motor v0.2 — Registro Clínico y Recepción Veterinaria

## ¿Qué es el proyecto?

**Patitas Motor v0.2** es una aplicación de consola desarrollada en **JavaScript (Node.js)** que gestiona el flujo completo de una clínica veterinaria: desde la llegada de pacientes a la sala de espera con prioridad de urgencias, hasta el registro cronológico de historiales clínicos con soporte para **deshacer y rehacer** acciones.

Todas las estructuras de datos dinámicas están implementadas desde cero (basadas en `Nodo` y punteros), sin depender de arreglos nativos para el almacenamiento secuencial ni para las colas y pilas.

---

## Nuevas funcionalidades en v0.2

* **Sala de espera con prioridad (`Cola` + `Recepcion`):** Atiende mascotas respetando el orden de llegada (`FIFO`) dentro de dos filas independientes (`urgencias` y `generales`), dando siempre prioridad a las urgencias.
* **Sistema Deshacer / Rehacer (`Pila` + `Editor`):** Permite agregar y eliminar atenciones de forma reversible mediante dos pilas (`LIFO`), invalidando el historial futuro (`pilaRehacer`) cuando se ejecuta una nueva acción.
* **Simulación integrada de la mañana (`src/simulacion.js`):** Procesa llegadas por hora, calcula tiempos de espera promedio por tipo de consulta, simula y corrige un error de registro usando `editor.deshacer()`, valida el caso borde de sala vacía y muestra el historial clínico final de cada mascota.

---

## Estructuras de datos y arquitectura

El proyecto está organizado en capas mediante **composición de clases**:

* **`Nodo` (`src/Nodo.js`):** Unidad mínima de almacenamiento que encapsula el `dato` y el puntero `siguiente`.
* **`ListaEnlazada` (`src/ListaEnlazada.js`):** Lista simplemente enlazada (`cabeza`, `cola`, `tamanio`) para almacenar historiales clínicos en orden cronológico. Soporta inserciones en $O(1)$ (`agregarAlInicio`, `agregarAlFinal`), recorrido (`recorrer`, `aArreglo`), búsqueda (`buscar`), inserción intermedia (`insertarDespuesDe`) y eliminación segura (`eliminar`).
* **`Cola` (`src/Cola.js`):** Estructura `FIFO` basada en nodos con operaciones `encolar`, `desencolar`, `verFrente`, `estaVacia` y `tamanio` en $O(1)$.
* **`Pila` (`src/Pila.js`):** Estructura `LIFO` basada en nodos con operaciones `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` en $O(1)$.
* **`RegistroClinico` (`src/RegistroClinico.js`):** Utiliza un `Map` para asociar el nombre de cada mascota con su propia instancia de `ListaEnlazada`.
* **`Recepcion` (`src/Recepcion.js`):** Coordina dos colas `FIFO` (`urgencias` y `generales`) para gestionar el turno de atención.
* **`Editor` (`src/Editor.js`):** Envuelve un `RegistroClinico` (o crea uno nuevo por defecto) y administra `pilaDeshacer` y `pilaRehacer` para ejecutar operaciones reversibles.

---

## Estructura del proyecto

```text
patitas-motor/
├── pruebas/
│   ├── cola.js              # Pruebas unitarias de Cola y Recepcion
│   ├── editor.js            # Secuencia de 8 pasos para validar Pila y Editor
│   ├── lista.js             # Pruebas unitarias y casos borde de ListaEnlazada
│   └── nodos.js             # Pruebas básicas de enlace y recorrido de nodos
├── src/
│   ├── Cola.js              # Implementación de la cola FIFO en O(1)
│   ├── Editor.js            # Operaciones reversibles (deshacer / rehacer)
│   ├── ListaEnlazada.js     # Implementación de la lista simplemente enlazada
│   ├── Nodo.js              # Clase base del nodo (dato + puntero siguiente)
│   ├── Pila.js              # Implementación de la pila LIFO en O(1)
│   ├── Recepcion.js         # Gestión de sala de espera (urgencias y generales)
│   ├── RegistroClinico.js   # Gestión multi-mascota mediante composición y Map
│   ├── reporte.js           # Generación del reporte clínico v0.1
│   └── simulacion.js        # Simulación integrada de la mañana v0.2
├── bitacora.md              # Diagramas, trazas, complejidades Big O y tablas comparativas
└── README.md                # Documentación general del proyecto
```

## Cómo ejecutar el proyecto

### 1. Requisitos previos
* Tener instalado **Node.js**.
* Para verificar si ya lo tienes instalado, abre una terminal y ejecuta:
  ```bash
  node -v
  ```
   (Si devuelve un numero de version como v22.22.1, esta listo para usar; de lo contrario, descargalo desde https://nodejs.org/ y reinicia VS Code).

### 2. Ejecución desde la terminal

1. Abre la carpeta raiz del proyecto (patitas-motor/) en Visual Studio Code.

2. Abre la terminal integrada con Ctrl + ñ (teclado en español), Ctrl + ` (teclado en ingles) o desde el menu superior: Terminal > Nueva terminal.

3. Asegurate de estar ubicado en la raiz del proyecto (donde estan las carpetas src/, pruebas/ y el README.md) y ejecuta el script que necesites: 
- Simulacion completa de la mañana v0.2 (colas con prioridad de urgencias, registro en historial con Editor, simulacion de error y correccion con deshacer, validacion de sala vacia y reporte final):
  node src/simulacion.js

- Reporte clinico consolidado v0.1:
  node src/reporte.js

- Pruebas de Pila y Editor (secuencia de 8 pasos deshacer / rehacer):
  node pruebas/editor.js

- Pruebas unitarias de Cola y Recepcion:
  node pruebas/cola.js

- Pruebas unitarias y casos borde de ListaEnlazada:
  node pruebas/lista.js

- Pruebas basicas de enlace y recorrido de Nodo:
  node pruebas/nodos.js

### 3. Ejecución con boton play en  VS Code (alternativa)

Si tienes instalada la extension Code Runner en Visual Studio Code:

1. Abre el archivo que deseas ejecutar (por ejemplo, src/simulacion.js).

2. Guarda los ultimos cambios con Ctrl + S.

3. Verifica que NO tengas ningun fragmento de texto seleccionado en el editor (de lo contrario, Code Runner ejecutara solo esa linea aislada en un archivo temporal).

4. Haz clic en el icono de Play (▶) en la esquina superior derecha de VS Code.