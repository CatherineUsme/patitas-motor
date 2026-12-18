const RegistroClinico = require ("./RegistroClinico");
const Pila = require ("../estructuras/Pila");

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
        /* Proteccion pila vacia */
        if (this.pilaDeshacer.estaVacia()) return null;
        /* Saca la ultima accion ocurrida */
        const accion = this.pilaDeshacer.desapilar();
        /* ejecuta lo contrario a la accion */
        if (accion.tipo === "agregar") {
            this.registro.historiales.get(accion.mascota).eliminar(d => d === accion.atencion);
        } else {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        }
        /* mueve la bandeja de rehacer */
        this.pilaRehacer.apilar(accion);
        return accion;
    }

    rehacer(){
        /* Proteccion pila vacia */
        if (this.pilaRehacer.estaVacia()) return null;
        /* Saca la ultima accion deshecha */
        const accion = this.pilaRehacer.desapilar();
        /* ejecuta lo contrario a la accion */
        if (accion.tipo === "agregar"){
            this.registro.registrarAtencion(accion.mascota , accion.atencion);
        } else {
            this.registro.historiales.get(accion.mascota).eliminar(d => d === accion.atencion);
        }
        /* devuelve a la pila a deshacerla */
        this.pilaDeshacer.apilar(accion);
        return accion;
    }
}
module.exports = Editor;