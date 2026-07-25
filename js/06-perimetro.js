/*Solicitar por pantalla al usuario ingresar el valor de los lados de un rectángulo, 
luego crear una función para calcular su perímetro y mostrarlo por pantalla.
La fórmula del perímetro  es p = 2*(a +b)
Ejemplo:
Input:
lado A = 24
lado B = 5
Output: 58*/

const pantalla = document.getElementById("pantalla");

//para calcular el perímetro
const calcularPerimetro = (a, b) => {
  return 2 * (a + b);
};

// pedir los lados al usuario
const ladoA = parseFloat(prompt("Ingresá el valor del lado A:"));
const ladoB = parseFloat(prompt("Ingresá el valor del lado B:"));

// calcular perimetro
const perimetro = calcularPerimetro(ladoA, ladoB);

console.log(`El perímetro del rectángulo es: ${perimetro}`);
pantalla.innerHTML += `<p>El perímetro del rectángulo con lados ${ladoA} y ${ladoB} es : ${perimetro}</p>`;
