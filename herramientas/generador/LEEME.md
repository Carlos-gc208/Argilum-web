# Generador de las páginas de la web de Argilum

Scripts de Python que escriben las páginas HTML de la web (repositorio Carlos-gc208/Argilum-web)
con la misma cabecera, menú y pie en todas. `plantilla.py` tiene el menú, la cabecera, el pie y el
`<head>`; cada otro script es el contenido de una página. `preguntas.html` son las preguntas
frecuentes que usa `descarga.py`, y `ayuda.py` escribe las tres páginas de ayuda (PC lento, disco lleno, programas de inicio).

Uso, desde la carpeta del repositorio: `python3 herramientas/generador/todo.py`. Escribe los `.html` en
la raíz del repositorio (las rutas salen de dónde está el script, así que funciona en cualquier carpeta).

Si se cambia una página a mano en el repositorio, hay que llevar el mismo cambio a su script
antes de volver a generar, o se pierde.

`og/hacer_og.js` rehace `assets/og.png`, la imagen que sale al compartir un enlace (1200 x 630): a la
izquierda el nombre y la frase de la portada; a la derecha, la ventana de ejemplo en Diagnóstico, con
el tema claro. Necesita la web servida en http://127.0.0.1:8123 (carpeta del repositorio) y Playwright, desde la carpeta del repositorio:
`FONDO='#E8EEF7' node herramientas/generador/og/hacer_og.js assets/og.png`. Hecha así el 16/12/2026,
con la ventana en el tema claro azul. Rehacerla si cambia la ventana de ejemplo o la frase de la portada.
