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


## MiniReto 10: Quick Sort

### Corrección previa en los datos de prueba

Al preparar las mediciones se vio que el generador producía los ISBN ya ordenados (para hasta unos 44.000 libros), así que los datos que se creían aleatorios por ISBN en realidad llegaban ordenados. Se corrigió en `src/datos.js` con una permutación mezclada que usa su propio generador de números, de modo que año, título, autor y préstamos no cambian y los resultados del MiniReto 9 siguen siendo los mismos (por eso las comparaciones de Merge Sort no variaron).

### Cómo funciona

- `particion(arreglo, inicio, fin, comparar)` usa el esquema de Lomuto con el último elemento como pivote: recorre el rango, manda a la izquierda los elementos menores que el pivote y al final coloca el pivote en su posición definitiva, que devuelve.
- `quickSort(arreglo, comparar)` trabaja sobre una copia y se llama a sí mismo con índices sobre cada lado del pivote.
- `quickSortAleatorio` es la segunda versión: antes de cada partición elige un elemento al azar y lo intercambia con el último, que sigue haciendo de pivote.

### Traza de la primera partición

Sobre `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`, con pivote 2002 (último elemento) y `i` como frontera de los menores (empieza en -1):

| j | Elemento | ¿Menor que 2002? | Acción | Arreglo después |
|---|---|---|---|---|
| 0 | 2006 | No | Nada | [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002] |
| 1 | 1967 | Sí | i = 0, intercambia posiciones 0 y 1 | [1967, 2006, 2004, 1924, 1999, 2007, 1988, 2002] |
| 2 | 2004 | No | Nada | [1967, 2006, 2004, 1924, 1999, 2007, 1988, 2002] |
| 3 | 1924 | Sí | i = 1, intercambia posiciones 1 y 3 | [1967, 1924, 2004, 2006, 1999, 2007, 1988, 2002] |
| 4 | 1999 | Sí | i = 2, intercambia posiciones 2 y 4 | [1967, 1924, 1999, 2006, 2004, 2007, 1988, 2002] |
| 5 | 2007 | No | Nada | [1967, 1924, 1999, 2006, 2004, 2007, 1988, 2002] |
| 6 | 1988 | Sí | i = 3, intercambia posiciones 3 y 6 | [1967, 1924, 1999, 1988, 2004, 2007, 2006, 2002] |
| fin | Pivote | | Intercambia posiciones i + 1 = 4 y 7 | [1967, 1924, 1999, 1988, **2002**, 2007, 2006, 2004] |

El pivote 2002 queda en su posición definitiva (la 4). A la izquierda quedan los menores `[1967, 1924, 1999, 1988]` y a la derecha los mayores `[2007, 2006, 2004]`, que se ordenan de forma recursiva.

### Qué pasa con datos ya ordenados

Se usó el ISBN como clave porque es único, y así no hay empates que alteren la medición.

Crecimiento con pivote fijo (el último) sobre datos ya ordenados:

| n | Comparaciones | n(n-1)/2 | Tiempo |
|---|---|---|---|
| 1.000 | 499.500 | 499.500 | 5,7 ms |
| 2.000 | 1.999.000 | 1.999.000 | 26,4 ms |
| 4.000 | 7.998.000 | 7.998.000 | 114,3 ms |

Con 10.000 libros:

| Caso | Resultado |
|---|---|
| Pivote fijo, aleatorios | 162.126 comparaciones, 4,6 ms |
| Pivote fijo, ya ordenados | `RangeError: Maximum call stack size exceeded` tras unos 40 millones de comparaciones |
| Pivote aleatorio, aleatorios | 168.519 comparaciones, 4,8 ms |
| Pivote aleatorio, ya ordenados | 151.642 comparaciones, 3,9 ms |
| Pivote aleatorio, invertidos | 163.456 comparaciones, 4,2 ms |

Qué ocurre con el segundo caso: el programa se cae. Es lo mismo que le pasó al sistema del otro proyecto.

