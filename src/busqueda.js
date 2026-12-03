function busquedaLineal(arreglo, condicion) {
  for (let i = 0; i < arreglo.length; i++) {
    if (condicion(arreglo[i])) {
      return i;
    }
  }
  return -1;
}

function busquedaBinaria(ordenado, clave, obtenerClave) {
  let inicio = 0;
  let fin = ordenado.length - 1;
  while (inicio <= fin) {
    const medio = Math.floor((inicio + fin) / 2);
    const actual = obtenerClave(ordenado[medio]);
    if (actual === clave) {
      return medio;
    }
    if (actual < clave) {
      inicio = medio + 1;
    } else {
      fin = medio - 1;
    }
  }
  return -1;
}

module.exports = { busquedaLineal, busquedaBinaria };
