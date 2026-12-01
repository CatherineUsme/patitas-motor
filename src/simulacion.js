const Recepcion = require("./Recepcion");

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


const recepcion = new Recepcion();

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
console.log(`Tiempo promedio de espera para urgencias: ${totalUrgencias ? (sumaUrgencias / totalUrgencias).toFixed(2) : 0} minutos.`);
console.log(`Tiempo promedio de espera para generales: ${totalGenerales ? (sumaGenerales / totalGenerales).toFixed(2) : 0} minutos.`);