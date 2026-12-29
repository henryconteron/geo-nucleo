# Cambios

## 0.3.0 · 2026-12-29

- Se rechazan entradas no numéricas, desbordes y valores que se perderían al convertirse en cero. El aviso de posibles miles también reconoce los signos tipográficos.
- La lectura conserva los huecos de las tablas y señala los de las listas. Distingue decimales con signo o exponente y rechaza líneas ambiguas como `1.200,5`.
- Los textos con aspecto de fórmula llevan un tabulador dentro de las comillas al exportar a CSV para Excel.
- Los enlaces rechazan números no finitos, espacios intercalados y bits sobrantes. Se mantiene el formato de los enlaces anteriores.

## 0.2.0 · 2026-12-21

- `columnas` separa una línea pegada sin confundir la coma decimal con el separador. `lista` lee números escritos en un campo.

## 0.1.0 · 2026-12-21

- Primera versión: `esc`, `numero`, `pareceMiles`, `celda`, `csv`, `codificar`, `decodificar` y `descargar`.
