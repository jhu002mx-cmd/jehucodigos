function contarParesHastaImpar() {
  let cantidadPares = 0;
  let numero;

  do {
    numero = parseInt(prompt("Teclee un número par (impar para finalizar):"));

    if (isNaN(numero)) {
      alert("Entrada inválida. Por favor, ingrese un número.");
      continue; // Vuelve al inicio del bucle si no es un número
    }

    if (numero % 2 === 0) {
      cantidadPares++;
    } else {
      break; // Sale del bucle si es impar
    }
  } while (true); // Bucle infinito (se rompe con 'break')

  console.log("Cantidad de números pares ingresados:", cantidadPares);
}

contarParesHastaImpar();