//objetos

//creacion de objetos
let Persona={
    nombre:"Dennison",
    edad:23,
    Carrera:"Software",
    Estado:"Jugando Silksong"
}


//acceso a las propiedades

console.log(Persona.Estado)

//para editar simplemente se hace como iniciar las variables
Persona.Carrera="Ingenieria en Software"
console.log(Persona)

//para eliminar una propieadad se usa delete
delete Persona.edad
console.log(Persona)

//para agregar solo se crea la variable

Persona.EdadAg=23
console.log(Persona)

//para agregar objetos co metodos

let Pajaro={
    nombre:"pinguino",
    nadar:function(){
        console.log("toy nadando")
    },
    Especie:{
        nombre:"pajaro no vuela",
        ubicacion:"polo norte o sur"

    }
}

Pajaro.nadar();//simplemente se llama a la clave de la func y se agrega ()
console.log(Pajaro.Especie)
//se puede anidar objetos

//las listas y objetos se puedes desestructurar
//cada elemento se puede hacer una variable especifica