//Escribir el código de una función a la que se pasa
// como parámetro un número entero y devuelve como resultado
// una cadena de texto que indica si el número es par o impar.
// Mostrar por pantalla el resultado devuelto por la función.

const pantalla = document.getElementById("pantalla");

// recibe un número y devuelve si es par o impar
const esParOImpar = (numero) => {
  if (numero % 2 === 0) {
    return `El número ${numero} es par`;
  } else {
    return `El número ${numero} es impar`;
  }
};

//se pide el num
const numeroIngresado = parseInt(prompt("Ingresá un número entero:"));

const resultado = esParOImpar(numeroIngresado);
console.log(resultado);
pantalla.innerHTML += `<p>${resultado}</p>`;
