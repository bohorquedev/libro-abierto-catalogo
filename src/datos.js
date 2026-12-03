const { normalizar } = require("./comparadores");

const sustantivos = [
  ["casa", "la"], ["camino", "el"], ["carta", "la"], ["caverna", "la"], ["canción", "la"],
  ["campana", "la"], ["ciudad", "la"], ["isla", "la"], ["noche", "la"], ["río", "el"],
  ["jardín", "el"], ["torre", "la"], ["viaje", "el"], ["sombra", "la"], ["mar", "el"],
  ["montaña", "la"], ["sueño", "el"], ["bosque", "el"], ["puerta", "la"], ["espejo", "el"],
  ["reloj", "el"], ["cielo", "el"], ["memoria", "la"], ["frontera", "la"], ["viento", "el"],
];

const complementos = [
  "", "del olvido", "de cristal", "de los ausentes", "en llamas", "del norte",
  "de papel", "en el valle", "de la lluvia", "de medianoche", "sin nombre", "de otro tiempo",
];

const nombres = [
  "Ana", "Luis", "Marta", "Carlos", "Elena", "Jorge", "Lucía", "Pedro", "Sofía", "Andrés",
  "Camila", "Diego", "Valentina", "Mateo", "Isabel", "Tomás", "Paula", "Julián", "Daniela", "Felipe",
];

const apellidos = [
  "Restrepo", "Molina", "Henao", "Zapata", "Cardona", "Ríos", "Gómez", "Arango", "Ospina", "Vélez",
  "Mejía", "Londoño", "Pérez", "Duque", "Salazar", "Uribe", "Giraldo", "Álvarez", "Montoya", "Correa",
];

function crearAleatorio(semilla) {
  let estado = semilla >>> 0;
  return function () {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function elegir(lista, aleatorio) {
  return lista[Math.floor(aleatorio() * lista.length)];
}

function permutacion(cantidad, aleatorio) {
  const indices = Array.from({ length: cantidad }, (_, i) => i);
  for (let i = cantidad - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    const auxiliar = indices[i];
    indices[i] = indices[j];
    indices[j] = auxiliar;
  }
  return indices;
}

function generarLibros(cantidad, semilla = 42) {
  const aleatorio = crearAleatorio(semilla);
  const mezcla = permutacion(cantidad, crearAleatorio(semilla + 1));
  const volumenes = crearAleatorio(semilla + 2);
  const libros = [];
  for (let i = 0; i < cantidad; i++) {
    const [sustantivo, articulo] = elegir(sustantivos, aleatorio);
    const complemento = elegir(complementos, aleatorio);
    const base = `${articulo === "la" ? "La" : "El"} ${sustantivo}`;
    const volumen = 1 + Math.floor(volumenes() * 400);
    const titulo = `${complemento === "" ? base : `${base} ${complemento}`} (vol. ${volumen})`;
    libros.push({
      isbn: `978${String(1000000000 + mezcla[i])}`,
      titulo,
      tituloNormalizado: normalizar(titulo),
      autor: `${elegir(nombres, aleatorio)} ${elegir(apellidos, aleatorio)}`,
      anio: 1900 + Math.floor(aleatorio() * 125),
      prestamos: Math.floor(aleatorio() * aleatorio() * 500),
    });
  }
  return libros;
}

module.exports = { generarLibros };
