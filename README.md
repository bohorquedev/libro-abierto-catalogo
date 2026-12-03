# libro-abierto

Catálogo de la red de bibliotecas Libro Abierto, versión 1.0. Ordena 100.000 libros en una fracción de segundo con algoritmos propios (Merge Sort y Quick Sort, sin usar `sort` del lenguaje), consulta por ISBN, título y autor, muestra el ranking de los 10 libros más prestados, sugiere títulos mientras el usuario escribe y trae un laboratorio que compara cinco algoritmos de ordenamiento.

## Cómo ejecutarlo

Requiere Node.js. No tiene dependencias.

```
node src/catalogo.js
node src/laboratorio.js
```

- `node src/catalogo.js` es la demostración completa con 100.000 libros: consultas por ISBN, título y autor, top 10 de más prestados, tres ejemplos de autocompletar y una exhibición ordenada por año.
- `node src/laboratorio.js` compara los algoritmos con 1.000, 10.000 y 100.000 libros (los básicos solo hasta 10.000) y verifica que todos ordenen correctamente. Los tiempos dependen de la máquina.

Pruebas por MiniReto: `node pruebas/basicos.js`, `node pruebas/merge.js`, `node pruebas/quick.js` y `node pruebas/ranking.js`.

## Algoritmos

| Algoritmo | Mejor caso | Caso promedio | Peor caso | Memoria adicional | Estable | Dónde se usa en Libro Abierto |
|---|---|---|---|---|---|---|
| Burbuja | O(n) | O(n²) | O(n²) | O(1) | Sí | Solo en el laboratorio, como referencia |
| Selección | O(n²) | O(n²) | O(n²) | O(1) | No | Laboratorio; además `topPrestadosSeleccion` aplica la misma idea para k pequeño |
| Inserción | O(n) | O(n²) | O(n²) | O(1) | Sí | Solo en el laboratorio, como referencia |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Sí | Copias del catálogo ordenadas por ISBN y por título, ranking de más prestados y exhibición por año |
| Quick Sort (pivote último) | O(n log n) | O(n log n) | O(n²) con datos ordenados o invertidos | O(log n) de pila; O(n) en el peor caso | No | Laboratorio; muestra el peor caso |
| Quick Sort (pivote aleatorio) | O(n log n) | O(n log n) | O(n²), muy improbable | O(log n) de pila | No | Laboratorio; alternativa para equipos con poca memoria |

La memoria indicada no cuenta la copia del arreglo que hacen todas las implementaciones para no modificar el original.

Búsquedas y consultas:

| Operación | Complejidad | Dónde se usa |
|---|---|---|
| Búsqueda lineal | O(n) | Consulta por autor |
| Búsqueda binaria exacta | O(log n) | Consulta por ISBN |
| Búsqueda binaria de límite inferior | O(log n) | Consulta por título y primer paso del autocompletar |
| Autocompletar | O(log n + k) | Sugerencias de títulos mientras se escribe |
| Top-K por ordenamiento | O(n log n) | `topPrestados` |
| Top-K por selección | O(k·n) | `topPrestadosSeleccion` |

## Decisiones técnicas

Las tres recomendaciones, actualizadas con los algoritmos avanzados:

1. **Reordenamiento nocturno del catálogo: usar Merge Sort.** Garantiza O(n log n) sin importar cómo lleguen los datos y es estable. Con 100.000 libros tardó unos 50 ms en la medición del laboratorio. Los básicos con 10.000 libros ya tardaban entre 90 y 380 ms, y como crecen con el cuadrado de n, con 100.000 se irían a segundos o decenas de segundos.
2. **Equipos con poca memoria: usar Quick Sort con pivote aleatorio, con dos cuidados.** Ordena en el lugar y gasta O(log n) de pila. El pivote aleatorio evita el desastre del pivote fijo: con 10.000 libros ya ordenados, el pivote fijo hizo caer el programa (`RangeError` por desbordamiento de pila tras unos 40 millones de comparaciones), y el aleatorio terminó con unas 150.000 comparaciones. Pero no es estable, y con muchas claves repetidas (el año, que tiene solo 125 valores) hizo unos 40 millones de comparaciones con 100.000 libros. Si importa conservar el orden de los libros con la misma clave, o hay muchas claves repetidas, conviene Merge Sort.
3. **Consultas: mantener copias ordenadas y buscar con búsqueda binaria.** La búsqueda por ISBN y por título es O(log n) en lugar de O(n), y el autocompletar cuesta O(log n + k): con 100.000 libros solo lee unas 27 posiciones en lugar de recorrer todo el catálogo. El costo de ordenar las copias se paga una vez al preparar el catálogo. La búsqueda lineal queda para campos sin copia ordenada (el autor) o para catálogos pequeños. Para el ranking, la selección parcial conviene con k menor que log2(n) (por ejemplo, 10 de 10.000) y ordenar todo conviene con k grande.

## Organización

```
libro-abierto/
  src/
    catalogo.js        demostración y clase Catalogo
    laboratorio.js     comparación y verificación de los algoritmos
    datos.js           generador de libros de prueba
    comparadores.js    comparadores, normalización de textos y contador
    busqueda.js        búsqueda lineal y binaria
    basicos.js         burbuja, selección e inserción
    mergeSort.js       mezclar y mergeSort
    quickSort.js       partición, quickSort y quickSortAleatorio
    ranking.js         libros más prestados
    autocompletar.js   límite inferior y autocompletar
    estabilidad.js     experimento de estabilidad
  pruebas/
  bitacora.md
```
