const Editor = require ("../src/dominio/Editor");

const editor = new Editor();

const A = {fecha:"2026-02-02", motivo:"vacunación", veterinario:"Dra. Ríos", costo: 85000};
const B = {fecha:"2026-03-15", motivo:"control de peso", veterinario:"Dr. Gómez", costo: 40000};
const C = {fecha:"2026-05-20", motivo:"limpieza dental", veterinario:"Dra. Ríos", costo: 150000};


/* funcion auxiliar para imprimir el estado */

function mostrarEstado(paso, editor){
    console.log(`${paso}`);
    console.log( `Tope Deshacer:`,editor.pilaDeshacer.verTope())
    console.log( `Tamaño Deshacer: ${editor.pilaDeshacer.tamanio()}`)
    console.log( `Tope Rehacer:`, editor.pilaRehacer.verTope())
    console.log( `Tamaño Rehacer: ${editor.pilaRehacer.tamanio()}`)
    const historialLola = editor.registro.historiales.get("Lola");
    const motivos = historialLola ? historialLola.aArreglo().map(a =>a.motivo) : [];
    console.log(`Hitorial Lola: ${motivos}`);
    console.log(`-----------------------------------------`);
}

/* secuencia de pasos */
editor.agregar("Lola", A);
mostrarEstado("Paso 1: agregar A", editor);

editor.agregar("Lola", B);
mostrarEstado("Paso 2: agregar B", editor);

editor.eliminar("Lola", d => d === A);
mostrarEstado("Paso 3: eliminar A", editor);

editor.deshacer();
mostrarEstado("Paso 4: deshacer", editor);

editor.deshacer();
mostrarEstado("Paso 5: deshacer", editor);

editor.rehacer();
mostrarEstado("Paso 6: rehacer", editor);

editor.agregar("Lola", C);
mostrarEstado("Paso 7: agregar C", editor);

editor.rehacer();
mostrarEstado("Paso 8: rehacer", editor);