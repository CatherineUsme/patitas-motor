const RegistroClinico = require ("./RegistroClinico");
const Pila = requiere ("./Pila");

class Editor{

    constructor(registro) {
        this.registro = registro || new RegistroClinico();
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion){
        this.registro.registrarAtencion(mascota, atencion);
        this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion });
        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, condicion){
        const historial = this.registro.historiales.get(mascota);
        if (!historial) return null;

        const eliminada = historial.eliminar(condicion);
        if (eliminada !== null){
            this.pilaDeshacer.apilar({tipo:"eliminar" , mascota, atencion:eliminada});
            this.pilaRehacer = new Pila();
            return eliminada;
        }
        return null;       
    }

    deshacer(){
        if (this.pilaDeshacer.estaVacia()) return null;

        const accion = this.pilaDeshacer.desapilar();
        if (accion.tipo === "agregar") {
            this.registro.historiales.get(accion.mascota).eliminar(d => d === accion.atencion);
        }
    }
}