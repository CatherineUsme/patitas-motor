# Semana 2: Veterinaria Patitas

## Reto 1: La consulta cero: el repositorio y el nodo

### Punto 6: Diagrama de nodos enlazados (Cadena completa de Lola)

```text
  cabeza
    │
    ▼
┌────────────────────────────┐      ┌────────────────────────────┐      ┌────────────────────────────┐
│           nodo1            │      │           nodo2            │      │           nodo3            │
├────────────────────────────┤      ├────────────────────────────┤      ├────────────────────────────┤
│ fecha: "02/02"             │      │ fecha: "15/03"             │      │ fecha: "20/05"             │
│ motivo: "Vacunación"       │      │ motivo: "Control de peso"  │      │ motivo: "Limpieza dental"  │
│ veterinario: "Dra. Ríos"   │      │ veterinario: "Dr. Gómez"   │      │ veterinario: "Dra. Ríos"   │
│ costo: 85000               │      │ costo: 40000               │      │ costo: 150000              │
├────────────────────────────┤      ├────────────────────────────┤      ├────────────────────────────┤
│ siguiente ─────────────────┼─────►│ siguiente ─────────────────┼─────►│ siguiente: null            │
└────────────────────────────┘      └────────────────────────────┘      └────────────────────────────┘
```
#### Experimento Enlace perdido 
```text
cabeza
    │
    ▼
┌────────────────────────────┐            ┌────────────────────────────┐      ┌────────────────────────────┐
│           nodo1            │            │           nodo2            │      │           nodo3            │
├────────────────────────────┤            ├────────────────────────────┤      ├────────────────────────────┤
│ fecha: "02/02"             │            │ fecha: "15/03"             │      │ fecha: "20/05"             │
│ motivo: "Vacunación"       │ (enlace    │ motivo: "Control de peso"  │      │ motivo: "Limpieza dental"  │
│ costo: 85000               │  roto)     │ costo: 40000               │      │ costo: 150000              │
├────────────────────────────┤            ├────────────────────────────┤      ├────────────────────────────┤
│ siguiente: null            │            │ siguiente ─────────────────┼─────►│ siguiente: null            │
└────────────────────────────┘            └────────────────────────────┘      └────────────────────────────┘
                                           ▲
                                           └─ Nodos huérfanos (inaccesibles desde cabeza)
```
**¿Qué ocurre con el recorrido?** El ciclo while (actual !== null) imprime únicamente la primera atención (nodo1, vacunación por $85.000) y se detiene inmediatamente en la primera vuelta.

**¿Por qué ocurre?** Porque al sobrescribir nodo1.siguiente = null, se rompe la única referencia que conectaba el inicio de la lista (cabeza) con nodo2. Aunque nodo2 y nodo3 siguen existiendo y enlazados entre sí en memoria, quedan sin ningún apuntador de entrada desde cabeza, volviéndose inaccesibles para cualquier recorrido secuencial (y eventualmente serán liberados por el recolector de basura de JavaScript).

## Reto 2: El historial clinico como lista enlazada

### Punto 1: Diagramas de cambios de referencias

#### A. Inserción al final (`agregarAlFinal(dato)`)

##### Caso 1: Lista vacía (`tamanio: 0` → `1`)
```text
ANTES:
  cabeza ──► null
  cola   ──► null

DESPUÉS de agregarAlFinal(A):
  cabeza ──┐
           ▼
         [ A | siguiente: null ]
           ▲
  cola ────┘
```

##### Caso 2: Lista con un nodo (`tamanio: 1` → `2`)
```text
ANTES:
  cabeza ──► [ A | siguiente: null ] ◄── cola

DESPUÉS de agregarAlFinal(B):
  cabeza ──► [ A | siguiente ] ──► [ B | siguiente: null ] ◄── cola
```

##### Caso 3: Lista con varios nodo (`tamanio: 1` → `2`)
```text
ANTES:
  cabeza ──► [ A | sig ] ──► [ B | sig: null ] ◄── cola

DESPUÉS de agregarAlFinal(C):
  cabeza ──► [ A | sig ] ──► [ B | sig ] ──► [ C | sig: null ] ◄── cola
```

#### B. Inserción al inicio (`agregarAlInicio(dato)`)
##### Caso 1: Lista vacía (`tamanio: 0` → `1`)
```text
ANTES:
  cabeza ──► null
  cola   ──► null

DESPUÉS de agregarAlInicio(A):
  cabeza ──┐
           ▼
         [ A | siguiente: null ]
           ▲
  cola ────┘
```

