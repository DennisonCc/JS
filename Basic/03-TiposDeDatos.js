/*
    los datos primitivos representan un solo valor ademas son inmutables,
    no tienen propiedades ni metodos.
    se calsifican en :
    Cadenas de texto (string)
    Numeros(number)
    Booleanos(boolean)
    Indefinidas(undefined)
    nulos(null)
    Simbolos(symbol)
    Enteros grandes(bigint)

*/

//string
let Nombre="Dennison"
let Apellido="Chalacan"

/*
    las cadenas de texto se pueden usar
    con los tres tipos de comilla
*/

//number
let NumeroEntero= 23
let NUmeroDecimal= 10.5
/*
    aqui se pueden usar numeros enteros y decimales 
    sin necesidad de diferenciar el let
*/
//bolean
let EsFinDeSemana=false
let EsDiaDeSemana=true
/*
    los booleanos solo pueden tener dos valores
    true o false
*/

//undefined
let Edad
console.log(Edad)
/*
    las variables que se declaran pero no se inicializan
    tienen el valor de undefined
*/

//null
let Ciudad=null
console.log(Ciudad)
/*
    null es un valor que se le asigna a una variable
    para indicar que no tiene ningun valor
    esto puede cambiar en el futuro
*/

//symbol

let miSimbolo=Symbol("mi simbolo")
console.log(miSimbolo)
/*
el simbolo es un valor unico e inmutable
que se usa para identificar propiedades de objetos
*/

//bigint
let NumeroGrande=9007199254740991n
console.log(NumeroGrande)
/*
    los enteros grandes se usan para representar numeros que 
    no caben en el number se representa por:
    Bigint(el numeroque se quiere ingresar)
    o agregando una n al final del numero
*/

//con el comando typeof podemos saber el tipo de dato
console.log(typeof Nombre)
console.log(typeof NumeroEntero)
console.log(typeof EsFinDeSemana)
console.log(typeof Edad)
console.log(typeof Ciudad)
console.log(typeof miSimbolo)
console.log(typeof NumeroGrande)