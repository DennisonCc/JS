/*
=====================================
    📚 TEST DE PRÁCTICA - JAVASCRIPT BÁSICO
=====================================

Este archivo contiene ejercicios y preguntas para practicar los conceptos
básicos de JavaScript que has estudiado. ¡Responde cada pregunta y 
completa cada ejercicio!

Temas cubiertos:
- Hello World y console.log
- Variables (var, let, const)  
- Tipos de datos primitivos
- Operadores básicos
- typeof

=====================================
*/

// ============================================
// 📝 SECCIÓN 1: PREGUNTAS TEÓRICAS
// ============================================

/*
PREGUNTA 1: ¿Cuáles son las 3 palabras reservadas para declarar variables en JavaScript?
Respuesta: let ,var,const

PREGUNTA 2: ¿Cuál es la diferencia principal entre let y const?
Respuesta:en const no se pueden modificar las variables

PREGUNTA 3: ¿Por qué no se recomienda usar var en JavaScript moderno?
Respuesta:puede haber problemas con el al cance por si llamamos a la variable antes de 
definirla

PREGUNTA 4: Nombra los 7 tipos de datos primitivos en JavaScript
Respuesta:
number
string
boolean
null
undefined
bigint
symbol

PREGUNTA 5: ¿Qué valor tiene una variable declarada pero no inicializada?
Respuesta:undefined 

PREGUNTA 6: ¿Cuál es la diferencia entre null y undefined?
Respuesta:el undefined n se le da valor a la variable 
el null se le asigna mostrando asi que esa variable no tiene ningun valor

PREGUNTA 7: ¿Para qué sirve el operador typeof?
Respuesta:
para saeber que tipo de dato es la varibale
PREGUNTA 8: ¿Qué símbolo se usa para crear un BigInt?
Respuesta: n al final del numero o BigInt()
*/

// ============================================
// 💻 SECCIÓN 2: EJERCICIOS PRÁCTICOS
// ============================================

console.log("=== INICIANDO EJERCICIOS PRÁCTICOS ===\n");

/*
EJERCICIO 1: Hello World
Crea un console.log que muestre "¡Hola, soy [tu nombre] y estoy aprendiendo JavaScript!"
*/

// Tu código aquí:
console.log("hola me llamo dennison y esta es a respuesta al ejercicio 1")

/*
EJERCICIO 2: Operaciones matemáticas
Crea variables para dos números y muestra el resultado de:
- Suma
- Resta  
- Multiplicación
- División
- Módulo (resto)
*/

// Tu código aquí:
let numero1=2
let numero2=4


console.log(numero1+numero2)
console.log(numero1-numero2)
console.log(numero1*numero2)
console.log(numero1/numero2)
console.log(numero1%numero2)


/*
EJERCICIO 3: Declaración de variables
Declara las siguientes variables usando la palabra clave correcta:
- Una constante llamada PI con el valor 3.14159
- Una variable que puede cambiar llamada edad con tu edad
- Una variable sin inicializar llamada telefono
*/

// Tu código aquí:
const PI=3.14159
let edad=23
let telefono

/*
EJERCICIO 4: Tipos de datos
Crea una variable para cada tipo de dato primitivo y muestra su tipo usando typeof:
- String: tu nombre
- Number: tu edad"
- Boolean: si te gusta JavaScript
- Undefined: una variable sin valor
- Null: una variable nula
- Symbol: un símbolo único
- BigInt: un número muy grande
*/

// Tu código aquí:
let Nmobre="DEnnison"
let edadEjercicio4=23
let meGustaJS=true
let sinValor
let nulos=null
let simboloEjercicio4=Symbol("simbolo de ejercicio4")
let numeroGrande=9237402938402938042n



/*
EJERCICIO 5: Cambio de valores
Declara una variable con let, asígnale un valor inicial, muéstrala en consola,
luego cambia su valor y muéstrala nuevamente.
*/

// Tu código aquí:
let variableAjustable="estpo se va a cambiar"
console.log(variableAjustable)
variableAjustable="esto ya cambio"
console.log(variableAjustable)


/*
EJERCICIO 6: Error intencional (comentado)
Descomenta las siguientes líneas y explica qué error aparece y por qué:

const NOMBRE_PAIS = "España";
NOMBRE_PAIS = "Francia";
console.log(NOMBRE_PAIS);
Explicación del error:
al usar la palabra reservada const esto simplemente no puede ser cambiando
por eso es el error
*/