##### Caso 2: Lista con un nodo (`tamanio: 1` → `2`)
```text
ANTES:
  cabeza ──► [ A | siguiente: null ] ◄── cola

DESPUÉS de agregarAlInicio(Z):
  cabeza ──► [ Z | siguiente ] ──► [ A | siguiente: null ] ◄── cola
```

##### Caso 3: Lista con varios nodo (`tamanio: 1` → `2`)
```text
ANTES:
  cabeza ──► [ Z | sig ] ──► [ A | sig: null ] ◄── cola

DESPUÉS de agregarAlInicio(Y):
  cabeza ──► [ Y | sig ] ──► [ Z | sig ] ──► [ A | sig: null ] ◄── cola
```
### Punto 6: analisis complejidad metodos

| Método                 | Tiempo | Espacio | Justificación                                                                                     |
| :--------------------- | :----: | :-----: | :------------------------------------------------------------------------------------------------ |
| `agregarAlFinal(dato)` | $O(1)$ | $O(1)$  | Usa el puntero directo `this.cola` para enlazar el nuevo nodo al final sin recorrer la lista.     |
| `agregarAlInicio(dato)`| $O(1)$ | $O(1)$  | Conecta el nuevo nodo directamente delante de `this.cabeza` mediante reasignación de referencias. |
| `recorrer(callback)`   | $O(n)$ | $O(1)$  | Visita los $n$ nodos una sola vez de principio a fin usando un único puntero auxiliar (`actual`). |
| `aArreglo()`           | $O(n)$ | $O(n)$  | Recorre los $n$ nodos de la lista y crea un arreglo nuevo en memoria con los $n$ elementos.       |
| `estaVacia()`          | $O(1)$ | $O(1)$  | Evalúa en una sola comparación directa si `this.tamanio === 0` (o `this.cabeza === null`).        |
| `obtenerTamanio()`     | $O(1)$ | $O(1)$  | Retorna directamente el contador `this.tamanio` sin necesidad de contar nodos manualmente.        |

## Reto 3: Corregir el historial sin romper la cadena

### Punto 3: Dibujo casos eliminar(condicion)

#### Caso A: Eliminar la cabeza (`anterior === null`)
```text
ANTES:
  anterior = null   actual (cabeza)
                       ▼
  cabeza ──────────► [ A | sig ] ──► [ B | sig ] ──► [ C | sig: null ] ◄── cola

DESPUÉS de eliminar(A):
  cabeza ──────────────────────────► [ B | sig ] ──► [ C | sig: null ] ◄── cola

  ([ A ] queda sin referencias y se libera; tamanio pasa de 3 a 2)
```
**Caso borde adicional (único nodo en la lista):** Si la lista solo tenía a A (tamanio pasa de 1 a 0), cabeza pasa a null y cola también debe actualizarse a null.

#### Caso B: Eliminar un nodo intermedio (anterior !== null y actual !== cola)
```text
ANTES:
                     anterior        actual
                        ▼               ▼
  cabeza ──────────► [ A | sig ] ──► [ B | sig ] ──► [ C | sig: null ] ◄── cola

DESPUÉS de eliminar(B):
                     anterior
                        ▼
  cabeza ──────────► [ A | sig ] ──────────────────► [ C | sig: null ] ◄── cola
                                     └──► [ B ] (desconectado)
```
**Cambio:** anterior.siguiente salta a actual y apunta directamente a actual.siguiente (C). Tanto cabeza como cola permanecen intactas.

#### Caso C: Eliminar la cola (actual === cola con anterior !== null)
```text
ANTES:
                                     anterior        actual (cola)
                                        ▼               ▼
  cabeza ──────────► [ A | sig ] ──► [ B | sig ] ──► [ C | sig: null ] ◄── cola

DESPUÉS de eliminar(C):
                                     anterior
                                        ▼
  cabeza ──────────► [ A | sig ] ──► [ B | sig: null ] ◄── cola
                                                       └──► [ C ] (desconectado)
```
**Cambio:** anterior.siguiente (B.siguiente) pasa a null, y this.cola retrocede hacia anterior (B).

### Punto 6: Complejidad de las operaciones y por qué eliminar la cola es $O(n)$

