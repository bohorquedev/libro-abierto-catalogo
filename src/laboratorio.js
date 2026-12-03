const { generarLibros } = require("./datos");
const { porAnio, contador } = require("./comparadores");
const { burbuja, seleccion, insercion } = require("./basicos");
const { mergeSort } = require("./mergeSort");
const { quickSort, quickSortAleatorio } = require("./quickSort");

const REPETICIONES = 3;
const TAMANIOS = [1000, 10000, 100000];
const LIMITE_BASICOS = 10000;

function estaOrdenado(arreglo, comparar) {
  for (let i = 1; i < arreglo.length; i++) {
    if (comparar(arreglo[i - 1], arreglo[i]) > 0) {
      return false;
    }
  }
  return true;
}

function contieneLosMismos(resultado, original) {
  if (resultado.length !== original.length) {
    return false;
  }
  const isbns = new Set(resultado.map((libro) => libro.isbn));
  if (isbns.size !== original.length) {
    return false;
  }
  for (const libro of original) {
    if (!isbns.has(libro.isbn)) {
      return false;
    }
  }
  return true;
}

function medir(algoritmo, libros, comparar) {
  let mejor = Infinity;
  let resultado = null;
  for (let i = 0; i < REPETICIONES; i++) {
    const inicio = performance.now();
    resultado = algoritmo(libros, comparar);
    mejor = Math.min(mejor, performance.now() - inicio);
  }
  const conteo = contador(comparar);
  algoritmo(libros, conteo);
  const correcto = estaOrdenado(resultado, comparar) && contieneLosMismos(resultado, libros);
  return { milisegundos: mejor, comparaciones: conteo.comparaciones, correcto };
}

const algoritmos = [
  { nombre: "Burbuja", funcion: burbuja, basico: true },
  { nombre: "Selección", funcion: seleccion, basico: true },
  { nombre: "Inserción", funcion: insercion, basico: true },
  { nombre: "Merge Sort", funcion: mergeSort, basico: false },
  { nombre: "Quick Sort (último)", funcion: quickSort, basico: false },
  { nombre: "Quick Sort (aleat.)", funcion: quickSortAleatorio, basico: false },
];

function ejecutar() {
  let fallas = 0;
  console.log(`Laboratorio: libros aleatorios ordenados por año, mejor tiempo de ${REPETICIONES} repeticiones`);
  console.log(`Los algoritmos básicos se prueban solo hasta ${LIMITE_BASICOS} libros`);
  for (const cantidad of TAMANIOS) {
    const libros = generarLibros(cantidad);
    console.log(`\n--- ${cantidad} libros ---`);
    for (const algoritmo of algoritmos) {
      if (algoritmo.basico && cantidad > LIMITE_BASICOS) {
        continue;
      }
      const resultado = medir(algoritmo.funcion, libros, porAnio);
      if (!resultado.correcto) {
        fallas++;
      }
      console.log(
        `${algoritmo.nombre.padEnd(20)} ${resultado.milisegundos.toFixed(1).padStart(9)} ms  ${String(resultado.comparaciones).padStart(10)} comparaciones  orden ${resultado.correcto ? "OK" : "FALLA"}`
      );
    }
  }
  console.log(fallas === 0 ? "\nVerificación: todos los algoritmos ordenaron correctamente" : `\nVerificación: ${fallas} resultado(s) con FALLA`);
  if (fallas > 0) {
    process.exitCode = 1;
  }
}

if (require.main === module) {
  ejecutar();
}

module.exports = { estaOrdenado, contieneLosMismos, medir };
