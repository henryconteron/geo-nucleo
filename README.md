# geo-nucleo

Funciones comunes de mis herramientas web de geociencias. Un solo archivo de JavaScript, sin dependencias, para el navegador y para Node.

| Función | Qué hace |
|---|---|
| `esc(texto)` | Escapa texto y valores de atributos entre comillas simples o dobles en HTML o SVG. La aplicación debe validar por separado las URL y evitar insertar datos en código |
| `numero(texto)` | Lee un número finito con punto o coma decimal. Da `NaN` si sobra algo (`12abc`, `1.200,5`), si la entrada no es texto ni número o si un valor distinto de cero se convertiría en cero |
| `pareceMiles(texto)` | Detecta textos ambiguos como `1.200`, que pueden ser mil doscientos o 1,2 |
| `columnas(linea)` | Separa una línea pegada (`;`, tabulador, coma o espacios) sin confundir la coma decimal. Da `null` si es ambigua (`0,5, 1,2`) |
| `lista(texto)` | Lee números escritos en un campo: `2, 5, 10`, `0,5; 2`. Lo que no se entiende da `NaN` |
| `celda(valor)`, `csv(filas)` | Escriben CSV separado por comas y protegen los textos que Excel puede calcular como fórmulas |
| `codificar(objeto)`, `decodificar(texto)` | Pasan datos JSON a texto para un enlace y de vuelta. Lanzan un error ante números no finitos o codificaciones dañadas |
| `descargar(nombre, contenido, tipo)` | Descarga un texto o un `Blob` |

## Uso

Cada herramienta lleva su propia copia en `vendor/nucleo/nucleo.js`, así funciona sola y sin conexión:

```html
<script src="vendor/nucleo/nucleo.js"></script>
<script>Nucleo.numero("12,5"); // 12.5</script>
```

La copia no se edita a mano. Los cambios se hacen aquí, con su prueba, y luego se copia el archivo completo.

## Al leer y exportar

- Para una sola medida usa `numero`. Ante `1.200` o `−1,200`, consulta `pareceMiles` y decide según el campo si hay que preguntar. El signo inicial admite también `−` y `–`.
- En `columnas` y `lista`, escribe `1,5; 2,5` o `1,5 2,5` si usas coma decimal. Sin otro separador, `1,2` son dos campos. Escribe `1.200;5` para dos valores o `1200,5; 2` para incluir mil doscientos y medio. Una línea como `1.200,5` se rechaza por ambigua.
- Pasa la línea completa a `columnas`, incluidos los tabuladores iniciales. Se conservan los huecos entre columnas y se omiten los separadores finales. Es un lector de líneas pegadas, sin interpretación de comillas CSV. En `lista` un hueco explícito entre separadores da `NaN`. Comprueba la longitud y avisa ante `null`, celdas obligatorias vacías o valores inválidos.
- En el CSV, un texto que pueda iniciar una fórmula se guarda entre comillas y con un tabulador inicial. Este carácter forma parte del dato. Se conservan los números con signo.
- Comparte solo datos JSON que quieras divulgar. El enlace es legible. La aplicación debe comprobar el tamaño y el contenido al recibirlo. Un cambio que produzca otro JSON válido puede pasar inadvertido.

## Pruebas

```
node --test tests/pruebas.js
```

## Citar y contribuir

Los datos para citar están en [CITATION.cff](CITATION.cff), los cambios en [CHANGELOG.md](CHANGELOG.md) y la guía para proponer uno en [CONTRIBUTING.md](CONTRIBUTING.md).

## Licencia

MIT.