| Método | Tiempo (Big O) | Espacio (Big O) | Justificación |
| :--- | :---: | :---: | :--- |
| `buscar(condicion)` | $O(n)$ | $O(1)$ | En el peor caso (el elemento está al final o no existe) recorre los $n$ nodos usando un único puntero auxiliar. |
| `insertarDespuesDe(condicion, dato)` | $O(n)$ | $O(1)$ | Aunque enlazar el nuevo nodo es $O(1)$, primero debe buscar el nodo referencia recorriendo hasta $n$ elementos. |
| `eliminar(condicion)` | $O(n)$ | $O(1)$ | Requiere recorrer desde `cabeza` con los punteros `anterior` y `actual` para encontrar el nodo y actualizar las referencias sin romper la cadena. |

#### ¿Por qué eliminar la cola requiere recorrer toda la lista ($O(n)$)?
Aunque la clase guarda una referencia directa a `this.cola`, en una **lista simplemente enlazada** cada nodo únicamente apunta hacia adelante (`.siguiente`) y **no tiene forma de mirar hacia atrás**.

Al eliminar `this.cola`, es obligatorio actualizar el puntero `this.cola` hacia el **penúltimo nodo** y poner su `.siguiente = null`. Como no existe un enlace directo desde la cola hacia el penúltimo vagón, la única manera de ubicarlo es iniciar desde `this.cabeza` y recorrer toda la cadena manteniendo el puntero `anterior` hasta llegar al final ($n$ pasos).

## Reto 4: Patitas v0.1 historiales completos

### Punto 5: Tabla comparativa ListaEnalazada vs Arreglo

| Operación | `ListaEnlazada` | Arreglo (`Array`) | Explicación de la diferencia |
| :--- | :---: | :---: | :--- |
| **Agregar al final** | $O(1)$ | $O(1)$ *(amortizado)* | La lista usa el puntero directo `this.cola` para enlazar al final sin recorrer nodos. El arreglo inserta directo en la última posición disponible (`push`). |
| **Agregar al inicio** | $O(1)$ | $O(n)$ | La lista solo apunta `nuevo.siguiente = this.cabeza` y actualiza `cabeza`. El arreglo (`unshift`) debe desplazar los $n$ elementos existentes una posición a la derecha. |
| **Acceder a la atención número $k$** | $O(n)$ | $O(1)$ | La lista no tiene índices; debe avanzar nodo por nodo desde `cabeza` hasta llegar al paso $k$. El arreglo calcula la dirección de memoria al instante (`arr[k]`). |
| **Buscar (por condición)** | $O(n)$ | $O(n)$ | Sin orden previo ni índices auxiliares, ambas estructuras deben revisar elemento por elemento hasta encontrar coincidencia o llegar al final. |
| **Eliminar la primera** | $O(1)$ | $O(n)$ | La lista mueve `this.cabeza = this.cabeza.siguiente` en un solo paso. El arreglo (`shift`) debe correr todos los elementos restantes una posición hacia la izquierda. |

## Reto 5: La sala de espera: una cola de turnos

### Punto 1. Diagrama de estados de `frente` y `final`

#### A. Después de encolar a Lola, Toby y Mía
```text
  frente                                                        final
    │                                                             │
    ▼                                                             ▼
┌──────────┬─────┐      ┌──────────┬─────┐      ┌──────────┬───────────┐
│   Lola   │ sig ┼─────►│   Toby   │ sig ┼─────►│   Mía    │ sig: null │
└──────────┴─────┘      └──────────┴─────┘      └──────────┴───────────┘
```
#### B. Después de ejecutar desencolar() una vez
```text
                          frente                             final
                             │                                  │
                             ▼                                  ▼
┌──────────┐            ┌──────────┬─────┐      ┌──────────┬───────────┐
│   Lola   │ (atendida) │   Toby   │ sig ┼─────►│   Mía    │ sig: null │
└──────────┘            └──────────┴─────┘      └──────────┴───────────┘
```

### Punto 5:  Comparación de rendimiento con `100.000` turnos

| Implementación                  | Tiempo total | Diferencia relativa                      |
| :-------------------------------| :----------: | :--------------------------------------: |
| **`Cola` (enlazada con nodos)** | `2.273 ms`   | **Base (más de $230\times$ más rápida)** |
| **Arreglo (`push` + `shift`)**  | `530.191 ms` | `~233x` más lenta                        |



### Punto 6: Complejidad de cada operación y explicación de la diferencia

