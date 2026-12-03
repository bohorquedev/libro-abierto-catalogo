const { normalizar, claveTitulo } = require("./comparadores");

function primeraPosicionPrefijo(titulosOrdenados, prefijo, obtenerTitulo = (titulo) => titulo) {
  let inicio = 0;
  let fin = titulosOrdenados.length;
  while (inicio < fin) {
    const medio = Math.floor((inicio + fin) / 2);
    if (obtenerTitulo(titulosOrdenados[medio]) < prefijo) {
      inicio = medio + 1;
    } else {
      fin = medio;
    }
  }
  return inicio;
}

function autocompletar(librosOrdenadosPorTitulo, prefijo, max) {
  const clave = normalizar(prefijo);
  const sugerencias = [];
  if (clave === "" || max <= 0) {
    return sugerencias;
  }
  let posicion = primeraPosicionPrefijo(librosOrdenadosPorTitulo, clave, claveTitulo);
  while (posicion < librosOrdenadosPorTitulo.length && sugerencias.length < max) {
    const libro = librosOrdenadosPorTitulo[posicion];
    if (!claveTitulo(libro).startsWith(clave)) {
      break;
    }
    sugerencias.push(libro.titulo);
    posicion++;
  }
  return sugerencias;
}

module.exports = { primeraPosicionPrefijo, autocompletar };
