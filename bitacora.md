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


## MiniReto 9: Merge Sort

### Cómo funciona

- `mezclar(izquierda, derecha, comparar)` combina dos arreglos ya ordenados con dos índices. Cuando dos elementos son equivalentes (`comparar <= 0`) toma primero el de la izquierda; eso es lo que hace estable al algoritmo.
- `mergeSort(arreglo, comparar)` es recursivo: con 0 o 1 elementos devuelve una copia (caso base); si no, divide con `slice` en dos mitades, ordena cada una con llamadas recursivas y las mezcla. No usa `sort` y no modifica el arreglo original.

### Árbol de divisiones y mezclas

Sobre los años `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`:

```
                      [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]
                       /                                          \
          [2006, 1967, 2004, 1924]                    [1999, 2007, 1988, 2002]
             /                \                           /                 \
      [2006, 1967]      [2004, 1924]                [1999, 2007]       [1988, 2002]
        /      \          /      \                    /      \           /      \
    [2006]   [1967]   [2004]   [1924]             [1999]   [2007]    [1988]   [2002]

Mezclas, de abajo hacia arriba:
    [2006] + [1967]  ->  [1967, 2006]          [1999] + [2007]  ->  [1999, 2007]
    [2004] + [1924]  ->  [1924, 2004]          [1988] + [2002]  ->  [1988, 2002]

    [1967, 2006] + [1924, 2004]  ->  [1924, 1967, 2004, 2006]
    [1999, 2007] + [1988, 2002]  ->  [1988, 1999, 2002, 2007]

    [1924, 1967, 2004, 2006] + [1988, 1999, 2002, 2007]
        ->  [1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007]
```

El árbol tiene log2(8) = 3 niveles de división. En cada nivel, las mezclas recorren en total los 8 elementos, y de ahí sale O(n log n). Esta traza se comprobó ejecutando el algoritmo con la función `mezclar` real.

### Comparaciones medidas

Libros aleatorios ordenados por año, contando cada llamada al comparador:

| n | Comparaciones medidas | n·log2(n) | Razón |
|---|---|---|---|
| 1.000 | 8.711 | 9.966 | 0,874 |
| 10.000 | 120.239 | 132.877 | 0,905 |
| 100.000 | 1.533.061 | 1.660.964 | 0,923 |

En los tres tamaños quedan por debajo de n·log2(n). Al multiplicar n por 10, las comparaciones se multiplican por 13,8 y 12,8, que es lo que predice O(n log n) y no el factor 100 de un algoritmo O(n²).

### Complejidad y memoria

- Tiempo: O(n log n) en el mejor, promedio y peor caso, sin importar cómo lleguen los datos.
- Memoria adicional: O(n), porque cada mezcla crea un arreglo nuevo.

### Estabilidad

Experimento con 2.000 libros ordenados por año (hay solo 125 años posibles, así que hay muchos libros con el mismo año): 0 violaciones. Conclusión: Merge Sort es estable, a diferencia de la selección, que tuvo 608 violaciones con los mismos datos.

### Laboratorio con 4.000 libros aleatorios

Resultado de tres corridas (ms):

| Algoritmo | Tiempo | Comparaciones |
|---|---|---|
| Burbuja | 21,1 a 28,9 | 7.990.374 |
| Selección | 13,5 a 17,1 | 7.998.000 |
| Inserción | 7,0 a 9,3 | 3.923.777 |
| Merge Sort | 6,4 a 6,5 | 42.687 |

Merge Sort fue el más rápido en las tres corridas. Con 4.000 libros la ventaja de tiempo sobre la inserción es pequeña porque el motor de JavaScript ejecuta muy rápido un número de operaciones tan bajo; en comparaciones, en cambio, Merge Sort usa unas 92 veces menos que la inserción, y esa diferencia se convierte en tiempo a medida que crece n (se mide con 10.000 y 100.000 libros en el MiniReto 12).
