function mezclar(izquierda, derecha, comparar) {
  const resultado = [];
  let i = 0;
  let j = 0;
  while (i < izquierda.length && j < derecha.length) {
    if (comparar(izquierda[i], derecha[j]) <= 0) {
      resultado.push(izquierda[i]);
      i++;
    } else {
      resultado.push(derecha[j]);
      j++;
    }
  }
  while (i < izquierda.length) {
    resultado.push(izquierda[i]);
    i++;
  }
  while (j < derecha.length) {
    resultado.push(derecha[j]);
    j++;
  }
  return resultado;
}

function mergeSort(arreglo, comparar) {
  if (arreglo.length <= 1) {
    return arreglo.slice();
  }
  const medio = Math.floor(arreglo.length / 2);
  const izquierda = mergeSort(arreglo.slice(0, medio), comparar);
  const derecha = mergeSort(arreglo.slice(medio), comparar);
  return mezclar(izquierda, derecha, comparar);
}

module.exports = { mezclar, mergeSort };
