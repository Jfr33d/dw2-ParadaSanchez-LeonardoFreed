const estudiante = {
  nombre: "Leonardo Freed",
  apellido: "Parada Sanchez",
  materia: "Diseño Web II"
};

const tecnologias = ["HTML", "CSS"];
const herramientas = ["JavaScript", "Git"];

const obtenerNombreCompleto = (persona) => {
  return `${persona.nombre} ${persona.apellido}`; 
};

const unirListas = (lista1, lista2) => {
  return [...lista1, ...lista2];
};

const { nombre, apellido, materia } = estudiante;

let contador = 0;

const nombreCompleto = obtenerNombreCompleto(estudiante);
const listaCompleta = unirListas(tecnologias, herramientas);

console.log("=== ACTIVIDAD 01: JAVASCRIPT ES6+ ===");
console.log(`Estudiante: ${nombreCompleto}`);
console.log(`Materia: ${materia}`);
console.log(`Nombre obtenido con destructuring: ${nombre}`);
console.log(`Apellido obtenido con destructuring: ${apellido}`);
console.log("Lista combinada de tecnologías y herramientas:");

for (const elemento of listaCompleta) {
  contador++;
  console.log(`${contador}. ${elemento}`);
}

console.log(`Total de elementos: ${listaCompleta.length}`);