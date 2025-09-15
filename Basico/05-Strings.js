//Cadenas det exto (Strings)
//aqui se pueden hacer muchas cosas con las cadenas de texto

//concatenacion de texto
let frase1="Esta es la primera frase para conectar con\t"
let frase2="esta, que es la segunda frase"

console.log(frase1+frase2)

//como es ya una variable que tenemos podemos usar metodos de string

//metodo para convertir a mayusculas
console.log(frase1.toUpperCase())

//metodo para convertir a minusculas
console.log(frase2.toLowerCase())

//metodo para saber la cantidad de caracteres que tiene una cadena de texto
console.log(frase1.length) //responde true o false

//metodo para saber en que posicion esta una letra o cadena de texto
console.log(frase2.indexOf("segunda")) //empieza a contar desde 0

//metodo para saber si una cadena de texto incluye otra cadena de texto
console.log(frase1.includes("primera")) //responde true o false

//metodo para reemplazar una cadena de texto por otra
console.log(frase2.replace("segunda","ultima"))  

/*
    con las ´ comillas invertidas se pude hacer cadenas de texto  con saltos de linea
    ademas de hacer uso de las variabes sin necesidad de  concatenar
    esto se hace con ${variable}
*/
console.log(`en la cadena de texto con comilla simple se usa ${frase1} y ${frase2}`)