/*
EJERCICIO 7: Concatenación de strings
Crea variables para tu nombre y apellido, luego crea una tercera variable
que contenga el nombre completo usando concatenación.
*/

// Tu código aquí:
let nombreEjercicio7="Dennison" 
let apellidoEjercicio7="chalacan"
let nombreCOmpleto=nombreEjercicio7+" "+apellidoEjercicio7
console.log(nombreCOmpleto)    

/*
EJERCICIO 8: Operadores de comparación
Crea dos variables numéricas y usa console.log para mostrar:
- Si son iguales (==)
- Si son estrictamente iguales (===)
- Si el primero es mayor que el segundo
- Si el primero es menor o igual que el segundo
*/


// Tu código aquí:
let variablea=5
let variableb=5
console.log(variablea==variableb)
console.log(variablea===variableb)
console.log(variablea>variableb)
console.log(variablea<=variableb)
/*
EJERCICIO 9: Detección de tipos
Crea una función que reciba un valor y muestre en consola:
- El valor
- Su tipo de dato
- Si es un número, string o boolean
*/

// Tu código aquí:



/*
EJERCICIO 10: Mini calculadora
Crea variables para dos números y un operador (+, -, *, /, %)
Luego crea una estructura que calcule el resultado según el operador.
*/

// Tu código aquí:


// ============================================
// 🎯 SECCIÓN 3: DESAFÍOS EXTRA
// ============================================

/*
DESAFÍO 1: Intercambio de variables
Tienes dos variables: a = 5 y b = 10
¿Cómo intercambiarías sus valores sin usar una tercera variable?
*/

// Tu código aquí:


/*
DESAFÍO 2: Verificador de tipos
Crea un programa que tome diferentes valores y determine si son:
- Números válidos
- Strings no vacíos  
- Booleanos
- Valores nulos o indefinidos
*/

// Tu código aquí:


/*
DESAFÍO 3: Conversión de tipos
Experimenta convirtiendo entre diferentes tipos de datos:
- String a Number
- Number a String
- Boolean a String
- String a Boolean
*/

// Tu código aquí:


// ============================================
// 📊 SECCIÓN 4: RESPUESTAS Y VERIFICACIÓN
// ============================================

console.log("\n=== VERIFICANDO CONCEPTOS BÁSICOS ===");

// Ejecuta este código para verificar tu comprensión:
let testVar;
const testConst = "No puedo cambiar";
let testNumber = 42;
let testString = "Hola Mundo";
let testBoolean = true;
let testNull = null;
let testSymbol = Symbol("test");
let testBigInt = 123456789012345678901234567890n;

console.log("Tipos de datos:");
console.log("undefined:", typeof testVar);
console.log("string:", typeof testString);
console.log("number:", typeof testNumber);
console.log("boolean:", typeof testBoolean);
console.log("null:", typeof testNull); // ¡Sorpresa! ¿Qué tipo devuelve?
console.log("symbol:", typeof testSymbol);
console.log("bigint:", typeof testBigInt);

console.log("\n¡Sigue practicando! 🚀");

/*
=====================================
📝 NOTAS PARA EL ESTUDIANTE:
=====================================

1. Ejecuta este archivo con: node 00-Ejercicios.js
2. Ve completando cada ejercicio paso a paso
3. Si tienes errores, léelos cuidadosamente - te darán pistas
4. Experimenta cambiando valores y observa qué pasa
5. ¡No tengas miedo de cometer errores, son parte del aprendizaje!

¿Completaste todos los ejercicios? 
¡Felicidades! Estás listo para el siguiente nivel 🎉
*/


/* ejercicio de condicionales 
 1.imprime por consola tu nombre si una variable toma su valor
*/

let imprimirNonmbre=1
if(imprimirNonmbre==1){
    console.log("Dennison CHalacan")
}else{
    console.log("no es la opcion para mi nombre")
}
//imprime unmensaje de correcto si un usuario y contraseña coinciden 

let usuario="denniso"
let contra="password"
if(usuario=="dennison"&&contra=="password"){
    console.log("ingresaste con exito")
}else{
    console.log("ingresaste datos erroneos")
}

