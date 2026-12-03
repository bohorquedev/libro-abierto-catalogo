# Bitácora

## Punto de partida v0.2 (reconstruido)

El texto del Día 3 parte de un "catálogo Libro Abierto v0.2 del Día 2" con buscador, tres algoritmos de ordenamiento básicos, comparadores y laboratorio de rendimiento, pero esa parte no está incluida en el texto. Se reconstruyó para poder hacer los MiniRetos 9 a 12:

| Archivo | Contenido |
|---|---|
| src/datos.js | Generador determinista de libros (ISBN, título, autor, año, préstamos) con una semilla fija |
| src/comparadores.js | `porAnio`, `porTitulo` (sin mayúsculas ni tildes), `porPrestamosDesc`, `porIsbn` y un contador de comparaciones |
| src/busqueda.js | Búsqueda lineal y búsqueda binaria exacta |
| src/basicos.js | Burbuja, selección e inserción, todos sobre una copia del arreglo |
| src/estabilidad.js | Experimento de estabilidad: marca el orden original y revisa si los libros con igual clave lo conservan |
| src/laboratorio.js | Mide tiempo y comparaciones y verifica que el resultado esté ordenado |
| src/catalogo.js | Catálogo con consultas por ISBN, título y autor |

Convención de los comparadores: `comparar(a, b)` devuelve un número negativo si `a` va antes que `b`, cero si son equivalentes y positivo si `a` va después.

Resultado del experimento de estabilidad con 2.000 libros ordenados por año:

| Algoritmo | Resultado |
|---|---|
| Burbuja | Estable (0 violaciones) |
| Selección | No estable (608 violaciones) |
| Inserción | Estable (0 violaciones) |

La selección no es estable porque intercambia el menor con la posición actual y, al hacerlo, puede saltar por encima de otro libro con el mismo año.
