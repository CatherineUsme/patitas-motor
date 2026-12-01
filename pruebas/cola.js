const Cola = require("../src/Cola");

const salaEspera = new Cola();

//Cola vacia
console.log("Prueba Cola vacia");
console.log("esta vacia?", salaEspera.estaVacia());
console.log("Tamaño", salaEspera.tamanio());
console.log("Desencolar:", salaEspera.desencolar());
console.log("");

//Encolar elementos
salaEspera.encolar({mascota: "toby", tutor: "Juan Retrepo", horaLlegada: "8:00 am", motivo: "vacuna"});
salaEspera.encolar({mascota: "Luna", tutor: "Juliana Ruiz", horaLlegada: "8:10 am", motivo: "desparasitacion"});
salaEspera.encolar({mascota: "Theo", tutor: "Carlos Acevedo", horaLlegada: "8:20 am", motivo: "vomito"});
salaEspera.encolar({mascota: "Moscu", tutor: "Maria Perez", horaLlegada: "8:35 am", motivo: "diarrea"});
salaEspera.encolar({mascota: "Lana", tutor: "Saul Gomez", horaLlegada: "8:50 am", motivo: "caida de pelo"});


//Cola con elementos
console.log("Prueba Cola con elementos");
console.log("esta vacia?", salaEspera.estaVacia());
console.log("Tamaño", salaEspera.tamanio());
console.log("Ver frente:", salaEspera.verFrente());
console.log("");

//Desencolar elementos
while (!salaEspera.estaVacia()){
    console.log("Desencolar:", salaEspera.desencolar());
}
console.log("");

//Cola vacia final
console.log("Prueba Cola vacia final");
console.log("esta vacia?", salaEspera.estaVacia());
console.log("Tamaño", salaEspera.tamanio());
console.log("Desencolar:", salaEspera.desencolar());
console.log("Ver frente:", salaEspera.verFrente());
console.log("");

//Prueba 100.000 turnos
const turnosPrueba = Array.from({length: 100000}, (_, i) => ({mascota: `mascota${i}`, tutor: `tutor${i}`, horaLlegada: `${i+1}:00 am`, motivo: "consulta general"}));

const colaNodos = new Cola();
const colaArreglo = [];

console.time("Encolar y desencolar 100.000 turnos usando Cola");
turnosPrueba.forEach(turno => colaNodos.encolar(turno));
while (!colaNodos.estaVacia()){
    colaNodos.desencolar();
}
console.timeEnd("Encolar y desencolar 100.000 turnos usando Cola");

console.time("Encolar y desencolar 100.000 turnos usando Arreglo");
turnosPrueba.forEach(turno => colaArreglo.push(turno));
while (colaArreglo.length > 0){
    colaArreglo.shift();
}
console.timeEnd("Encolar y desencolar 100.000 turnos usando Arreglo");