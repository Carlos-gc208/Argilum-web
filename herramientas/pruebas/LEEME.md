# Pruebas de la web de Argilum

Scripts de Playwright (Node) que se usaron para comprobar la web antes de publicar.
Todos esperan la web servida en http://127.0.0.1:8123 (`python3 -m http.server 8123` en la carpeta del repo)
y Playwright instalado. Algunos guardan capturas en /tmp y `axe-auditar.js` busca axe-core en /tmp/axe:
están pensados para el ordenador en la nube donde se prepararon, no para Windows tal cual.

- `prueba6.js`: 32 pruebas de botones, enlaces, tema y menú.
- `prueba2.js ancho alto claro|oscuro`: recorrido completo por la ventana de ejemplo.
- `prueba_mov.js ancho alto claro|oscuro [reduce]`: en las 9 páginas, que al bajar no quede nada oculto ni movido, que no queden animaciones en marcha y que la consola esté limpia. Desde el 16/12/2026 la web no hace caso a «reducir movimiento» (lo pidió el propietario): con `reduce` comprueba que también hay animaciones.
- `prueba_tema.js`: cambio de tema con ratón, teclado, menú del móvil y Ajustes de la ventana; cuenta que se abra en círculo, con y sin «reducir movimiento».
- `prueba_interaccion.js`: ratón, pulsar, logo, cabecera, foco, paso entre páginas, preguntas, menú del móvil e impresión. Con `MOV=reduce` delante, lo mismo con «reducir movimiento».
- `comparar.js`: compara píxel a píxel la web nueva (8123) con otra copia servida en 8124 (por ejemplo, la de `main`), para asegurar que en reposo se ve igual. Usa «reducir movimiento» para que nada se mueva: desde el 16/12/2026 ya no sirve para eso; usar `comparar3.js`.
- `comparar3.js`: en reposo (animaciones acabadas), la nueva con «reducir movimiento», la nueva sin él (8123) y la de 8124 sin él tienen que dar la misma imagen.
- `axe-auditar.js claro|oscuro`: accesibilidad con axe-core (necesita `axe-core` instalado junto al script).
- `capturar.js ancho alto tema prefijo páginas…`: capturas en /tmp/capturas.
- `grabar.js`: graba un vídeo corto del recorrido (en /tmp/mov/video).
- `prueba_recarga.js`: recarga cada página a media altura (ordenador y móvil, varias veces) y mide cuánto se aparta la posición de donde estaba. Con `PUERTO=8124` mide otra copia. Desde el 16/12/2026 no debe haber saltos grandes (antes, con `scroll-behavior: smooth` en el CSS, la página subía y volvía a bajar). Desvíos fijos de 16 o 31 px son normales: no se mueve, solo vuelve un poco más abajo.
- `prueba_ancho.js`: en Descarga, Guía y Privacidad, de 300 a 400 px de ancho, avisa si la página se sale a lo ancho.
- `prueba_interaccion.js` (16/12/2026): tras volver atrás espera a que acabe la entrada de la cabecera antes de comprobarla; antes fallaba de vez en cuando por las prisas.
- `prueba_clics_rapidos.js` (16/12/2026): clics y flechas seguidos en el tema y en los apartados del menú, sin esperar a que acaben las animaciones; tiene que llegar al último pulsado, sin colgarse la pestaña ni errores. Con `PUERTO=8124` prueba otra copia (la de antes del cambio colgaba la pestaña con las flechas).
- `prueba_clics_movil.js`: lo mismo desde el menú del móvil.
- `prueba_revision.js` (22/12/2026): los fallos encontrados en esa revisión (tema al cambiarlo en otra pestaña, menú con el móvil apaisado, impresión en oscuro, hallazgo que se escapaba al abrirlo en el móvil…), para que no vuelvan. Con `PUERTO=8124` prueba otra copia.
- `prueba_probadores.js` (24/12/2026): la descarga para probadores (contraseña mala y buena, descarga cortada, que el .zip que llega sea idéntico). La contraseña se le pasa en `ARGILUM_CLAVE`.
