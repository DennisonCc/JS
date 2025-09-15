//Para funciones se usa Function

//funcion sin parametros: simple
function primeraFuncion(){
    console.log("el resultado de la primera funcion")
}

//funcion con parametros
function saludarAlParametro(nombre,apellido){
    console.log(`hola ${nombre} ${apellido}`)
}

saludarAlParametro("Dennison","Chalacan")


//arrow functions
/*estas arrow functions son simplificaciones de las funciones anonimas
deben estar ligados a una variable */

const funcionArrow=(nombre)=>console.log(`hola ${nombre}` )

