//set 

let nuevoSet = new Set(["elemento1","elemento2","elemento3","elemento4"]);
//el set se inicializa con new set() y los aelementos adentro junto con el []
console.log(nuevoSet);

//etodos comunes a usar con set

//add()

nuevoSet.add("elemento agregado con add")

//delete:poner explicitamente el elemento a eliminar

nuevoSet.delete("elemento1")

console.log(nuevoSet)

//auunque en el set no  se maneje nada con indices se puede usar el 

//has:nos retornara true o false segun si el elemento existe o no

console.log(nuevoSet.has("elemento2"))

//se peude transformar un set en un array con array.from()

let deSetAAray=Array.from(nuevoSet);
console.log(deSetAAray);
/*
    de la misma forma se puede haccer de un array a un set , solo hat que poner
    el array en la creacion del set=new Set(miArray)
    
*/

//SUPER IMPORTANTE SET !NO ADMITE DUPLICADOS!