| Operación | `Cola` (Nodos) | Arreglo (`Array`) | Justificación |
| :--- | :---: | :---: | :--- |
| **`encolar(dato)`** | **$O(1)$** | **$O(1)$** | La cola enlaza directo en `this.final.siguiente` y mueve el puntero `final`. El arreglo agrega al final con `.push()` sin mover elementos previos. |
| **`desencolar()`** | **$O(1)$** | **$O(n)$** | La cola solo avanza `this.frente = this.frente.siguiente` en un paso. El arreglo (`.shift()`) elimina el índice `0` y debe desplazar los $n - 1$ elementos restantes una posición a la izquierda. |
| **`verFrente()`** | **$O(1)$** | **$O(1)$** | Acceso directo a `this.frente.dato` o a `arreglo[0]`. |
| **`estaVacia()`** | **$O(1)$** | **$O(1)$** | Consulta directa del contador `this.longitud === 0` o `arreglo.length === 0`. |
| **`tamanio()`** | **$O(1)$** | **$O(1)$** | Lectura directa de la propiedad `this.longitud` o `arreglo.length`. |

---

## Reto 6: Urgencias primero — Colas con prioridad y simulación

### Punto 2: Traza manual de la mañana del sábado

| Orden | Mascota | Tipo     | Hora llegada | Inicio atención | Fin atención | Minutos de espera |
| :---: | :------ | :------- | :----------: | :-------------: | :----------: | :---------------: |
| **1** | Toby    | General  | `8:00`       | `8:00`          | `8:20`       | `0`               |
| **2** | Luna    | Urgencia | `8:10`       | `8:20`          | `8:40`       | `10`              |
| **3** | Kira    | Urgencia | `8:25`       | `8:40`          | `9:00`       | `15`              |
| **4** | Rocky   | Urgencia | `9:00`       | `9:00`          | `9:20`       | `0`               |
| **5** | Max     | General  | `8:05`       | `9:20`          | `9:40`       | `75`              |
| **6** | Simón   | General  | `8:20`       | `9:40`          | `10:00`      | `80`              |
| **7** | Nala    | General  | `8:40`       | `10:00`         | `10:20`      | `100`             |

* **Promedio de espera — Urgencias:** $(10 + 15 + 0) / 3 = \mathbf{8.33\text{ minutos}}$
* **Promedio de espera — Generales:** $(0 + 75 + 80 + 100) / 4 = \mathbf{63.75\text{ minutos}}$

### Punto 4: Cronograma de Atención Ejecutado 

| Orden | Hora Atención | Mascota | Tipo     | Motivo                   | Hora Llegada | Espera (min) |
| :---: | :-----------: | :------ | :------- | :----------------------- | :----------: | :----------: |
| 1     | `8:00`        | Toby    | General  | Control de vacunas       | `8:00`       | `0`          |
| 2     | `8:20`        | Luna    | Urgencia | Intoxicación             | `8:10`       | `10`         |
| 3     | `8:40`        | Kira    | Urgencia | Herida en pata           | `8:25`       | `15`         |
| 4     | `9:00`        | Rocky   | Urgencia | Dificultad para respirar | `9:00`       | `0`          |
| 5     | `9:20`        | Max     | General  | Revisión de piel         | `8:05`       | `75`         |
| 6     | `9:40`        | Simón   | General  | Corte de uñas            | `8:20`       | `80`         |
| 7     | `10:00`       | Nala    | General  | Desparasitación          | `8:40`       | `80`         |

### Punto 6: Comparación de Tiempos Promedio y Escenarios

| Categoría               | Total Pacientes | Suma de Espera | Promedio Manual | Promedio Simulación | Estado   |
| :---------------------- | :-------------: | :------------: | :-------------: | :----------------:  | :------: |
| **Urgencias**           | 3               | `25 min`       | `8.33 min`      | **`8.33 min`**      | Coincide |
| **Consultas Generales** | 4               | `235 min`      | `58.75 min`     | **`58.75 min`**     | Coincide |
| **Global (Todos)**      | 7               | `260 min`      | `37.14 min`     | **`37.14 min`**     | Coincide |

La atencion siguio el orden estimado manualmente.

## Reto 7: Deshacer y rehacer: La Pila

### Punto 1: Decisión de diseño

Se decidió implementar la clase `Pila` utilizando **nodos enlazados** con un único puntero superior `this.tope` y un contador `this.longitud`

* **Justificación técnica:**
  1. **Complejidad $O(1)$ estricta:** Tanto `apilar(dato)` como `desapilar()` manipulan únicamente la referencia `this.tope` sin necesidad de recorrer la estructura ni sufrir redimensionamientos internos de memoria como ocurre ocasionalmente en los arreglos dinámicos.
  2. **Coherencia arquitectónica:** Mantiene el mismo modelo basado en referencias (`Nodo`) utilizado en `ListaEnlazada` y `RegistroClinico`, reforzando el manejo directo de punteros.
