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