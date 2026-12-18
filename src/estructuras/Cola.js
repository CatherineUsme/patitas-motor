const Nodo = require ("./Nodo");

class Cola{
    constructor(){
        this.frente=null;
        this.final=null;
        this.longitud=0;


    }

    encolar(dato){
        const nuevo = new Nodo(dato);
        if (this.longitud===0){
            this.frente = nuevo;
            this.final = nuevo; 
        } else {
            this.final.siguiente= nuevo;
            this.final = nuevo; 
        }
        this.longitud++

    }

    desencolar(){
        if ( this.longitud === 0){
            return null;
        } else {
            const sale = this.frente.dato;
            this.frente=this.frente.siguiente;
            this.longitud--
            if (this.frente === null){
                this.final = null;
            }
            return sale
        }

    }

    verFrente(){
        if ( this.longitud === 0){
            return null;
        } else {
            return this.frente.dato;
        }

    }

    estaVacia(){
        return this.longitud === 0;

    }

    tamanio(){
        return this.longitud;

    }

}

module.exports = Cola;