* **Complejidad de operaciones:**
  * `apilar(dato)` $\rightarrow O(1)$
  * `desapilar()` $\rightarrow O(1)$
  * `verTope()` $\rightarrow O(1)$
  * `estaVacia()` $\rightarrow O(1)$
  * `tamanio()` $\rightarrow O(1)$[cite: 1, 2]

### Punto 6: Traza de ejecución — Secuencia de 8 pasos (`pruebas/editor.js`)

Prueba ejecutada sobre el historial de `"Lola"` con tres consultas (`A`: vacunación, `B`: control de peso, `C`: limpieza dental):

| Paso | Operación | `pilaDeshacer` (Tope / Tamaño) | `pilaRehacer` (Tope / Tamaño) | Estado del Historial (`Lola`) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `agregar A` | `{ tipo: 'agregar', A }` (Tam: `1`) | `null` (Tam: `0`) | `[vacunación]` |
| **2** | `agregar B` | `{ tipo: 'agregar', B }` (Tam: `2`) | `null` (Tam: `0`) | `[vacunación, control de peso]` |
| **3** | `eliminar A` | `{ tipo: 'eliminar', A }` (Tam: `3`) | `null` (Tam: `0`) | `[control de peso]` |
| **4** | `deshacer` | `{ tipo: 'agregar', B }` (Tam: `2`) | `{ tipo: 'eliminar', A }` (Tam: `1`) | `[control de peso, vacunación]` |
| **5** | `deshacer` | `{ tipo: 'agregar', A }` (Tam: `1`) | `{ tipo: 'agregar', B }` (Tam: `2`) | `[vacunación]` |
| **6** | `rehacer` | `{ tipo: 'agregar', B }` (Tam: `2`) | `{ tipo: 'eliminar', A }` (Tam: `1`) | `[vacunación, control de peso]` |
| **7** | `agregar C` | `{ tipo: 'agregar', C }` (Tam: `3`) | `null` (Tam: `0`) | `[vacunación, control de peso, limpieza dental]` |
| **8** | `rehacer` | `{ tipo: 'agregar', C }` (Tam: `3`) | `null` (Tam: `0`) | `[vacunación, control de peso, limpieza dental]` |

## Reto 8: Patitas v0.2 — Arquitectura y Complejidades del Motor

### Punto 6: Tabla de estructuras de datos utilizadas

| Estructura          | Archivo                | Principio                       | Uso en Patitas v0.2 | Operaciones principales y complejidad |
| :-------------------| :--------------------- | :------------------------------ | :-------------------------------------------------------- | :--- |
| **`ListaEnlazada`** | `src/ListaEnlazada.js` | **Secuencial** *(por punteros)* | Almacena el historial clínico individual de cada mascota. | `agregarAlFinal`: $O(1)$ *(si mantiene puntero a cola)* o $O(n)$<br>`buscar(condicion)`: $O(n)$<br>`eliminar(condicion)`: $O(n)$<br>`recorrer` / `aArreglo`: $O(n)$<br>`estaVacia` / `obtenerTamanio`: $O(1)$ |
| **`Cola`** | `src/Cola.js` | **`FIFO`** *(First In, First Out)* | Gestiona el turno de llegada en la sala de espera (`urgencias` y `generales` dentro de `Recepcion`). | `encolar`: $O(1)$<br>`desencolar`: $O(1)$<br>`verFrente`: $O(1)$<br>`estaVacia` / `tamanio`: $O(1)$ |
| **`Pila`** | `src/Pila.js` | **`LIFO`** *(Last In, First Out)* | Soporta el historial de acciones reversibles (`pilaDeshacer` y `pilaRehacer` dentro de `Editor`). | `apilar`: $O(1)$<br>`desapilar`: $O(1)$<br>`verTope`: $O(1)$<br>`estaVacia` / `tamanio`: $O(1)$ |
| **`Map`**  | `src/RegistroClinico.js` | **Clave → Valor** *(Hash Table)* | Indexa el historial clínico (`ListaEnlazada`) usando el nombre de la mascota como clave en `this.historiales`. | `set` / `get` / `has`: $O(1)$ promedio |

