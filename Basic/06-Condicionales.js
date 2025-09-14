//los condicionales s usan igual que en cualquier otro lenguaje de programacion
//condicional if
let edad=18
if(edad<18){
    console.log("no eres mayor de edad :(")
}else{
    console.log("si eres mayor de edad :)")
}
//si queremos meter mas condiciones se usa el else if

if(edad <18){
    console.log("no eres mayor de edad")
}else if(edad == 18){
    console.log("recien tienes 18°!")
}else{
    console.log("no eres mayor de edad ")
}

//switch
//esto se usa para no abusar del if
let dia=4
let imprimirDia

switch(dia){
    case 0:
        imprimirDia="Lunes"
        break
    case 1:
        imprimirDia="Martes"
        break
    case 2:
        imprimirDia="Miercoles"
        break 
    default:
        imprimirDia="ingresaste un dia inexistente"
  }
console.log(imprimirDia)