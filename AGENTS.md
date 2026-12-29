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

## Control de versiones compartido por Codex y Claude Code

- Antes de editar, consulta el estado, los últimos commits y las ramas remotas con git fetch origin. Si encuentras trabajo ajeno sin guardar, pregunta a Daniel antes de tocarlo.
- Para cada tarea nueva parte de origin/main actualizado. Crea una rama codex/tema o claude/tema. Si Daniel pide continuar una revisión abierta, usa su rama actualizada. Coordina el relevo y usa carpetas de trabajo independientes para tareas simultáneas.
- Guarda y sube cada avance coherente automáticamente, sin pedirle a Daniel que lo haga. Revisa el diff y los archivos nuevos, excluye credenciales y material ajeno, ejecuta las comprobaciones del proyecto y prepara solo los archivos de la tarea. Haz un commit descriptivo y usa git push -u origin HEAD desde la rama de trabajo. Verifica que la versión remota coincida. Si falla, informa qué falta respaldar.
- Cuando esté listo para revisión, abre o actualiza una única solicitud de integración (PR) hacia main. Incluye cambios, pruebas, pendientes y vistas cuando corresponda. Entrega a Daniel el enlace. Si hay nuevos cambios, pide revisar la versión actualizada.
- Solo Daniel integra a main mediante Merge en GitHub. Los asistentes nunca hacen commits o envíos directos a main, integran PR, activan auto-merge, fuerzan envíos ni omiten las protecciones locales. La aprobación de una idea de diseño es independiente de la integración.
- Después de la integración, actualiza main local con git pull --ff-only desde main con la carpeta limpia. Conserva las ramas hasta que Daniel indique su eliminación.

### Cuándo guardar un punto de recuperación

- Antes de aplicar una decisión arriesgada, guarda el estado actual y verifica su respaldo en GitHub. Si ya está respaldado, identifica el commit al que se puede volver. Si falla el respaldo, detente antes de asumir el riesgo.
- Después de cada cambio importante, comprueba el resultado y guarda un commit separado que explique qué cambió y por qué. No acumules decisiones independientes hasta el cierre.
- Cuando Daniel indique que va a descansar, pausar o terminar, guarda el avance de la tarea aunque esté incompleto. Identifica los borradores como trabajo en curso y anota en el mensaje del commit qué falta y cómo retomar. No hagas commits vacíos.
- En los tres casos, usa la rama de trabajo, revisa los archivos, excluye material sensible o ajeno, sube el avance y verifica que GitHub tenga el mismo commit. Al cerrar, informa la rama, el último commit, cualquier pendiente sin respaldar y el siguiente paso. Solo Daniel integra a main.
