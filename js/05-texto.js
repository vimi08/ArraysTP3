//Definir una función que muestre información sobre una cadena de texto 
// que se le pasa como argumento. A partir de la cadena que se le pasa, 
// la función determina si esa cadena está formada sólo por mayúsculas,
// sólo por minúsculas o por una mezcla de ambas.

const pantalla = document.getElementById("pantalla");

//funcion que analiza la cadena
const analizarCadena = (texto) => {
  if (texto === texto.toUpperCase()) {
    return `La cadena "${texto}" está formada solo por MAYÚSCULAS.`;
  } else if (texto === texto.toLowerCase()) {
    return `La cadena "${texto}" está formada solo por minúsculas.`;
  } else {
    return `La cadena "${texto}" contiene una mezcla de mayúsculas y minúsculas.`;
  }
};

// pedir una cadena al usuario
const cadenaIngresada = prompt("Ingresa una cadena de texto:");

const resultado = analizarCadena(cadenaIngresada);
console.log(resultado);
pantalla.innerHTML += `<p>${resultado}</p>`;

