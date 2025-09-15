//arrow functions

//return implicito

const suma=(a,b)=>a+b;
console.log(suma(2,2));
//las funciones normales heredan los parametros del this 
//las arrow functions es mejor no usarlas en objetos o clases

//IIFE(se invocan en el momento en el que se definen
//clasico

(function(){//la funcion esta entre aprentesis
    console.log("iife clasico")
})()
/*estan toman contexto de todo el fichero ,por eso debe ser independiente es
decir tiene que estar el ; presente */



//parametros rest
function sumRestParam(...numbers){
    console.log(numbers);
}
//los ... significa que puedo meter cuantos parametros quiera
//asi ... tambien sirve para sacar de arrays a varaiables
let abc=[1,2,3];

function sumaDesempaquetando(a,b,c){
    console.log(a+b+c);
}
sumaDesempaquetando(...abc);


//closures
//guarda una varibale de forma global es decir no se 
// modifica no importa cuanto la implementemos dentro de nua variable

function createContadorClousure(){
    counter=0
    return function(){
        counter++
        console.log("contador :"+counter)
    }
}

let contador=new createContadorClousure();
contador();
contador();
contador();

