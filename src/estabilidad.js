function probarEstabilidad(algoritmo, comparar, libros) {
  const copias = libros.map((libro, indice) => ({ ...libro, ordenOriginal: indice }));
  const ordenados = algoritmo(copias, comparar);
  let violaciones = 0;
  for (let i = 1; i < ordenados.length; i++) {
    const anterior = ordenados[i - 1];
    const actual = ordenados[i];
    if (comparar(anterior, actual) === 0 && anterior.ordenOriginal > actual.ordenOriginal) {
      violaciones++;
    }
  }
  return { estable: violaciones === 0, violaciones };
}

module.exports = { probarEstabilidad };
