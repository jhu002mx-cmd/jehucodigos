function calcularCostosDelViaje(numeroAlumnos) {
   let costoPorAlumno;
   let pagoTotalCompañia;
   if (numeroAlumnos >= 100) {
     costoPorAlumno = 65;
     pagoTotalCompañia = numeroAlumnos * costoPorAlumno;
   } else if (numeroAlumnos >= 50 && numeroAlumnos <= 99) {
     costoPorAlumno = 70;
     pagoTotalCompañia = numeroAlumnos * costoPorAlumno;
   } else if (numeroAlumnos >= 30 && numeroAlumnos <= 49) {
     costoPorAlumno = 95;
     pagoTotalCompañia = numeroAlumnos * costoPorAlumno;
   } else {
     costoPorAlumno = 4000 / numeroAlumnos; // Costo por alumno se calcula dividiendo el costo total entre el número de alumnos
     pagoTotalCompañia = 4000; // Costo fijo de la renta del autobús
   }
   return {
     costoPorAlumno: costoPorAlumno,
     pagoTotalCompañia: pagoTotalCompañia
   };
 }