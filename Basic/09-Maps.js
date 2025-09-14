//Map

/*
    los maps tienen clave valor se incializan iguak que el set 
    pero se agrega elementos de forma distinta
*/

let nuevoMap=new Map([
    ["nombre:","Dennison"],
    ["edad:",18],
    ["carrera:","software"]
]);
console.log(nuevoMap)

//aqui para agregar se usan set y get

nuevoMap.set("nuevaClave:","Agregado con set")

console.log(nuevoMap)

console.log(nuevoMap.get("carrera:"))

