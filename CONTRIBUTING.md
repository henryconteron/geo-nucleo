# Cómo contribuir

Gracias por revisar geo-nucleo. Puedes escribir en español o en inglés.

## Si algo falla o un número no cuadra

Abre un [issue](https://github.com/henryconteron/geo-nucleo/issues/new/choose) con el texto de entrada, lo que salió y lo que esperabas.

## Si quieres cambiar el código

Para un cambio grande, abre primero un issue y lo conversamos.

- Una función nueva entra cuando la usan al menos dos herramientas.
- Cada cambio lleva su prueba en `tests/pruebas.js`.
- El código es JavaScript del navegador, sin compilar y sin dependencias que se instalen. Los textos y nombres van en español.
- No copies código de proyectos GPL: este repositorio es MIT. Puedes comparar resultados con ellos.
- Si cambias `nucleo.js`, sube su `VERSION`. Cada herramienta lleva una copia exacta en `vendor/nucleo/`.

Antes de enviar un pull request, corre las mismas pruebas que GitHub:

```
node --test tests/pruebas.js
```

Al enviar un cambio aceptas que se publique con la [licencia MIT](LICENSE) del proyecto.
