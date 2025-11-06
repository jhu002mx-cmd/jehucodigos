//libreria para usar los comandos de la consola 
const prompt=require("prompt-Sync")();

//funcion de inicio de operaciones
function calificacion(){
    let cal=parseint(prompt("ingresa la calificacion: "));
    let respuesta = cal > 6 ? "aprobado" : "reprobado";
    console.log(`la calificacion es ${cal} y esta ${respuesta}`); 
}

calificacion();