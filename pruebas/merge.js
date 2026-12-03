const assert = require("assert");
const { mezclar, mergeSort } = require("../src/mergeSort");
const { generarLibros } = require("../src/datos");
const { porAnio, porTitulo, porPrestamosDesc, contador } = require("../src/comparadores");
const { probarEstabilidad } = require("../src/estabilidad");
const { estaOrdenado } = require("../src/laboratorio");

const numerico = (a, b) => a - b;

assert.deepStrictEqual(mezclar([1924, 1988, 2004], [1967, 1999, 2007, 2010], numerico), [1924, 1967, 1988, 1999, 2004, 2007, 2010]);
assert.deepStrictEqual(mezclar([], [1967, 1999], numerico), [1967, 1999]);
assert.deepStrictEqual(mezclar([1967, 1999], [], numerico), [1967, 1999]);
assert.deepStrictEqual(mezclar([], [], numerico), []);
assert.deepStrictEqual(mezclar([2000, 2000], [2000], numerico), [2000, 2000, 2000]);
console.log("OK - mezclar: listas de años, una lista vacía, ambas vacías y valores repetidos");

const anios = [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002];
assert.deepStrictEqual(mergeSort(anios, numerico), [1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007]);
assert.deepStrictEqual(anios, [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]);
assert.deepStrictEqual(mergeSort([], numerico), []);
assert.deepStrictEqual(mergeSort([7], numerico), [7]);
assert.deepStrictEqual(mergeSort([5, 4, 3, 2, 1], numerico), [1, 2, 3, 4, 5]);
assert.deepStrictEqual(mergeSort([3, 1, 3, 1], numerico), [1, 1, 3, 3]);
assert.deepStrictEqual(mergeSort([1, 2, 3, 4, 5], (a, b) => b - a), [5, 4, 3, 2, 1]);
console.log("OK - mergeSort: años, vacío, un elemento, invertido, repetidos y comparador invertido");

const libros = generarLibros(2000);
assert.ok(estaOrdenado(mergeSort(libros, porAnio), porAnio));
assert.ok(estaOrdenado(mergeSort(libros, porTitulo), porTitulo));
assert.ok(estaOrdenado(mergeSort(libros, porPrestamosDesc), porPrestamosDesc));
console.log("OK - mergeSort funciona con los comparadores porAnio, porTitulo y porPrestamosDesc");

console.log("\nComparaciones de Merge Sort con libros aleatorios ordenados por año");
for (const n of [1000, 10000, 100000]) {
  const conteo = contador(porAnio);
  const resultado = mergeSort(generarLibros(n), conteo);
  const limite = n * Math.log2(n);
  assert.ok(estaOrdenado(resultado, porAnio));
  assert.ok(conteo.comparaciones < limite);
  console.log(`  n = ${String(n).padStart(6)}  comparaciones = ${String(conteo.comparaciones).padStart(8)}  n·log2(n) = ${Math.round(limite).toString().padStart(8)}  razón = ${(conteo.comparaciones / limite).toFixed(3)}`);
}
console.log("OK - las comparaciones medidas quedan por debajo de n·log2(n)");

const estabilidad = probarEstabilidad(mergeSort, porAnio, generarLibros(2000));
assert.strictEqual(estabilidad.estable, true);
console.log(`OK - estabilidad de Merge Sort: estable (${estabilidad.violaciones} violaciones)`);
