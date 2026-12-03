const assert = require("assert");
const { particion, quickSort, quickSortAleatorio } = require("../src/quickSort");
const { mergeSort } = require("../src/mergeSort");
const { generarLibros } = require("../src/datos");
const { porAnio, porTitulo, porIsbn, contador } = require("../src/comparadores");
const { probarEstabilidad } = require("../src/estabilidad");
const { estaOrdenado } = require("../src/laboratorio");

const numerico = (a, b) => a - b;

const anios = [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002];
const copia = anios.slice();
const posicion = particion(copia, 0, copia.length - 1, numerico);
assert.strictEqual(posicion, 4);
assert.deepStrictEqual(copia, [1967, 1924, 1999, 1988, 2002, 2007, 2006, 2004]);
console.log("OK - primera partición: pivote 2002 queda en la posición 4 con los menores a la izquierda");

const versiones = { quickSort, quickSortAleatorio };

for (const [nombre, algoritmo] of Object.entries(versiones)) {
  assert.deepStrictEqual(algoritmo(anios, numerico), [1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007]);
  assert.deepStrictEqual(anios, [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]);
  assert.deepStrictEqual(algoritmo([], numerico), []);
  assert.deepStrictEqual(algoritmo([9], numerico), [9]);
  assert.deepStrictEqual(algoritmo([3, 1, 3, 1, 2], numerico), [1, 1, 2, 3, 3]);
  assert.deepStrictEqual(algoritmo([1, 2, 3], (a, b) => b - a), [3, 2, 1]);

  const aleatorios = generarLibros(2000);
  const ordenados = mergeSort(aleatorios, porIsbn);
  const invertidos = ordenados.slice().reverse();
  assert.ok(estaOrdenado(algoritmo(aleatorios, porIsbn), porIsbn));
  assert.ok(estaOrdenado(algoritmo(ordenados, porIsbn), porIsbn));
  assert.ok(estaOrdenado(algoritmo(invertidos, porIsbn), porIsbn));
  assert.ok(estaOrdenado(algoritmo(aleatorios, porAnio), porAnio));
  assert.ok(estaOrdenado(algoritmo(aleatorios, porTitulo), porTitulo));
  assert.strictEqual(algoritmo(aleatorios, porIsbn).length, aleatorios.length);
  console.log(`OK - ${nombre}: ordena datos aleatorios, ordenados e invertidos, y casos borde`);
}

function medir(algoritmo, libros) {
  const conteo = contador(porIsbn);
  const inicio = performance.now();
  try {
    algoritmo(libros, conteo);
    return { conteo: conteo.comparaciones, ms: performance.now() - inicio, error: null };
  } catch (error) {
    return { conteo: conteo.comparaciones, ms: performance.now() - inicio, error };
  }
}

const aleatorios = generarLibros(10000);
const ordenados = mergeSort(aleatorios, porIsbn);

console.log("\nCrecimiento con datos ya ordenados y pivote fijo (último elemento)");
for (const n of [1000, 2000, 4000]) {
  const datos = mergeSort(generarLibros(n), porIsbn);
  const resultado = medir(quickSort, datos);
  assert.strictEqual(resultado.error, null);
  assert.strictEqual(resultado.conteo, (n * (n - 1)) / 2);
  console.log(`  n = ${String(n).padStart(5)}  comparaciones = ${String(resultado.conteo).padStart(8)}  n(n-1)/2 = ${(n * (n - 1)) / 2}  tiempo = ${resultado.ms.toFixed(1)} ms`);
}
console.log("OK - al duplicar n las comparaciones se multiplican por 4: crecimiento cuadrático");

console.log("\nMedición con 10.000 libros");
const fijoAleatorio = medir(quickSort, aleatorios);
assert.strictEqual(fijoAleatorio.error, null);
console.log(`  Pivote fijo, aleatorios:        ${fijoAleatorio.conteo} comparaciones, ${fijoAleatorio.ms.toFixed(1)} ms`);

const fijoOrdenado = medir(quickSort, ordenados);
if (fijoOrdenado.error !== null) {
  assert.ok(fijoOrdenado.error instanceof RangeError);
  console.log(`  Pivote fijo, ya ordenados:      ${fijoOrdenado.error.name}: ${fijoOrdenado.error.message} (tras ${fijoOrdenado.conteo} comparaciones)`);
} else {
  assert.strictEqual(fijoOrdenado.conteo, (10000 * 9999) / 2);
  console.log(`  Pivote fijo, ya ordenados:      ${fijoOrdenado.conteo} comparaciones, ${fijoOrdenado.ms.toFixed(1)} ms`);
}

const aleatorioAleatorios = medir(quickSortAleatorio, aleatorios);
const aleatorioOrdenados = medir(quickSortAleatorio, ordenados);
const aleatorioInvertidos = medir(quickSortAleatorio, ordenados.slice().reverse());
for (const resultado of [aleatorioAleatorios, aleatorioOrdenados, aleatorioInvertidos]) {
  assert.strictEqual(resultado.error, null);
  assert.ok(resultado.conteo < 10000 * Math.log2(10000) * 1.5);
}
console.log(`  Pivote aleatorio, aleatorios:   ${aleatorioAleatorios.conteo} comparaciones, ${aleatorioAleatorios.ms.toFixed(1)} ms`);
console.log(`  Pivote aleatorio, ya ordenados: ${aleatorioOrdenados.conteo} comparaciones, ${aleatorioOrdenados.ms.toFixed(1)} ms`);
console.log(`  Pivote aleatorio, invertidos:   ${aleatorioInvertidos.conteo} comparaciones, ${aleatorioInvertidos.ms.toFixed(1)} ms`);
console.log("OK - el pivote aleatorio corrige el comportamiento con datos ordenados");

const libros = generarLibros(2000);
for (const [nombre, algoritmo] of Object.entries(versiones)) {
  const resultado = probarEstabilidad(algoritmo, porAnio, libros);
  assert.strictEqual(resultado.estable, false);
  console.log(`OK - estabilidad de ${nombre}: no estable (${resultado.violaciones} violaciones)`);
}
