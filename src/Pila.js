const Nodo = require ("./Nodo");

class Pila{
    constructor(){
        this.tope=null;
        this.longitud=0;
    }

    apilar(dato){
        const nuevo = new Nodo(dato);
        nuevo.siguiente= this.tope;
        this.tope = nuevo; 
        this.longitud++;
    }

    desapilar(){
        if (this.longitud===0){
            return null;
        }
        const sale = this.tope.dato;
        this.tope=this.tope.siguiente;
        this.longitud--;
        return sale

    }

    verTope(){
        if (this.longitud===0){
            return null;
        }
        return this.tope.dato;

    }

    estaVacia(){ 
        return this.longitud===0;
    }

    tamanio(){
        return this.longitud

    }
}

module.exports = Pila;