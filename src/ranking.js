const { mergeSort } = require("./mergeSort");
const { porPrestamosDesc } = require("./comparadores");

function topPrestados(libros, k, comparar = porPrestamosDesc) {
  const cantidad = Math.max(0, Math.min(k, libros.length));
  return mergeSort(libros, comparar).slice(0, cantidad);
}

function topPrestadosSeleccion(libros, k, comparar = porPrestamosDesc) {
  const copia = libros.slice();
  const cantidad = Math.max(0, Math.min(k, copia.length));
  for (let i = 0; i < cantidad; i++) {
    let mayor = i;
    for (let j = i + 1; j < copia.length; j++) {
      if (comparar(copia[j], copia[mayor]) < 0) {
        mayor = j;
      }
    }
    const auxiliar = copia[i];
    copia[i] = copia[mayor];
    copia[mayor] = auxiliar;
  }
  return copia.slice(0, cantidad);
}

module.exports = { topPrestados, topPrestadosSeleccion };
