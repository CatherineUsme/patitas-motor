const Recepcion = require("./Recepcion");
const Editor = require("./Editor");


//ecuacion auxiliares de tiempo
const aMinutos = (horaTexto) => {
    const [horas, minutos] = horaTexto.split(':').map(Number);
    return horas * 60 + minutos;
};

const aHora= (minutos) => {
    return Math.floor(minutos / 60) + ':' + (minutos % 60).toString().padStart(2, '0');
};


//llenado de datos
const llegadasBruto=[
    {hora: "8:00", mascota: "Toby", tipo: "general" , motivo:"Control de vacunas"},
    {hora: "8:05", mascota: "Max", tipo: "general" , motivo:"Revisión de piel"},
    {hora: "8:10", mascota: "Luna", tipo: "Urgencia" , motivo:"Intoxicación"},
    {hora: "8:20", mascota: "Simón", tipo: "general" , motivo:"Corte de uñas"},
    {hora: "8:25", mascota: "Kira", tipo: "Urgencia" , motivo:"Herida en pata"},
    {hora: "8:40", mascota: "Nala", tipo: "general" , motivo:"Desparasitación"},
    {hora: "9:00", mascota: "Rocky", tipo: "Urgencia" , motivo:"Dificultad para respirar"},
]

const llegadas=llegadasBruto.map(l => ({... l, llegadaMin: aMinutos(l.hora)}));

//Instancias
const recepcion = new Recepcion();
const editor = new Editor();

let reloj = 0;
let indice = 0;
let sumaUrgencias = 0;
let sumaGenerales = 0;
let totalUrgencias = 0;
let totalGenerales = 0;

while (indice < llegadas.length || !recepcion.urgencias.estaVacia() || !recepcion.generales.estaVacia()){
    if ( recepcion.urgencias.estaVacia() && recepcion.generales.estaVacia() && llegadas[indice].llegadaMin >reloj){
        reloj = llegadas[indice].llegadaMin;
    }
     while (indice<llegadas.length && llegadas[indice].llegadaMin <= reloj){
        recepcion.registrarLlegada(llegadas[indice]);
        indice++;
    }
    const actual = recepcion.llamarSiguiente();
    const inicio = reloj; 
    const espera = inicio - actual.llegadaMin;
    const atencion = {
        hora:aHora(reloj),
        motivo: actual.motivo,
        tipo: actual.tipo,
        espera
    };
    editor.agregar(actual.mascota , atencion);
    if (actual.tipo.toLowerCase() === "urgencia"){
        sumaUrgencias += espera;
        totalUrgencias++;
    } else {
        sumaGenerales += espera;
        totalGenerales++;
    }
    console.log(`A las ${aHora(reloj)} atendiendo a ${actual.mascota} (${actual.tipo}) que llegó a las ${actual.hora}. Tiempo de espera: ${espera} minutos.`);
    reloj += 20; 
}
console.log(`\n Tiempo promedio de espera para urgencias: ${totalUrgencias ? (sumaUrgencias / totalUrgencias).toFixed(2) : 0} minutos.`);
console.log(`\n Tiempo promedio de espera para generales: ${totalGenerales ? (sumaGenerales / totalGenerales).toFixed(2) : 0} minutos.`);


function mostrarHistorial(mascota, editor) {
    const lista = editor.registro.historiales.get(mascota);
    const motivos = lista ? lista.aArreglo().map(a => a.motivo) : [];
    console.log(`   -> Historial de ${mascota}: [${motivos.join(", ")}]`);
}


//Simulacion error recepcionista
const atencionError = {
    hora:aHora(reloj),
    motivo: "Control de rutina",
    tipo: "general",
    espera: 0
};

editor.agregar("Toby", atencionError);
console.log("\n----------------Simulacion Error----------------");
console.log("Error: Se registró por error una atención en Toby.");
mostrarHistorial("Toby", editor);
mostrarHistorial("Max", editor);

//Se detecta y corrige
const accionRevertida = editor.deshacer();
console.log(`Correccion: Se revirtió '${accionRevertida.tipo}' en ${accionRevertida.mascota}:`);
mostrarHistorial("Toby", editor);
mostrarHistorial("Max", editor);

editor.agregar("Max", atencionError);
console.log("Ok: Se registró correctamente en Max:");
mostrarHistorial("Toby", editor);
mostrarHistorial("Max", editor);


// Reporte final
console.log("\n ---------------HISTORIALES FINALES -------------------");
for (const [mascota, lista] of editor.registro.historiales) {
    mostrarHistorial(mascota, editor);
}


console.log("\n --------------- VALIDACIÓN DE SALA VACÍA ---------------");
const siguiente = recepcion.llamarSiguiente();
if (!siguiente) {
    console.log("Sala vacía: no hay más pacientes por atender.");
}