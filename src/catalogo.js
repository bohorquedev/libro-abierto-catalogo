const { generarLibros } = require("./datos");
const { busquedaLineal, busquedaBinaria } = require("./busqueda");
const { normalizar, claveTitulo, porIsbn, porAnio } = require("./comparadores");

class Catalogo {
  constructor(libros) {
    this.libros = libros;
    this.copiaPorIsbn = libros.slice().sort(porIsbn);
  }

  buscarPorIsbn(isbn) {
    const posicion = busquedaBinaria(this.copiaPorIsbn, isbn, (libro) => libro.isbn);
    return posicion === -1 ? null : this.copiaPorIsbn[posicion];
  }

  buscarPorTitulo(titulo) {
    const clave = normalizar(titulo);
    return this.libros.filter((libro) => claveTitulo(libro) === clave);
  }

  buscarPorAutor(autor) {
    const clave = normalizar(autor);
    return this.libros.filter((libro) => normalizar(libro.autor) === clave);
  }

  ordenarPorAnio(libros) {
    return libros.slice().sort(porAnio);
  }
}

function mostrar(libro) {
  return `${libro.isbn} | ${libro.titulo} | ${libro.autor} | ${libro.anio} | ${libro.prestamos} préstamos`;
}

function demostracion() {
  const catalogo = new Catalogo(generarLibros(10000));
  const ejemplo = catalogo.libros[0];
  console.log(`Consulta por ISBN ${ejemplo.isbn}:`);
  console.log(`  ${mostrar(catalogo.buscarPorIsbn(ejemplo.isbn))}`);
  console.log(`Consulta por título "${ejemplo.titulo}": ${catalogo.buscarPorTitulo(ejemplo.titulo).length} resultados`);
  console.log(`Consulta por autor "${ejemplo.autor}": ${catalogo.buscarPorAutor(ejemplo.autor).length} resultados`);
}

if (require.main === module) {
  demostracion();
}

module.exports = { Catalogo, mostrar };
