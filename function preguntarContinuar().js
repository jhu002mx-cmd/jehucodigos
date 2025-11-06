function preguntarContinuar() {
  let respuesta = prompt("¿Desea continuar? (Pulse 'n' para finalizar)");

  while (respuesta.toLowerCase() !== 'n') {
    respuesta = prompt("¿Desea continuar? (Pulse 'n' para finalizar)");
  }

  console.log("Programa finalizado.");
}

preguntarContinuar();