/*
para variables exiten tres palabras reservadas:

-var:el var no se usa en la actualidad por problemas de acceso a las variables
-let:sirve para declarar variables que pueden cambiar su valor
-const:sirve para declarar variables que no pueden cambiar su valor
 */

//var
var CadenaTexto="hello world with var"
console.log(CadenaTexto)
CadenaTexto="hello world with var changed"
console.log(CadenaTexto)

//let
let CadenaTexto2="hello world with let"
console.log(CadenaTexto2)
CadenaTexto2="hello world with let changed"
console.log(CadenaTexto2)

//const
const CadenaTexto3="hello world with const"
console.log(CadenaTexto3)
/*CadenaTexto3="hello world with const changed"
console.log(CadenaTexto3)
al hacer el cambio, en la consola
sale el error :)
*/

