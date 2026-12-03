function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function claveTitulo(libro) {
  return libro.tituloNormalizado !== undefined ? libro.tituloNormalizado : normalizar(libro.titulo);
}

function compararTextos(a, b) {
  if (a < b) {
    return -1;
  }
  if (a > b) {
    return 1;
  }
  return 0;
}

function porAnio(a, b) {
  return a.anio - b.anio;
}

function porPrestamosDesc(a, b) {
  return b.prestamos - a.prestamos;
}

function porTitulo(a, b) {
  return compararTextos(claveTitulo(a), claveTitulo(b));
}

function porIsbn(a, b) {
  return compararTextos(a.isbn, b.isbn);
}

function contador(comparar) {
  const envuelto = (a, b) => {
    envuelto.comparaciones++;
    return comparar(a, b);
  };
  envuelto.comparaciones = 0;
  return envuelto;
}

module.exports = {
  normalizar,
  claveTitulo,
  compararTextos,
  porAnio,
  porPrestamosDesc,
  porTitulo,
  porIsbn,
  contador,
};
