/* 
    los arrays se pueden crear de dos formas
    creando la variable =[] y ponerlo entre corchetes
    y tambien creando la variable=new array()
*/

let miArray=[];
//aqui se usan distintos metodos que hay para poder agregar o eliminar elementos 
miArray.push("Dennison","ariel","chalacan","cruz",23)
//con push(se agregan elementos )
console.log(miArray)

miArray[2]="NUevo elemento agregado"
/*
    para agregar algun elemento en la posicion que queremos
    simplemente se pone el array[]= ponindo dentro del
    corchete en que posicion quiero agregar el nuevo elemento
*/
miArray.pop();
//con pop se elimina el ultimo elemento del array
console.log(miArray);

miArray.indexOf("c")
console.log(miArray);

//shift

miArray.shift()
//esto elimina el primer elemento del array

//unshift
//agrega elementos al principio del array

miArray.unshift("nuevo lemento agregado con unshift")
console.log(miArray)

//para eliimnar el array simplementa se inicializa vacio
miArray=[]

//slice:devuelve una copia de una porcion

miArray=["elemento1","elemeo2","elemento3"]
nuevoArray=miArray.slice(1,2)
console.log(nuevoArray)

//y el splice si es bastante compmlejo

miArray.splice(0,2,"nuevo elemento agregado con splice")
/*
    el primer numero es el indice desde donde se van a eliminar los elementos
    el segundo numero que ingresamos es el umero de elemntos que vamos a eliminar
    y el ultimo es algo que siq ueremos podemos agregar
*/
console.log(miArray)