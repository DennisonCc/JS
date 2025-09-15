/* Para clases existen palabras reservadas */
class PersonaClase{
    constructor(nombre1="",apellido1="",estado1="") {
        this.nombre1=nombre1;
        this.apellido1=apellido1;
        this.estado1=estado1;
    }
}

let persona=new PersonaClase("DEnnison","CHalacan","Jugando solksong");
console.log( `este eres tu ${persona}`)


//para que las clases tengan funciones no es necesario poner function

class PajaroCLase{
    
    constructor(nombreP,especieP,ubicacionP){
        this.nombreP=nombreP;
        this.especieP=especieP;
        this.ubicacionP=ubicacionP;
    }

    volar(){
        console.log("este pajaro puede volar")
    }

}

let gallina=new PajaroCLase("Dorotea","Gallina De Corral","Mi granja");
gallina.volar();

//propiedades privadas
//para crear propiedades privadas se define la variable antes del constructor con #

class Player{
    #nombre
    #elo
    #champFav

    constructor(nombre,elo,champFav){
        this.#nombre=nombre;
        this.#elo=elo;
        this.#champFav=champFav;
    }
    //igual que en java se utiliza de get y set
    get nombre(){
        return this.#nombre;
    }

    set champFav(newChampFav){
        this.#champFav=newChampFav;
    }
}

//herencia funciona como en java con la palabra Extends

class Acciones{
    caminar(){
        console.log("estoy caminando");
    }

    hacerRuido(){
        console.log("hago ruido");
    }
    
    correr(){
        console.log("estoy corriendo");
    }
}

class Oso extends Acciones{
   
    #nombreOso

    constructor(nombreOso){
        super();
        //aun que la calse de la que heredo 
        // no tenga constructor igaul se debe poner super()
        this.#nombreOso=nombreOso;
        
    }

    get nombreOso(){
        return this.#nombreOso;
    }

}

let osoPolar=new Oso("Jaime");
console.log(osoPolar.nombreOso);
osoPolar.hacerRuido()