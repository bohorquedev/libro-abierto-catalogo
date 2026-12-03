const assert = require("assert");
const { burbuja, seleccion, insercion } = require("../src/basicos");
const { generarLibros } = require("../src/datos");
const { porAnio, porTitulo } = require("../src/comparadores");
const { probarEstabilidad } = require("../src/estabilidad");
const { estaOrdenado } = require("../src/laboratorio");
const { Catalogo } = require("../src/catalogo");

const numerico = (a, b) => a - b;
const anios = [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002];
const ordenados = [1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007];

const algoritmos = { burbuja, seleccion, insercion };

for (const [nombre, algoritmo] of Object.entries(algoritmos)) {
  assert.deepStrictEqual(algoritmo(anios, numerico), ordenados);
  assert.deepStrictEqual(algoritmo(ordenados, numerico), ordenados);
  assert.deepStrictEqual(algoritmo(ordenados.slice().reverse(), numerico), ordenados);
  assert.deepStrictEqual(algoritmo([], numerico), []);
  assert.deepStrictEqual(algoritmo([5], numerico), [5]);
  assert.deepStrictEqual(algoritmo([3, 1, 3, 1], numerico), [1, 1, 3, 3]);
  assert.deepStrictEqual(anios, [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]);
  const libros = generarLibros(500);
  assert.ok(estaOrdenado(algoritmo(libros, porAnio), porAnio));
  assert.ok(estaOrdenado(algoritmo(libros, porTitulo), porTitulo));
  console.log(`OK - ${nombre}: ordena años y libros, casos borde y no modifica el original`);
}

const libros = generarLibros(2000);
const esperado = { burbuja: true, seleccion: false, insercion: true };
for (const [nombre, algoritmo] of Object.entries(algoritmos)) {
  const resultado = probarEstabilidad(algoritmo, porAnio, libros);
  assert.strictEqual(resultado.estable, esperado[nombre]);
  console.log(`OK - estabilidad de ${nombre}: ${resultado.estable ? "estable" : "no estable"} (${resultado.violaciones} violaciones)`);
}

const catalogo = new Catalogo(generarLibros(1000));
const muestra = catalogo.libros[123];
assert.strictEqual(catalogo.buscarPorIsbn(muestra.isbn), muestra);
assert.strictEqual(catalogo.buscarPorIsbn("0000000000000"), null);
assert.ok(catalogo.buscarPorTitulo(muestra.titulo.toUpperCase()).includes(muestra));
assert.ok(catalogo.buscarPorAutor(muestra.autor).includes(muestra));
assert.deepStrictEqual(catalogo.buscarPorTitulo("Libro que no existe"), []);
console.log("OK - Catalogo: consultas por ISBN, título y autor");
