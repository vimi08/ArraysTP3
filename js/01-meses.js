//Crear un array llamado meses y que almacene el nombre de los doce meses del año. 
//Mostrar por pantalla en forma de lista los doce nombres del arreglo.

const pantalla = document.getElementById("pantalla");

// declara el array con los meses
const meses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

// Función para mostrar los meses en formato lista
const mostrarMeses = () => {
  let lista = `<h2>Lista de Meses</h2>`;
  lista += "<ul>";
  for (let i = 0; i < meses.length; i++) {
    lista += `<li>${meses[i]}</li>`;
  }
  lista += "</ul>";

  console.log(lista); 
  pantalla.innerHTML += lista; 
};

// Llama a la función
mostrarMeses();