//verifica si un numero es positivo negativo o cero
let number= (-1)
if(number >=1){
    console.log(`el numero ${number} es positivo`)
}else if(number==0){
    console.log(`el numero ${number} es cero`)
}else{
    console.log(`el numero ${number} es negativo`)
}

//verifica si una persona puede votar o no e indica cuantos años le falta

let edadVotacion=19
if(edadVotacion >=18 ){
    console.log(`puedes votar`)
}else{
    console.log("te falta "+(18-edadVotacion)+" año/s para poder votar" )

}
let etapaDeVida=edadVotacion >= 18 ?console.log("adulto"):console.log("joven") 



//Ejercicios de estructura de datos

//creaar array con 5 animales

let animales= ["leon","abeja","oveja","araña","rana"]

animales.unshift("zebra");
animales.push("elephant")
console.log(animales)
//eliminar el tercer elemento del array
animales.splice(3,1)
console.log(animales)
//crear un set con 5 libros
let libroSet=new Set(["el hobbit","harry potter","rayuela","manifiesto comunista","superman01"])
libroSet.add("El Hobbit")

libroSet.delete("El Hobbit")
console.log(libroSet)

//creacion de map
let newAnimales= new Set(animales)
console.log(newAnimales)

let mesesAño=new Map([
    ["1","ENERO"],
    ["2","Febrero"],
    ["3","Marzo"],
    ["4","Abril"],
    ["5","Mayo"],
    ["6","Junio"],
    ["7","Julio"],
    ["8","Agosto"]
])

mesesAño.set("Verano",["Enero","Febrero","Marzo"])

mesesAño.set("animalesSet",newAnimales)
console.log(mesesAño)

console.log("EJERCICIOS DE BUCLES")
//crear un bucle que imprima los numeros del 1 al 20

for(let i=1 ;i<=20;i++){
    console.log(`# ${i}`)

}
//bucle que sume todos los numeros del 1 al 100
let respuesta=0
for(let i=1;i<=100;i++){
    respuesta *= i

}
console.log(respuesta)

//imprimir todos lpos numeros pares entre 1 y 50

for(let i=1;i<=50;i++){
    let pares= i%2
    if(pares==0){
        console.log(i)
    }//se puede hacer este codigo de forma mas eficiente
}

let arrayNombre=["dennison","ariel","maria"]
for(let i=0;i<arrayNombre.length;i++){
    console.log(arrayNombre[i])
    //para imprimir lo que hay en el array se llama al array y se llama al indice [i]

}

let stringg="Dennison"
let vocales="aAeEiIoOuU"
let contador=0
for(let i=0;i<stringg.length;i++){
    
    if(vocales.includes(stringg[i])){
        contador++

    }
}
console.log(contador)


for(let i=1;i<=10;i++){
    let tabla= i*5    
    console.log(`Tabla del 5 es : 5 * ${i} = ${tabla} `)

}

//invertir una cadena de texto 


let cadena = "Hola como estas hace tiempo no se de ti";
let invertida = "";
for(let i = cadena.length - 1; i >= 0; i--) {
    invertida += cadena[i];
}
console.log(invertida);


console.log("----------Funciones Ejercicios--------")

//crear funcion que reciba dos numeros y devuelva la suma

function sumaNumeros(a=0,b=0){
    console.log(a+b);
}
sumaNumeros(20+2)
//crear funcionque reciba un array y devuelva el mayor

function devolverMayor(array=[]){
   mayor=array[0]
    for(i=0;i<array.length;i++){
        if(array[i]>mayor){
            mayor=array[i]
             
        }
       
    }
    console.log("el mayor es" + mayor)
   
}

devolverMayor([30,1,27,3,4])

function devolverNumVOcales(cadena){
    vocales="aAeEiIoOuU";
    contador=0;
    for(i=0;i<cadena.length;i++){
        if(vocales.includes(cadena[i])){
            contador++
        }
        
    }
    console.log(contador)
}
devolverNumVOcales("aaaaJJJJJJJJaaaa")


function devolverComun(arra1 = [], arra2 = []) {
    let arraComun = [];
    for(let i = 0; i < arra1.length; i++) {
        for(let j = 0; j < arra2.length; j++) {
            if(arra1[i] === arra2[j]) {
                arraComun.push(arra1[i]);
                break; 
            }
        }
    }
    console.log(arraComun);
    
}
devolverComun(["DEnnison","ariel","chalacan"],["ariel","maria","de la cruz"])