# Patitas Motor v1.0 — Registro Clínico y Recepción Veterinaria

## ¿Qué es el proyecto?

Aplicación de consola desarrollada en **JavaScript (Node.js)** que integra el flujo operativo completo de una clínica veterinaria: catálogo jerárquico de servicios, recepción con prioridad de urgencias, historiales clínicos cronológicos y edición reversible (**deshacer / rehacer**).

Todas las estructuras de datos dinámicas están implementadas desde cero (basadas en `Nodo` y punteros), sin depender de arreglos nativos para el almacenamiento secuencial, las colas ni las pilas.

---

## Funcionalidades principales

* **Catálogo de servicios (`catalogo.js`):** Árbol n-ario recursivo que modela categorías, subcategorías y servicios con precio. Permite listar con sangría, buscar servicios, obtener su ruta completa y calcular precios de paquete con descuento.
* **Sala de espera con prioridad (`Cola` + `Recepcion`):** Atiende mascotas respetando el orden de llegada (`FIFO`) mediante dos filas independientes (`urgencias` y `generales`), dando siempre prioridad a las urgencias.
* **Sistema Deshacer / Rehacer (`Pila` + `Editor`):** Permite agregar y eliminar atenciones de forma reversible mediante dos pilas (`LIFO`), invalidando el historial futuro (`pilaRehacer`) cuando se ejecuta una nueva acción.
* **Historiales clínicos (`ListaEnlazada` + `RegistroClinico`):** Asocia cada mascota con su propia lista simplemente enlazada mediante un `Map`, manteniendo el registro cronológico de atenciones.
* **Demostración oficial (`demo.js`):** Integra en un solo comando el catálogo, la simulación de recepción, la corrección con deshacer/rehacer, los historiales finales y la búsqueda de servicio con ruta y precio de paquete.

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
* **`Catalogo` (`src/dominio/Catalogo.js`):** Modela la jerarquía de servicios mediante un árbol n-ario con operaciones recursivas.

---

## Estructura del proyecto

```text
patitas-motor/
├── pruebas/
│   ├── catalogo.js          # Pruebas del catálogo de servicios (árbol y recursión)
│   ├── cola.js              # Pruebas unitarias de Cola y Recepcion
│   ├── editor.js            # Secuencia de 8 pasos para validar Pila y Editor
│   ├── lista.js             # Pruebas unitarias y recursivas de ListaEnlazada
│   ├── listaDesborde.js     # Prueba de desbordamiento de pila (100.000 nodos)
│   ├── nodos.js             # Pruebas básicas de enlace y recorrido de Nodo
│   └── todo.js              # Suite de pruebas finales (OK / FALLA)
├── src/
│   ├── dominio/
│   │   ├── Catalogo.js          # Árbol de servicios y funciones recursivas
│   │   ├── Editor.js            # Operaciones reversibles (deshacer / rehacer)
│   │   ├── Recepcion.js         # Gestión de sala de espera (urgencias y generales)
│   │   └── RegistroClinico.js   # Gestión multi-mascota mediante composición y Map
│   ├── estructuras/
│   │   ├── Cola.js              # Implementación de cola FIFO en O(1)
│   │   ├── ListaEnlazada.js     # Lista simplemente enlazada (iterativa y recursiva)
│   │   ├── Nodo.js              # Clase base del nodo (dato + puntero siguiente)
│   │   └── Pila.js              # Implementación de pila LIFO en O(1)
│   ├── reporte.js           # Generación del reporte clínico v0.1
│   └── simulacion.js        # Simulación integrada de la mañana v0.2
├── bitacora.md              # Diagramas, trazas, complejidades Big O y cierre
├── demo.js                  # Demostración oficial integrada (5 secciones)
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
```bash
# Demostración oficial v1.0 (5 secciones)
node demo.js

# Suite de pruebas finales (casos normales y borde)
node pruebas/todo.js

# Pruebas y simulaciones específicas
node src/dominio/simulacion.js
node src/dominio/reporte.js
node pruebas/editor.js
node pruebas/cola.js
node pruebas/lista.js
node pruebas/nodos.js
 ```

### 3. Ejecución con boton play en  VS Code (alternativa)

Si tienes instalada la extension Code Runner en Visual Studio Code:

1. Abre el archivo que deseas ejecutar (por ejemplo, src/simulacion.js).

2. Guarda los ultimos cambios con Ctrl + S.

3. Verifica que NO tengas ningun fragmento de texto seleccionado en el editor (de lo contrario, Code Runner ejecutara solo esa linea aislada en un archivo temporal).

4. Haz clic en el icono de Play (▶) en la esquina superior derecha de VS Code.


## Tabla de complejidades

| Estructura         | Operación                                                        | Tiempo | Memoria extra | Notas                                                                       |
| :----------------- | :--------------------------------------------------------------- | :----: | :-----------: | :-------------------------------------------------------------------------- |
| **`ListaEnlazada`**| `agregarAlFinal` / `agregarAlInicio`                             | $O(1)$ |    $O(1)$     | Usa punteros `cabeza` y `cola`.                                             |
| **`ListaEnlazada`**| `obtenerTamanio` / `estaVacia`                                   | $O(1)$ |    $O(1)$     | Lee directamente `this.tamanio`.                                            |
| **`ListaEnlazada`**| `buscar` / `eliminar` / `recorrer` / `costoTotal`                | $O(n)$ |    $O(1)$     | Recorrido iterativo oficial con puntero `actual`.                           |
| **`ListaEnlazada`**| `tamanioRecursivo` / `costoTotalRecursivo` / `buscarRecursivo`   | $O(n)$ |    $O(n)$     | Apila llamadas en el *Call Stack* (riesgo de `RangeError` con `100.000` nodos). |
| **`ListaEnlazada`**| `imprimirAlReves`                                                | $O(n)$ |    $O(n)$     | Aprovecha la pila de llamadas (LIFO).                                       |
| **`Cola`**         | `encolar` / `desencolar` / `verFrente` / `estaVacia`             | $O(1)$ |    $O(1)$     | FIFO con punteros de frente y final.                                        |
| **`Pila`**         | `apilar` / `desapilar` / `verTope` / `estaVacia`                 | $O(1)$ |    $O(1)$     | LIFO sobre el tope.                                                         |
| **Árbol (`catalogo`)**| `listarCatalogo` / `buscarServicio` / `rutaDeServicio` / `precioPaquete` | $O(n)$ |    $O(h)$     | $n$ = total de nodos/servicios; $h$ = profundidad del árbol.                |