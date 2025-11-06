Const prompt=require("prompt-Sync")();

//evaluar solicitud
function evaluarSolicitud(edad, nota, sexo) {
    let nota =parseint(prompt("ingresa la nota;"))
    let edad = parseint(prompt("ingresa la edad;"))
    let sexo =prompt("ingresa el sexo(m/f)i");
   if (nota >= 5 && edad >= 18) {
     if (sexo === 'M') {
       console.log("POSIBLE");
     } else if (sexo === 'F') {
       console.log("ACEPTADA");
     } else {
       console.log("NO ACEPTADA"); // En caso de que el sexo no sea ni 'M' ni 'F'
     }
   } else {
     console.log("NO ACEPTADA");
   }
 }