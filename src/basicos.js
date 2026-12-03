function burbuja(arreglo, comparar) {
  const copia = arreglo.slice();
  for (let i = 0; i < copia.length - 1; i++) {
    let huboIntercambio = false;
    for (let j = 0; j < copia.length - 1 - i; j++) {
      if (comparar(copia[j], copia[j + 1]) > 0) {
        const auxiliar = copia[j];
        copia[j] = copia[j + 1];
        copia[j + 1] = auxiliar;
        huboIntercambio = true;
      }
    }
    if (!huboIntercambio) {
      break;
    }
  }
  return copia;
}

function seleccion(arreglo, comparar) {
  const copia = arreglo.slice();
  for (let i = 0; i < copia.length - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < copia.length; j++) {
      if (comparar(copia[j], copia[menor]) < 0) {
        menor = j;
      }
    }
    if (menor !== i) {
      const auxiliar = copia[i];
      copia[i] = copia[menor];
      copia[menor] = auxiliar;
    }
  }
  return copia;
}

function insercion(arreglo, comparar) {
  const copia = arreglo.slice();
  for (let i = 1; i < copia.length; i++) {
    const actual = copia[i];
    let j = i - 1;
    while (j >= 0 && comparar(copia[j], actual) > 0) {
      copia[j + 1] = copia[j];
      j--;
    }
    copia[j + 1] = actual;
  }
  return copia;
}

module.exports = { burbuja, seleccion, insercion };
