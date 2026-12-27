# Webfolio en Figma

Material para llevar la home del webfolio de Daniel Tirado a Figma.

## Contenido
- `1-fuente/`: instrucciones para instalar TeX Gyre Adventor y su licencia.
- `2-plugin/`: plugin local de Figma. `manifest.json` lo define y `code.js` tiene el código.

## Qué hace el plugin
1. **Armar la home:** arma la home de la ronda 5 A con los componentes que ya existen en el archivo. Si ya hay una home, se detiene y avisa.
2. **Usar las fuentes de la ronda 5.**

## Reglas
- La dirección visual se decide en `../webfolio-estilo`. Aquí no se toman decisiones de estilo.
- Si la carpeta cambia de lugar, hay que volver a importar `manifest.json` en Figma.
