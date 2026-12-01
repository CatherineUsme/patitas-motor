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

