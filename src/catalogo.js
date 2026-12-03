const { generarLibros } = require("./datos");
const { busquedaBinaria } = require("./busqueda");
const { mergeSort } = require("./mergeSort");
const { normalizar, claveTitulo, porIsbn, porTitulo, porAnio } = require("./comparadores");
const { topPrestados } = require("./ranking");
const { primeraPosicionPrefijo, autocompletar } = require("./autocompletar");

class Catalogo {
  constructor(libros) {
    this.libros = libros;
    this.copiaPorIsbn = mergeSort(libros, porIsbn);
    this.copiaPorTitulo = mergeSort(libros, porTitulo);
  }

  buscarPorIsbn(isbn) {
    const posicion = busquedaBinaria(this.copiaPorIsbn, isbn, (libro) => libro.isbn);
    return posicion === -1 ? null : this.copiaPorIsbn[posicion];
  }

  buscarPorTitulo(titulo) {
    const clave = normalizar(titulo);
    const resultados = [];
    let posicion = primeraPosicionPrefijo(this.copiaPorTitulo, clave, claveTitulo);
    while (posicion < this.copiaPorTitulo.length && claveTitulo(this.copiaPorTitulo[posicion]) === clave) {
      resultados.push(this.copiaPorTitulo[posicion]);
      posicion++;
    }
    return resultados;
  }

  buscarPorAutor(autor) {
    const clave = normalizar(autor);
    return this.libros.filter((libro) => normalizar(libro.autor) === clave);
  }

  masPrestados(k) {
    return topPrestados(this.libros, k);
  }

  sugerir(prefijo, max) {
    return autocompletar(this.copiaPorTitulo, prefijo, max);
  }

  ordenarPorAnio(libros) {
    return mergeSort(libros, porAnio);
  }
}

function mostrar(libro) {
  return `${libro.isbn} | ${libro.titulo} | ${libro.autor} | ${libro.anio} | ${libro.prestamos} préstamos`;
}

function titulo(texto) {
  console.log(`\n=== ${texto} ===`);
}

function demostracion() {
  const cantidad = 100000;
  const libros = generarLibros(cantidad);
  const inicio = performance.now();
  const catalogo = new Catalogo(libros);
  const preparacion = performance.now() - inicio;
  console.log(`Catálogo con ${cantidad} libros. Copias ordenadas por ISBN y por título con Merge Sort en ${preparacion.toFixed(0)} ms`);

  const ejemplo = libros[2024];

  titulo("Consulta por ISBN (búsqueda binaria)");
  console.log(`ISBN ${ejemplo.isbn}: ${mostrar(catalogo.buscarPorIsbn(ejemplo.isbn))}`);
  console.log(`ISBN 0000000000000: ${catalogo.buscarPorIsbn("0000000000000")}`);

  titulo("Consulta por título");
  const porTituloEjemplo = catalogo.buscarPorTitulo(ejemplo.titulo.toUpperCase());
  console.log(`"${ejemplo.titulo.toUpperCase()}": ${porTituloEjemplo.length} resultado(s)`);
  for (const libro of porTituloEjemplo.slice(0, 3)) {
    console.log(`  ${mostrar(libro)}`);
  }

  titulo("Consulta por autor");
  const deAutor = catalogo.buscarPorAutor(ejemplo.autor);
  console.log(`"${ejemplo.autor}": ${deAutor.length} libro(s), primeros 3`);
  for (const libro of deAutor.slice(0, 3)) {
    console.log(`  ${mostrar(libro)}`);
  }

  titulo("Los 10 libros más prestados");
  catalogo.masPrestados(10).forEach((libro, i) => {
    console.log(`${String(i + 1).padStart(2)}. ${libro.prestamos} préstamos | ${libro.titulo} | ${libro.autor}`);
  });

  titulo("Autocompletar");
  for (const prefijo of ["la ca", "el es", "LA M"]) {
    console.log(`"${prefijo}":`);
    for (const sugerencia of catalogo.sugerir(prefijo, 5)) {
      console.log(`  ${sugerencia}`);
    }
  }

  titulo(`Exhibición: obras de ${ejemplo.autor} ordenadas por año`);
  for (const libro of catalogo.ordenarPorAnio(deAutor).slice(0, 8)) {
    console.log(`  ${libro.anio} | ${libro.titulo}`);
  }
}

if (require.main === module) {
  demostracion();
}

module.exports = { Catalogo, mostrar };
