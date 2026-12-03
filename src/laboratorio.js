const { generarLibros } = require("./datos");
const { porAnio, contador } = require("./comparadores");
const { burbuja, seleccion, insercion } = require("./basicos");
const { mergeSort } = require("./mergeSort");
const { quickSort, quickSortAleatorio } = require("./quickSort");

function estaOrdenado(arreglo, comparar) {
  for (let i = 1; i < arreglo.length; i++) {
    if (comparar(arreglo[i - 1], arreglo[i]) > 0) {
      return false;
    }
  }
  return true;
}

function medir(algoritmo, libros, comparar) {
  const inicio = performance.now();
  const resultado = algoritmo(libros, comparar);
  const milisegundos = performance.now() - inicio;
  const conteo = contador(comparar);
  algoritmo(libros, conteo);
  const correcto = resultado.length === libros.length && estaOrdenado(resultado, comparar);
  return { milisegundos, comparaciones: conteo.comparaciones, correcto };
}

const algoritmos = [
  { nombre: "Burbuja", funcion: burbuja },
  { nombre: "Selección", funcion: seleccion },
  { nombre: "Inserción", funcion: insercion },
  { nombre: "Merge Sort", funcion: mergeSort },
  { nombre: "Quick Sort (último)", funcion: quickSort },
  { nombre: "Quick Sort (aleat.)", funcion: quickSortAleatorio },
];

function ejecutar() {
  const libros = generarLibros(4000);
  console.log(`Laboratorio con ${libros.length} libros aleatorios, ordenados por año`);
  for (const algoritmo of algoritmos) {
    const resultado = medir(algoritmo.funcion, libros, porAnio);
    console.log(
      `${algoritmo.nombre.padEnd(20)} ${resultado.milisegundos.toFixed(1).padStart(9)} ms  ${String(resultado.comparaciones).padStart(10)} comparaciones  orden ${resultado.correcto ? "OK" : "FALLA"}`
    );
  }
}

if (require.main === module) {
  ejecutar();
}

module.exports = { estaOrdenado, medir };
