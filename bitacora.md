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