#### Resumen de módulos integradores
* **`Recepcion` (`src/Recepcion.js`):** Coordina dos colas `FIFO` (`urgencias` y `generales`) para dar prioridad a las emergencias respetando el orden de llegada dentro de cada categoría.
* **`RegistroClinico` (`src/RegistroClinico.js`):** Asocia cada mascota con su `ListaEnlazada` de atenciones mediante un `Map`.
* **`Editor` (`src/Editor.js`):** Envuelve a `RegistroClinico` y gestiona `pilaDeshacer` y `pilaRehacer` (`LIFO`) para permitir `agregar`, `eliminar`, `deshacer` y `rehacer` de forma segura.

## Reto 9: El catálogo de servicios anidado

### Paso 2: Diseño recursivo de las funciones

| Función | Caso base *(implícito)* | Reducción | Combinación |
| :--- | :--- | :--- | :--- |
| **`contarServicios(categoria)`** | `categoria.subcategorias` está vacío (`[]`): el ciclo `for...of` no se ejecuta y solo se retorna `categoria.servicios.length`. | Llamar recursivamente a `contarServicios(sub)` por cada `sub` dentro de `categoria.subcategorias`. | Iniciar `let total = categoria.servicios.length;` e ir sumando el resultado de cada llamada recursiva: `total += contarServicios(sub);`. |
| **`listarCatalogo(categoria, nivel = 0)`** | `categoria.subcategorias` está vacío (`[]`): imprime el nombre de la categoría y sus servicios con su sangría actual, y el ciclo `for...of` no se ejecuta. | Llamar recursivamente a `listarCatalogo(sub, nivel + 1)` por cada `sub` dentro de `categoria.subcategorias`. | La sangría crece según el nivel (`"  ".repeat(nivel)`). Primero imprime la categoría actual y sus servicios (`nivel + 1`), y luego delega cada subcategoría al siguiente nivel. |
| **`profundidad(categoria)`** | `categoria.subcategorias` está vacío (`[]`): `maxSub` se queda en `0` y la función retorna `1` (solo el nivel de esa categoría). | Llamar recursivamente a `profundidad(sub)` por cada `sub` dentro de `categoria.subcategorias`. | Calcular la mayor profundidad entre las subcategorías (`if (p > maxSub) maxSub = p;`) y retornar `1 + maxSub` (sumando el nivel actual). |

### Paso 7: Traza de la pila de llamadas: `contarServicios(Cirugías)`

Estructura evaluada:
* `Cirugías` (`servicios: []`, 2 subcategorías: `"Esterilización"`, `"Limpieza dental"`)
  * `Esterilización` (`servicios`: Gata, Perra → `2`, `subcategorias: []`)
  * `Limpieza dental` (`servicios`: Con anestesia → `1`, `subcategorias: []`)

#### Paso a paso de la pila de llamadas (LIFO)

|Paso | Evento                  |  Estado de la Pila *(Call Stack)*                                    | `total`                             | Retorno                              |
|:--- | :-----------------------| :------------------------------------------------------------------- | :---------------------------------- | :------------------------------------|
|**1**| Llamada inicial         | `[ contarServicios("Cirugías") ]`                                    | `Cirugías: 0`                       | *(en pausa, entra al `for...of`)*    |
|**2**| Baja a 1ra subcategoría | `[ contarServicios("Cirugías"), contarServicios("Esterilización") ]` | `Cirugías: 0`<br>`Esterilización: 2`| `subcategorias` vacío → **caso base**|
|**3**| Termina y desapila      | `[ contarServicios("Cirugías") ]`                                    | `Cirugías: 0 + 2 = 2`               | `Esterilización` retorna **`2`**     |
|**4**| Baja a 2da subcategoría | `[ contarServicios("Cirugías"), contarServicios("Limpieza dental") ]`|`Cirugías: 2`<br>`Limpieza dental: 1`| `subcategorias` vacío → **caso base**|
|**5**| Termina y desapila      | `[ contarServicios("Cirugías") ]`                                    | `Cirugías: 2 + 1 = 3`               | `Limpieza dental` retorna **`1`**    |
|**6**| Fin del for...of        | `[ ]` *(pila vacía)*                                                 | —                                   | `Cirugías` retorna **`3`**           |

#### Resultado final
`contarServicios(Cirugías)` devuelve **`3`** (2 servicios de `"Esterilización"` + 1 servicio de `"Limpieza dental"`).



## Reto 10: Buscar a profundidad: rutas y paquetes

### Punto 6: Error común aplicar el descuento en cada llamada recursiva

En `precioPaquete(categoria)`, un error muy frecuente es multiplicar por `0.9` dentro de la propia función recursiva en lugar de separar la suma del descuento final.

