function intercambiar(arreglo, i, j) {
  const auxiliar = arreglo[i];
  arreglo[i] = arreglo[j];
  arreglo[j] = auxiliar;
}

function particion(arreglo, inicio, fin, comparar) {
  const pivote = arreglo[fin];
  let frontera = inicio - 1;
  for (let j = inicio; j < fin; j++) {
    if (comparar(arreglo[j], pivote) < 0) {
      frontera++;
      intercambiar(arreglo, frontera, j);
    }
  }
  intercambiar(arreglo, frontera + 1, fin);
  return frontera + 1;
}

function prepararPivoteUltimo() {}

function prepararPivoteAleatorio(arreglo, inicio, fin) {
  const indice = inicio + Math.floor(Math.random() * (fin - inicio + 1));
  intercambiar(arreglo, indice, fin);
}

function ordenarRango(arreglo, inicio, fin, comparar, prepararPivote) {
  if (inicio >= fin) {
    return;
  }
  prepararPivote(arreglo, inicio, fin);
  const posicion = particion(arreglo, inicio, fin, comparar);
  ordenarRango(arreglo, inicio, posicion - 1, comparar, prepararPivote);
  ordenarRango(arreglo, posicion + 1, fin, comparar, prepararPivote);
}

function quickSort(arreglo, comparar) {
  const copia = arreglo.slice();
  ordenarRango(copia, 0, copia.length - 1, comparar, prepararPivoteUltimo);
  return copia;
}

function quickSortAleatorio(arreglo, comparar) {
  const copia = arreglo.slice();
  ordenarRango(copia, 0, copia.length - 1, comparar, prepararPivoteAleatorio);
  return copia;
}

module.exports = { particion, quickSort, quickSortAleatorio };
