const assert = require("assert");
const { topPrestados, topPrestadosSeleccion } = require("../src/ranking");
const { primeraPosicionPrefijo, autocompletar } = require("../src/autocompletar");
const { mergeSort } = require("../src/mergeSort");
const { generarLibros } = require("../src/datos");
const { porPrestamosDesc, porTitulo, claveTitulo, contador, normalizar } = require("../src/comparadores");

function prestamos(libros) {
  return libros.map((libro) => libro.prestamos);
}

function mejorTiempo(funcion, repeticiones = 3) {
  let mejor = Infinity;
  for (let i = 0; i < repeticiones; i++) {
    const inicio = performance.now();
    funcion();
    mejor = Math.min(mejor, performance.now() - inicio);
  }
  return mejor;
}

const libros = generarLibros(10000);
const completo = mergeSort(libros, porPrestamosDesc);

const top10 = topPrestados(libros, 10);
assert.strictEqual(top10.length, 10);
for (let i = 1; i < top10.length; i++) {
  assert.ok(top10[i - 1].prestamos >= top10[i].prestamos);
}
assert.deepStrictEqual(top10, completo.slice(0, 10));
assert.strictEqual(libros.length, 10000);
console.log(`OK - topPrestados devuelve 10 libros de mayor a menor: ${prestamos(top10).join(", ")}`);

assert.deepStrictEqual(topPrestados(libros, 0), []);
assert.deepStrictEqual(topPrestados([], 5), []);
assert.strictEqual(topPrestados(libros.slice(0, 3), 10).length, 3);
assert.deepStrictEqual(topPrestadosSeleccion(libros, 0), []);
assert.deepStrictEqual(topPrestadosSeleccion([], 5), []);
assert.strictEqual(topPrestadosSeleccion(libros.slice(0, 3), 10).length, 3);
console.log("OK - casos borde del top: k = 0, catálogo vacío y k mayor que la cantidad de libros");

console.log("\nComparación con 10.000 libros (mejor de 3 repeticiones)");
for (const k of [10, 5, 5000]) {
  const porOrdenamiento = contador(porPrestamosDesc);
  const resultadoA = topPrestados(libros, k, porOrdenamiento);
  const porSeleccion = contador(porPrestamosDesc);
  const resultadoB = topPrestadosSeleccion(libros, k, porSeleccion);
  assert.deepStrictEqual(prestamos(resultadoA), prestamos(resultadoB));
  assert.strictEqual(resultadoA.length, k);
  const msA = mejorTiempo(() => topPrestados(libros, k));
  const msB = mejorTiempo(() => topPrestadosSeleccion(libros, k));
  console.log(`  k = ${String(k).padStart(4)}  ordenar+cortar: ${String(porOrdenamiento.comparaciones).padStart(9)} comparaciones, ${msA.toFixed(2).padStart(7)} ms   selección: ${String(porSeleccion.comparaciones).padStart(9)} comparaciones, ${msB.toFixed(2).padStart(7)} ms`);
}
console.log("OK - ambas versiones devuelven los mismos préstamos para k = 10, 5 y 5.000");

const titulos = [
  "La casa del lago", "La casa de piedra", "La carta perdida", "La campana de vidrio",
  "La caverna azul", "La cabaña", "Camino al sur", "Árbol de plata", "Árboles del sur",
  "El faro", "Las cartas del faro", "Los cuentos del río", "Ñandú y la luna", "Ángeles de papel",
].map((titulo, i) => ({ isbn: String(i), titulo, tituloNormalizado: normalizar(titulo), autor: "X", anio: 2000, prestamos: i }));
const ordenados = mergeSort(titulos, porTitulo);

const frecuente = autocompletar(ordenados, "la ca", 10);
assert.deepStrictEqual(frecuente, ["La cabaña", "La campana de vidrio", "La carta perdida", "La casa de piedra", "La casa del lago", "La caverna azul"]);
assert.deepStrictEqual(autocompletar(ordenados, "la ca", 3), ["La cabaña", "La campana de vidrio", "La carta perdida"]);
console.log("OK - prefijo frecuente \"la ca\": 6 resultados en orden alfabético y respeta max = 3");

assert.deepStrictEqual(autocompletar(ordenados, "la camp", 10), ["La campana de vidrio"]);
assert.deepStrictEqual(autocompletar(ordenados, "ÑAN", 10), ["Ñandú y la luna"]);
console.log("OK - prefijo con un solo resultado, incluso con mayúsculas y tildes");

assert.deepStrictEqual(autocompletar(ordenados, "xyz", 10), []);
assert.deepStrictEqual(autocompletar(ordenados, "la z", 10), []);
assert.deepStrictEqual(autocompletar(ordenados, "la casa del lago azul", 10), []);
assert.deepStrictEqual(autocompletar([], "la", 10), []);
console.log("OK - prefijo sin resultados: antes, en medio, más largo que el título y catálogo vacío");

assert.deepStrictEqual(autocompletar(ordenados, "", 10), []);
console.log("OK - cadena vacía: no se sugiere nada hasta que el usuario escriba");

assert.deepStrictEqual(autocompletar(ordenados, "árbol", 10), ["Árbol de plata", "Árboles del sur"]);
assert.deepStrictEqual(autocompletar(ordenados, "ARBOL", 10), ["Árbol de plata", "Árboles del sur"]);
assert.deepStrictEqual(autocompletar(ordenados, "la cabaña", 10), ["La cabaña"]);
assert.deepStrictEqual(autocompletar(ordenados, "la", 0), []);
assert.strictEqual(primeraPosicionPrefijo(["b", "d", "f"], "a"), 0);
assert.strictEqual(primeraPosicionPrefijo(["b", "d", "f"], "d"), 1);
assert.strictEqual(primeraPosicionPrefijo(["b", "d", "f"], "e"), 2);
assert.strictEqual(primeraPosicionPrefijo(["b", "d", "f"], "z"), 3);
assert.strictEqual(primeraPosicionPrefijo([], "a"), 0);
assert.strictEqual(primeraPosicionPrefijo(["b", "d", "d", "d", "f"], "d"), 1);
console.log("OK - tildes y mayúsculas indistintas, título completo como prefijo, max = 0 y límite inferior");

const grande = mergeSort(generarLibros(100000), porTitulo);
for (const prefijo of ["la ca", "el ", "un", "la casa del", "la cx", "los", "e"]) {
  const esperado = [];
  const clave = normalizar(prefijo);
  for (const libro of grande) {
    if (claveTitulo(libro).startsWith(clave)) {
      esperado.push(libro.titulo);
      if (esperado.length === 10) {
        break;
      }
    }
  }
  assert.deepStrictEqual(autocompletar(grande, prefijo, 10), esperado);
}
console.log("OK - con 100.000 libros el autocompletar coincide con una búsqueda completa de referencia");

let accesos = 0;
const vigilado = new Proxy(grande, {
  get(destino, propiedad) {
    if (typeof propiedad === "string" && /^\d+$/.test(propiedad)) {
      accesos++;
    }
    return destino[propiedad];
  },
});
const sugerencias = autocompletar(vigilado, "la ca", 10);
assert.strictEqual(sugerencias.length, 10);
assert.ok(accesos <= Math.ceil(Math.log2(grande.length + 1)) + 10 + 1);
console.log(`OK - con 100.000 libros y max = 10 solo se leyeron ${accesos} posiciones del catálogo (log2(100.000) ≈ 17 más 10 resultados)`);
