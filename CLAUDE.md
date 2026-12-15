# Contexto para Claude · ¿Cómo votamos en Argentina?

Práctica de votación con candidaturas ficticias para los 24 distritos y el nivel nacional.

En un proyecto de Claude Chat, consultá [AGENTS.md](AGENTS.md), [ARCHITECTURE.md](ARCHITECTURE.md) y [CHANGELOG.md](CHANGELOG.md) junto con los archivos de la tarea. Si faltan cambios recientes, comprobá qué rama y archivos se sincronizaron.

Separá la mecánica de la boleta de las normas por distrito. Conservá las advertencias sobre disposiciones pendientes y los nombres ficticios.

Cuando propongas cambios desde el chat, distinguí el código sugerido de los cambios ya guardados en GitHub. Las tareas de [TODO.md](TODO.md) son propuestas.

## Control de publicación

Ejecutá `python3 tests/sitio.py` antes de integrar cambios. Verifica metadatos, dependencias locales, sintaxis JavaScript y los controles de datos disponibles. Si cambia la interfaz, renová `docs/vista.webp` desde la portada pública y revisá el teclado y el ancho móvil.