#### Versión incorrecta ❌ (descuento aplicado en cada nivel)
```javascript
function precioPaqueteMal(categoria) {
    let total = 0;
    for (const s of categoria.servicios) {
        total += s.precio;
    }
    for (const sub of categoria.subcategorias) {
        total += precioPaqueteMal(sub);
    }
    return total * 0.9; // ❌ Aplica el 10% en CADA llamada recursiva
}
```
#### Ejemplo numérico sobre `"Cirugías"`

Datos de la categoría `"Cirugías"`:
* **Esterilización:** Gata (`$280.000`) + Perra (`$350.000`) = **`$630.000`**
* **Limpieza dental:** Con anestesia (`$150.000`) = **`$150.000`**
* **Suma real sin descuento:** `$630.000 + $150.000 = $780.000`

| Enfoque | Cálculo en subcategorías | Cálculo en `"Cirugías"` | Resultado final | Descuento real |
| :--- | :--- | :--- | :--- | :--- |
| **Correcto** *(descuento una sola vez al final)* | `Esterilización`: `$630.000`<br>`Limpieza dental`: `$150.000` | `($630.000 + $150.000) * 0.9`<br>`= $780.000 * 0.9` | **`$702.000`** | **10%** *(correcto)* |
| **Incorrecto** *(descuento en cada llamada)* | `Esterilización`: `$630.000 * 0.9 = $567.000`<br>`Limpieza dental`: `$150.000 * 0.9 = $135.000` | `($567.000 + $135.000) * 0.9`<br>`= $702.000 * 0.9` | **`$631.800`** | **19%** *(incorrecto)* |

**Diferencia:** `$702.000 - $631.800 = $70.200` de menos cobrados por aplicar el `* 0.9` dos veces.

## Reto 11: El historial, de forma recursiva

### Punto 5: Tabla comparativa de complejidad: Iterativa vs. Recursiva

| Operación                                | Tiempo (Iterativa)             | Memoria Iterativa| Tiempo Recursiva | Memoria Recursiva|
| :----------------------------------------| :----------------------------: | :--------------: | :--------------: | :--------------: |
| **`obtenerTamanio` / `tamanioRecursivo`**| $O(1)$ *(o $O(n)$ si recorre)* | $O(1)$           | $O(n)$           | **$O(n)$**       |
| **`costoTotal` / `costoTotalRecursivo`** | $O(n)$                         | $O(1)$           | $O(n)$           | **$O(n)$**       |
| **`buscar` / `buscarRecursivo`**         | $O(n)$                         | $O(1)$           | $O(n)$           | **$O(n)$**       |
| **`imprimirAlReves`**                    | $O(n)$                         | $O(n)$           | $O(n)$           | **$O(n)$**       |

* **Complejidad de tiempo:** En el peor caso, todas las operaciones que recorren nodos tienen complejidad lineal **$O(n)$** tanto en su versión iterativa como en la recursiva. La única excepción es `obtenerTamanio()`, que es **$O(1)$** porque lee directamente el contador almacenado en la clase (`this.tamanio`).
* **Complejidad de memoria (espacio extra):**
  * Las versiones **iterativas** (`while`) usan memoria constante **$O(1)$** porque solo mantienen un puntero (`actual`) y un acumulador.
  * Las versiones recursivas consumen memoria proporcional al tamaño de la lista **($O(n)$)** porque van guardando cada llamada pendiente hasta llegar al final (`null`). Con muchos datos (como 100.000 nodos), ese espacio se agota y el programa falla con el error `RangeError: Maximum call stack size exceeded`.
  * En **`imprimirAlReves`**, ambas estrategias consumen memoria **$O(n)$**: la iterativa porque requiere una estructura auxiliar explícita (arreglo o pila) y la recursiva porque delega ese almacenamiento a la pila de llamadas.

  ### Punto 6: Decisión final para el motor oficial de Patitas

Después de comprobar que ambas versiones dan los mismos resultados y medir el comportamiento con `100.000` registros (donde la versión recursiva lanzó `RangeError: Maximum call stack size exceeded`), esta es la decisión oficial para cada operación de `ListaEnlazada`:

