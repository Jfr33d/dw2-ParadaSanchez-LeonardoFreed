# Actividad 01 · JavaScript moderno ES6+

**Estudiante:** Parada Sanchez 
**Repositorio:** https://github.com/Jfr33d/dw2-ParadaSanchez-LeonardoFreed.git

## Checklist
- [ ] Repositorio público `dw2-ParadaSanchez-Leonardo Freed` 
- [x] `const` / `let`
- [x] 2 o más arrow functions
- [x] Template literals
- [x] Destructuring de un objeto
- [x] Spread para unir dos arrays

## Código principal

```js

const estudiante = {
  nombre: "Tu nombre",
  apellido: "Tu apellido",
  materia: "Desarrollo Web II"
};

const tecnologias = ["HTML", "CSS"];
const herramientas = ["JavaScript", "Git"];

const obtenerNombreCompleto = (persona) => {
  return `${persona.nombre} ${persona.apellido}`;
};

const unirListas = (lista1, lista2) => {
  return [...lista1, ...lista2];
};
.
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
```

## Captura

![Captura de los resultados en la consola](![alt text](image.png))

## Explicación 

Mi código guarda los datos del estudiante en un objeto y crea dos listas de tecnologías y herramientas. Utiliza dos funciones flecha: una para obtener el nombre completo y otra para unir los arrays con spread. También aplica destructuring para extraer datos del objeto y template literals para construir mensajes. Finalmente, muestra los resultados en la consola del navegador.