Por qué: en un arreglo ya ordenado, el último elemento es el mayor del rango. Todos los demás son menores, así que la partición los deja a la izquierda y el pivote queda en el extremo: la división es de n-1 elementos contra 0 en lugar de mitad y mitad. Cada llamada solo quita un elemento, entonces:
- Hay n niveles de recursión en vez de log n, y cada nivel recorre casi todo el rango: (n-1) + (n-2) + ... + 1 = n(n-1)/2 comparaciones, que es O(n²). Los datos lo confirman: al duplicar n las comparaciones se multiplican por 4 y coinciden exactamente con n(n-1)/2.
- Además la pila de llamadas llega a n niveles de profundidad. Con 10.000 libros supera el límite de Node y el programa se detiene con `RangeError`. Con datos invertidos ocurre lo mismo, porque entonces el último elemento es el menor.

### Pivote aleatorio

Con el pivote elegido al azar, un orden de entrada particular ya no produce siempre la peor división. Con 10.000 libros ordenados e invertidos bastó con unas 150.000 a 165.000 comparaciones, cercano a n·log2(n) = 132.877, y no hubo desbordamiento de pila. La versión con pivote aleatorio corrige el problema.

### Estabilidad

Experimento con 2.000 libros ordenados por año: Quick Sort tuvo 865 violaciones y la versión aleatoria 928 (este valor varía en cada ejecución). Conclusión: Quick Sort no es estable, porque la partición intercambia elementos que están lejos entre sí y puede cambiar el orden relativo de libros con el mismo año.

### Merge Sort frente a Quick Sort

| Característica | Merge Sort | Quick Sort |
|---|---|---|
| Mejor caso | O(n log n) | O(n log n) |
| Caso promedio | O(n log n) | O(n log n) |
| Peor caso | O(n log n) | O(n²) con pivote fijo y datos ordenados o invertidos; con pivote aleatorio es muy improbable |
| Memoria adicional | O(n) por los arreglos que crea al dividir y mezclar | O(log n) de pila en promedio; ordena en el lugar (sobre una copia) |
| Estable | Sí | No |

Justificación:
- Merge Sort tiene el mismo costo sin importar el orden de los datos y conserva el orden de los libros con la misma clave, a cambio de memoria extra proporcional a n.
- Quick Sort necesita poca memoria adicional y es muy rápido en promedio (menos comparaciones y menos copias), pero con pivote fijo tiene un peor caso O(n²) y su recursión puede llegar a profundidad n. Con pivote aleatorio ese riesgo casi desaparece.
- Para las computadoras antiguas con poca memoria, la opción es Quick Sort con pivote aleatorio; para el reordenamiento nocturno general, donde importa la garantía y el orden estable, Merge Sort.

### Laboratorio

El laboratorio ahora incluye ambas versiones de Quick Sort con 4.000 libros aleatorios.


## MiniReto 11: Top-K y autocompletar

### Los 10 libros más prestados

- `topPrestados(libros, k)` ordena una copia con Merge Sort por préstamos de mayor a menor y toma los primeros k. El arreglo original no se modifica. Merge Sort es estable, así que los libros con los mismos préstamos conservan su orden original.
- `topPrestadosSeleccion(libros, k)` hace k pasadas: en cada una busca el libro con más préstamos entre los que quedan y lo deja en la posición que le corresponde.

Con 10.000 libros, el top 10 obtenido tiene los préstamos 495, 490, 490, 486, 485, 483, 482, 481, 478 y 474, de mayor a menor.

### Comparación de las dos versiones

Análisis en Big O:

| Versión | Tiempo | Memoria adicional |
|---|---|---|
| Ordenar y cortar | O(n log n), sin importar el valor de k | O(n) |
| Selección parcial (k pasadas) | O(k·n) | O(n) por la copia del arreglo |

Mediciones con 10.000 libros (mejor de 3 repeticiones):

| k | Ordenar y cortar | Selección |
|---|---|---|
| 10 | 119.932 comparaciones, 2,44 ms | 99.945 comparaciones, 0,49 ms |
| 5 | 119.932 comparaciones, 3,27 ms | 49.985 comparaciones, 0,23 ms |
| 5.000 | 119.932 comparaciones, 2,67 ms | 37.497.500 comparaciones, 179,10 ms |