| Operación | Versión oficial en el motor | Justificación |
| :--- | :--- | :--- |
| **`obtenerTamanio()`** | **Iterativa / Contador $O(1)$** | Lee directamente `this.tamanio` en tiempo y memoria constantes ($O(1)$). Es instantánea y nunca falla sin importar cuántos registros tenga el historial. |
| **`costoTotal()`** | **Iterativa (`while`)** | Recorre los nodos en $O(n)$ usando memoria constante ($O(1)$). Evita llenar la pila de llamadas y escala sin problemas a historiales grandes. |
| **`buscar(condicion)`** | **Iterativa (`while`)** | También es $O(n)$ en tiempo y $O(1)$ en memoria, con retorno temprano apenas encuentra coincidencia y sin riesgo de desbordamiento de pila. |
| **`imprimirAlReves()`** | **Iterativa con arreglo/pila** | Para imprimir en orden inverso, tanto la recursión como el arreglo auxiliar gastan memoria $O(n)$. Sin embargo, en un motor de producción es más seguro usar un **arreglo/pila explícita** (y recorrerlo hacia atrás), porque la memoria principal (heap) no tiene el límite tan pequeño de la pila de llamadas (*Call Stack*) y no se cae con más de 10.000 atenciones. |

#### Conclusión
Las versiones **recursivas** quedan como ejercicio de aprendizaje y comparación, pero en el motor oficial de `ListaEnlazada` se mantienen las **iterativas** porque ofrecen el mismo tiempo de ejecución ($O(n)$ o $O(1)$) con mucha mayor estabilidad y sin riesgo de `RangeError` ante grandes volúmenes de datos.

## Reto 12: Patitas v1.0: lamzamiento

### Punto 6: cierre de la bitacora — Resumen de los 12 MiniRetos

| MiniReto | Qué aporta | Qué construye | Cómo se integra con los siguientes |
| :--- | :--- | :--- | :--- |
| **1. La consulta cero** | Nodo y recorrido de una cadena | Clase `Nodo` | Es la pieza base de la lista, la cola y la pila. |
| **2. El historial clínico como lista** | Inserción en $O(1)$ con cabeza y cola | Clase `ListaEnlazada` | Se amplía con búsqueda y eliminación en el reto 3. |
| **3. Corregir el historial** | Búsqueda, inserción y eliminación seguras | Operaciones completas de la lista | Las usan el registro clínico y el editor. |
| **4. Patitas v0.1** | Historiales de todas las mascotas | `RegistroClinico` y `reporte.js` | Recibe las atenciones de la recepción el Día 2. |
| **5. La sala de espera** | Cola FIFO en $O(1)$ | Clase `Cola` | Base de la recepción con prioridad. |
| **6. Urgencias primero** | Dos colas y simulación por tiempo | `Recepcion` y simulación | Se integra con el editor en el reto 8. |
| **7. Deshacer y rehacer** | Pila LIFO y acciones reversibles | `Pila` y `Editor` | Corrige registros en la simulación final. |
| **8. Patitas v0.2** | Recepción integrada con historiales | `simulacion.js` | Se muestra en la demostración final. |
| **9. El catálogo anidado** | Recorrido recursivo de jerarquías | Módulo `Catalogo.js` | Se amplía con búsquedas en el reto 10. |
| **10. Rutas y paquetes** | Búsquedas y cálculos recursivos | Facturación de servicios y paquetes | Se muestra en la demostración final. |
| **11. El historial recursivo** | Recursión sobre la lista y su costo | Operaciones recursivas analizadas | Decide las versiones oficiales del motor. |
| **12. Patitas v1.0** | Integración, pruebas y documentación | Producto final (`demo.js`, `todo.js`, `README.md`) | Cierra la semana y prepara la entrega. |

#### Decisiones de diseño:

* **Historiales clínicos → `ListaEnlazada` + `Map` (`RegistroClinico`):** permite insertar atenciones al final en $O(1)$ usando el puntero `cola`, mientras el `Map` ubica el historial de cada mascota en $O(1)$. Se dejaron oficiales las versiones **iterativas** para evitar desbordamientos de pila (`RangeError`) ante historiales masivos.
* **Sala de espera y urgencias → Dos `Cola`s FIFO (`Recepcion`):** garantiza atención justa por orden de llegada ($O(1)$ al encolar y desencolar) y asegura que las urgencias siempre salgan antes que las consultas generales.
* **Deshacer y rehacer → Dos `Pila`s LIFO (`Editor`):** la última acción registrada es siempre la primera que se deshace (`pilaDeshacer`) y la primera en recuperarse (`pilaRehacer`), todo en tiempo constante $O(1)$.
* **Catálogo de servicios → Árbol n-ario + recursión (`Catalogo`):** refleja de forma natural la jerarquía de categorías, subcategorías y servicios, simplificando la impresión con sangría, la búsqueda de rutas y el cálculo de paquetes con descuento.

