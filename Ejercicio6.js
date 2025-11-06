const prompt=require("promot-Sync")()

//Suma de numeros hasta 0
function sumarNumerosHastaCero() {
  let suma = 0;
  let numero;

  do {
    numero = parseint(prompt("Teclee un número (0 para finalizar):"));

    if(numero){
      console.log("Entrada inválida. Por favor, ingrese un número.");
      continue; // Vuelve al inicio del bucle sin sumar la entrada inválida
    }

    suma += numero; // Suma el número (incluso si es 0 para detectar la finalización)
  } while (numero !== 0);

  console.log("La suma de los números ingresados es:", suma);
}

sumarNumerosHastaCero();