Cuándo conviene cada una:
- Con k pequeño (10 o 5), la selección gana: k·n queda por debajo de n·log2(n) mientras k sea menor que log2(n), que con 10.000 libros es cerca de 13. Hizo entre 5 y 10 veces menos tiempo que ordenar todo.
- Con k grande (5.000), ordenar gana por mucho: la selección hizo unas 313 veces más comparaciones (37,5 millones contra 120 mil) y tardó 179 ms contra 2,7 ms.
- Ordenar el catálogo completo tiene además otra ventaja: el mismo trabajo sirve para cualquier k y deja todo el ranking disponible.
- Para el ranking del año ("los 10 más prestados"), la selección es la opción más económica; el límite entre una y otra está en k ≈ log2(n).
- Se dejó `topPrestados` como la función principal por ser la que no se degrada con k grande.

### Autocompletar con búsqueda binaria

Pasos:
1. Se ordena una copia del catálogo por título, sin distinguir mayúsculas ni tildes (`porTitulo` usa el título normalizado: se pasa a minúsculas y se quitan las marcas de las tildes).
2. `primeraPosicionPrefijo(titulosOrdenados, prefijo)` hace una búsqueda binaria de límite inferior: devuelve la primera posición cuyo título es mayor o igual que el prefijo.
3. `autocompletar(librosOrdenadosPorTitulo, prefijo, max)` parte de esa posición y avanza mientras el título empiece con el prefijo (`startsWith`) y no se hayan reunido `max` resultados.

Por qué funciona: en un arreglo ordenado, todos los títulos que empiezan con un prefijo quedan juntos y en una sola racha, y el primero de la racha es el primero que es mayor o igual que el prefijo. Por eso basta con empezar ahí y detenerse en el primer título que ya no coincide.

### Complejidad O(log n + k)

- La búsqueda binaria descarta la mitad del rango en cada paso, así que tarda como máximo log2(n) pasos, cada uno con una sola comparación de textos. Con n = 100.000 son unos 17 pasos.
- El recorrido posterior revisa como máximo k elementos (más uno que corta la racha), cada uno con un `startsWith`. Eso es O(k).
- No se recorre el catálogo completo: el costo es O(log n + k) y no O(n).
- Comprobación experimental: con 100.000 libros y max = 10, un contador sobre el arreglo registró solo 27 lecturas de posiciones (17 de la búsqueda binaria y 10 de los resultados), no 100.000. Además el resultado coincidió con una búsqueda completa de referencia en siete prefijos distintos.
- El costo de ordenar la copia por título (O(n log n)) se paga una sola vez al preparar el catálogo, no en cada tecla que escribe el usuario.

### Casos borde documentados

| Caso | Comportamiento |
|---|---|
| Prefijo frecuente ("la ca") | Devuelve hasta `max` títulos en orden alfabético; con `max` = 3 devuelve los tres primeros, con `max` = 10 los 6 que existen |
| Un solo resultado ("la camp") | Devuelve ese único título |
| Sin resultados ("xyz", un prefijo más largo que cualquier título, catálogo vacío) | Devuelve un arreglo vacío |
| Cadena vacía | Devuelve un arreglo vacío: no se sugiere nada hasta que el usuario escriba. Fue una decisión de diseño, porque con la cadena vacía todos los títulos "empiezan" igual |
| Mayúsculas y tildes ("ÁRBOL", "arbol") | Se ignoran: ambas escrituras encuentran los mismos títulos |
| Título completo como prefijo ("la cabaña") | Lo devuelve a él (y a otros que empiecen igual, si existen) |
| `max` = 0 | Devuelve un arreglo vacío |
| Varios libros con el mismo título | El título aparece una vez por cada libro; así el costo se mantiene en O(log n + k) |

Limitaciones: la normalización quita las tildes y también la virgulilla de la eñ, así que "ñ" se trata como "n". El espacio al final del texto cuenta (no se recorta), porque "la " y "la" son prefijos distintos.
