/*
    existen distintos tipos de operadores :
    Aritmeticos
    Asignacion
    Comparacion
    Logicos
*/

//Aritmeticos

let a =5
let b=6
console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)
console.log(a%b) //modulo o residuo
console.log(a**b) //potencia

//Asignacion
let a1=10 //el = es el simbolo de asignacion
console.log(a1)
a1+=5 //lo que hace el += es sumar el nuevo valor a la variable a1
console.log(a1)
a1-=3 //lo que hace el -= es restar el nuevo valor a la variable a1
console.log(a1)
a1*=2 //lo que hace el *= es multiplicar el nuevo valor a la variable a1
console.log(a1)
a1/=4 //lo que hace el /= es dividir el nuevo valor a la variable a1
console.log(a1)
a1%=3 //lo que hace el %= es obtener el residuo del nuevo valor a la variable a1
console.log(a1)
a1**=3 //lo que hace el **= es elevar a la potencia del nuevo valor a la variable a1
console.log(a1)

//Comparacion
//la respuesta que se da en consola con esto es true o false
console.log(a==b) //igual que aqui se verifica el valor
console.log(a===b) //aqui se verifica si el valor y el tipo de dato son iguales
console-log(a<b) //menor que
console.log(a>b) //mayor que
console.log(a<=b) //menor o igual que
console.log(a>=b) //mayor o igual que
console.log(a!=b) //diferente que
console.log(a!==b) //diferente en valor y tipo de dato

//Logicos
//aqui se dividen en and, or y not
console.log(a<b &&a==b)
/*
    AND se representa con &&
    se debe cumplir ambas condiciones para que la respuesta sea true
*/

console.log(a<b || a==b)
/*
    OR se representa con ||
    con que se cumpla una de las condiciones la respuesta sera true
*/

console.log(!(a==b))
/*
    NOT se representa con !
    lo que hace es negar la condicion
    es decir cambia la respuesta que da 
    ya sea de true a false o de false a true
*/

//Operador ternario
let edad=18
let resultado=edad>=18 ? "es mayor de edad" : "es menor de edad"
console.log(resultado)
/*
    el operador ternario es una forma corta de hacer un if else
    se compone de 3 partes
    la condicion a evaluar
    el valor si es true
    el valor si es false
*/