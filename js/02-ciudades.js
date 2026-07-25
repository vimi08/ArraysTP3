/*Crear un script que solicite al usuario mediante un prompt el nombre de ciudades
 y almacenarlas en un arreglo,
cuando el usuario selecciona cancelar se debe mostrar el arreglo generado,
luego realizar las siguientes acciones:

Mostrar la longitud del arreglo.
Mostrar en el documento web los ítems de las posiciones primera, tercera y última.
Añade en última posición la ciudad de París.
Escribe por pantalla el elemento que ocupa la segunda posición.
Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.
*/

const pantalla = document.getElementById("pantalla");

// declara el array vacío
const ciudades = [];

// pedimos ciudades al usuario hasta que  apriete cancelar
let ciudad;
while (true) {
  ciudad = prompt(
    "Introduce el nombre de una ciudad (Cancelar para terminar):",
  );
  if (ciudad === null) {
    break; // si cancela, sale del bucle
  }
  ciudades.push(ciudad);
}

// muestra el arreglo
let lista = `<h2>Arreglo de ciudades</h2>`;
lista += "<ul>";
for (let i = 0; i < ciudades.length; i++) {
  lista += `<li>Elemento ${i + 1}: ${ciudades[i]}</li>`;
}
lista += "</ul>";
pantalla.innerHTML += lista;

// muestra la longitud del arreglo
pantalla.innerHTML += `<p>El arreglo de ciudades tiene ${ciudades.length} elementos</p>`;

// muestra la primera, tercera y ultima posición
pantalla.innerHTML += `<p>Elemento 1er posición: ${ciudades[0]}</p>`;
pantalla.innerHTML += `<p>Elemento 3er posición: ${ciudades[2]}</p>`;
pantalla.innerHTML += `<p>Elemento última posición: ${ciudades[ciudades.length - 1]}</p>`;

ciudades.push("París"); // París en última posición con push
pantalla.innerHTML += `<p>Elemento última posición (añadido): ${ciudades[ciudades.length - 1]}</p>`;

// muestra el elemento en la segunda posición
pantalla.innerHTML += `<p>Elemento 2da posición: ${ciudades[1]}</p>`;

// cambia el elemento en la segunda posición por Barcelona
ciudades[1] = "Barcelona";
pantalla.innerHTML += `<p>Elemento 2da posición (modificado): ${ciudades[1]}</p>`;
