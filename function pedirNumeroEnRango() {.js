function pedirNumeroEnRango() {
  let numero = parseInt(prompt("Teclee un número entre 1 y 5:"));

  while (numero < 1 || numero > 5 || isNaN(numero)) {
    numero = parseInt(prompt("Número inválido. Teclee un número entre 1 y 5:"));
  }

  console.log("Número válido ingresado:", numero);
}

pedirNumeroEnRango();