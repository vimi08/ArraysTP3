//Escriba un script que muestre la tabla de multiplicar de un número ingresado por pantalla,
//  la creación de la tabla debe ser realizada con una función y
//  mostrar solo los resultados del 1 al 10 del número elegido por el usuario.

const pantalla = document.getElementById("pantalla");

//  genera la tabla de multiplicar
const mostrarTablaMultiplicar = (numero) => {
  let tabla = `<h2>Tabla de multiplicar del ${numero}</h2>`;
  tabla += "<ul>";
  for (let i = 1; i <= 10; i++) {
    tabla += `<li>${numero} x ${i} = ${numero * i}</li>`;
  }
  tabla += "</ul>";
  return tabla;
};

// pedir el número al usuario
const numeroIngresado = parseInt(
  prompt("Ingresa un número para ver su tabla de multiplicar:"),
);

const resultado = mostrarTablaMultiplicar(numeroIngresado);
console.log(resultado);
pantalla.innerHTML += resultado;
