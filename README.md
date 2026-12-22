# geo-nucleo

Funciones comunes de mis herramientas web de geociencias. Un solo archivo de JavaScript, sin dependencias, para el navegador y para Node.

| Función | Qué hace |
|---|---|
| `esc(texto)` | Deja un texto seguro dentro de HTML o SVG, también en atributos con comilla simple |
| `numero(texto)` | Lee un número con punto o coma decimal. Si sobra algo (`12abc`, `1.200,5`) da `NaN` en vez de leer una parte |
| `pareceMiles(texto)` | Detecta textos ambiguos como `1.200`, que pueden ser mil doscientos o 1,2 |
| `columnas(linea)` | Separa una línea pegada (`;`, tabulador, coma o espacios) sin confundir la coma decimal. Da `null` si es ambigua (`0,5, 1,2`) |
| `lista(texto)` | Lee números escritos en un campo: `2, 5, 10`, `0,5; 2`. Lo que no se entiende da `NaN` |
| `celda(valor)`, `csv(filas)` | Escriben CSV con comillas solo donde hacen falta |
| `codificar(objeto)`, `decodificar(texto)` | Pasan un estado a un enlace y de vuelta. `decodificar` lanza un error si el enlace está dañado |
| `descargar(nombre, contenido, tipo)` | Descarga un texto o un `Blob` |

## Uso

Cada herramienta lleva su propia copia en `vendor/nucleo/nucleo.js`, así funciona sola y sin conexión:

```html
<script src="vendor/nucleo/nucleo.js"></script>
<script>Nucleo.numero("12,5"); // 12.5</script>
```

La copia no se edita a mano. Los cambios se hacen aquí, con su prueba, y luego se copia el archivo completo.

## Pruebas

```
node --test tests/pruebas.js
```

## Licencia

MIT.
