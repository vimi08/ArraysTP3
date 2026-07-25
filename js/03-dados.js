//Escribir un script que simule el lanzamiento de dos dados.
// Hacer uso de la función Math.random para obtener
// números aleatorios entre 1 y 6 para cada uno de los lanzamientos de los dados.
//  Sumar el resultado de lanzar dos dados y
//  anotar en un array el número de apariciones de dicha suma,
//  repitiendo 50 veces esta operación.

const pantalla = document.getElementById("pantalla");
const apariciones = new Array(13).fill(0);

// simulamos 50 lanzamientos
for (let i = 0; i < 50; i++) {
  const dado1 = Math.floor(Math.random() * 6) + 1; // núm entre 1 y 6
  const dado2 = Math.floor(Math.random() * 6) + 1;
  const suma = dado1 + dado2;
  apariciones[suma]++; // contamos la aparición de esa suma
}

// tabla
let tabla = `<h2>Resultados de  los 50 lanzamientos🎲</h2>`;
tabla += `<table class="table table-bordered">
            <thead>
              <tr>
                <th>Suma 🎲🎲</th>
                <th>Apariciones</th>
              </tr>
            </thead>
            <tbody>`;
for (let suma = 2; suma <= 12; suma++) {
  tabla += `<tr>
              <td>${suma}</td>
              <td>${apariciones[suma]}</td>
            </tr>`;
}
tabla += `</tbody></table>`;

console.log(tabla);
pantalla.innerHTML += tabla;
