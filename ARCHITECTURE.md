# Arquitectura · ¿Cómo votamos en Argentina?

## Entrada y datos

js/jurisdicciones.js define las fichas. js/portada.js y js/app.js conectan el catálogo con el simulador elegido por el fragmento de la URL.

## Componentes y dependencias

js/motores/ contiene partidaria.js, bup-columnas.js, bup-filas.js y bue.js. js/ficticios.js aporta la oferta. js/reglas.js reúne evaluación y mensajes. Los estilos viven en css/.

## Verificación de extremo a extremo

Probá voto en blanco, dos marcas de listas distintas, lista completa con marca adicional y reinicio. Contrastá el resumen con cada categoría en ambos criterios de lista completa.

[Volver al proyecto](README.md)

## Navegación móvil

El bloque de navegación al final del HTML usa pushState y popstate para cerrar una capa por vez mediante sus controles. Al cambiar esos controles, revisar los selectores de layers y probar el cierre manual y con Atrás.

## Control de publicación

Ejecutá `python3 tests/sitio.py` antes de integrar cambios. Verifica metadatos, dependencias locales, sintaxis JavaScript y los controles de datos disponibles. Si cambia la interfaz, renová `docs/vista.webp` desde la portada pública y revisá el teclado y el ancho móvil.
