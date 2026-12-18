const Nodo = require("./Nodo");

class ListaEnlazada{
    constructor(){
        this.cabeza=null; 
        this.cola=null;
        this.tamanio=0;
    }

    agregarAlFinal(dato){
        const nuevo = new Nodo(dato);
        if (this.tamanio === 0){
            this.cabeza = nuevo;
            this.cola = nuevo;
        }
        else{
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++
    }

    agregarAlInicio(dato){
        const nuevo = new Nodo(dato);
        if (this.tamanio === 0){
            this.cabeza = nuevo;
            this.cola = nuevo;
        }
        else{
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }
        this.tamanio++
    }

    recorrer(callback){
        let actual=this.cabeza;
        while( actual !== null){
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo(){
        const resultado = []
        this.recorrer(dato => resultado.push(dato))
        return resultado
    }

    estaVacia(){
        return this.tamanio === 0;
    }

    obtenerTamanio(){
        return this.tamanio;
    }

    buscar(condicion){
        let actual= this.cabeza
       while ( actual !== null){
        if (condicion(actual.dato)){
            return actual.dato;
        }  else {
            actual = actual.siguiente;
        }
       }
       return null
    }

    insertarDespuesDe(condicion, dato){
       let actual= this.cabeza
       while ( actual !== null){
        if (condicion(actual.dato)){
            const nuevo = new Nodo(dato);
            nuevo.siguiente = actual.siguiente;
            actual.siguiente =  nuevo;
            if (actual===this.cola) this.cola = nuevo;
            this.tamanio++
            return true;
        }  else {
            actual = actual.siguiente;
        }
       }
       return null
    }

    eliminar(condicion){
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null){
            if (condicion(actual.dato)){
                const eliminado = actual.dato;
                if (anterior === null) {
                    this.cabeza = actual.siguiente
                    if (this.cabeza === null) this.cola = null;
                } else {
                    anterior.siguiente = actual.siguiente;
                    if (actual === this.cola) this.cola = anterior; 
                }
                this.tamanio--
                return eliminado
            } else {
                anterior = actual;
                actual = actual.siguiente;
            }
        }
        return null
    }

    tamanioRecursivo(){
        return this.tamanioDesde(this.cabeza);
    }

    tamanioDesde(nodo){
        if (nodo === null) return 0;
        return 1 + this.tamanioDesde(nodo.siguiente);

    }

    costoTotalRecursivo(){
        return this.costoDesde(this.cabeza);
    }

    costoDesde(nodo){
        if (nodo === null) return 0;
        return nodo.dato.costo + this.costoDesde(nodo.siguiente);

    }

    buscarRecursivo(condicion){
        return this.buscarDesde(this.cabeza, condicion)
    }

    buscarDesde (nodo, condicion){
        if (nodo === null) return null;
        if (condicion(nodo.dato)) return nodo.dato;
        return this.buscarDesde(nodo.siguiente , condicion);
    }

    imprimirAlReves(){
        this.imprimirAlRevesDesde(this.cabeza);
    }


    imprimirAlRevesDesde(nodo){
        if (nodo === null) return null;
        this.imprimirAlRevesDesde(nodo.siguiente);
        console.log(nodo.dato);
    }




}

module.exports = ListaEnlazada;
