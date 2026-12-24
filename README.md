# Web de Argilum

La página web de [Argilum](https://argilum.com), el programa de diagnóstico para PC con Windows.

Es una web estática: HTML, CSS y JavaScript sin nada que instalar ni compilar. GitHub Pages
publica en argilum.com todo lo que entra en la rama `main`, así que **cualquier cambio en `main`
sale en directo** a los pocos minutos.

## Qué hay en cada archivo

| Archivo | Qué es |
|---|---|
| `index.html` | La portada: qué es Argilum, la ventana de ejemplo que se puede usar y un enlace a cada página. |
| `que-hace.html` | Qué hace: los tres botones y cómo explica cada aviso. |
| `arreglos.html` | Los arreglos con permiso, con uno de ejemplo, y lo que Argilum nunca hace. |
| `privacidad.html` | La privacidad del programa y de esta web: un resumen arriba y el detalle debajo. |
| `juegos.html` | La revisión para juegos y la calculadora de Medidas. |
| `guia.html` | La guía de uso (el manual del programa, adaptado a la web). |
| `descarga.html` | La descarga: el botón, cómo se abre, el aviso de Windows, los requisitos y las preguntas frecuentes. |
| `novedades.html` | Lo que ha cambiado en cada versión. |
| `ayuda.html`, `pc-lento.html`, `disco-lleno.html`, `programas-inicio.html` | Ayuda que sirve sin tener el programa: la entrada (`ayuda.html`, en el menú) y qué mirar cuando el PC va lento, no le queda espacio o tarda en encender. Las cuatro salen de `ayuda.py`. |
| `404.html` | La página que sale si alguien abre una dirección que no existe. |
| `assets/argilum.css` | Todos los estilos: colores, letra, tamaños y movimiento (la sección 21). Los colores son los del programa. |
| `assets/web.js` | El tema claro u oscuro (el nuevo se abre en círculo), el menú del móvil, el índice que se marca al bajar, la sombra de la cabecera y la aparición suave de los bloques. |
| `assets/ventana.js` | La ventana de ejemplo: cada pantalla, la ventana de permiso, el historial y las cuentas de Medidas. |
| `assets/ejemplo.js` | Los datos inventados del equipo de ejemplo (los de las pruebas del programa). |
| `assets/og.png` | La imagen que sale al compartir el enlace en redes o en mensajería. |
| `assets/probadores.js`, `descargas/` | La descarga para probadores: pide la contraseña y descifra el archivo. |
| `favicon.*`, `apple-touch-icon.png`, `assets/icono-*.png`, `assets/logo.svg` | El logo, dibujado como el icono del programa. |
| `herramientas/` | Lo que no es la web en sí: el generador de las páginas y las pruebas automáticas. Se publica también, pero no enlazado. |
| `CNAME` | El dominio, argilum.com. No hay que tocarlo. |
| `.nojekyll`, `robots.txt`, `sitemap.xml`, `site.webmanifest` | Archivos para GitHub Pages y los buscadores. |

## Cambios habituales

- **Cómo se hacen las páginas:** los `.html` los escriben los scripts de Python de
  `herramientas/generador/` (léete su `LEEME.md`). La cabecera, el menú y el pie están una sola vez,
  en `plantilla.py`, y cada página tiene su script. Para cambiar un texto, cámbialo en el script
  de esa página y ejecuta `python herramientas/generador/todo.py`, que vuelve a escribir todas.
  Si cambias un `.html` a mano, lleva el mismo cambio a su script, o se perderá la próxima vez.
- **La descarga para probadores:** el `.zip` se publica cifrado en `descargas/`, y `assets/probadores.js`
  lo descifra en el navegador con la contraseña de probador. Para subir otro `.zip` o cambiar la
  contraseña: `python3 herramientas/descarga/cifrar.py ruta/al.zip VERSIÓN` (necesita `cryptography`) y
  después `todo.py`. **La contraseña no se escribe nunca en este repositorio, que es público.** Lo ya
  publicado sigue en el historial de git: cambiar la contraseña no protege los archivos anteriores.
- **Cuando sea para todo el mundo:** en `herramientas/generador/descarga.py`, cambiar el bloque
  `data-probadores` por un enlace normal al archivo, y los textos «para probadores» de `inicio.py`,
  `ayuda.py`, `guia.py`, `novedades.py`, `privacidad.py` y `preguntas.html`.
- **Una versión nueva:** añade una entrada arriba del todo en la lista `VERSIONES` de `novedades.py` (mientras esté vacía, la página solo dice que la primera versión llegará pronto) y cambia la versión
  en `descarga.py`, `inicio.py`, `guia.py` y `privacidad.py` (busca `0.1`).

- **Quién lo hace y cómo escribirte:** en `plantilla.py`, `AUTOR` y `CONTACTO`. Con `None` no se dice nada; al ponerlos, salen en el pie, la portada y la Descarga.

## Verla en tu ordenador antes de publicar

Abre una terminal en esta carpeta y ejecuta:

```
python -m http.server 8000
```

y entra en <http://localhost:8000>. (Con doble clic en `index.html` también se ve casi todo, pero
algunas cosas del navegador solo funcionan a través de una dirección.)

## Reglas de diseño

Las mismas que la ventana del programa (`docs/DISENO_VENTANA.md` en el proyecto de Argilum): los
colores de la app, letra Segoe UI, sin degradados (salvo el del propio logo), sin emojis, el dorado
solo para lo importante y sin palabras alarmistas ni exclamaciones. Una diferencia con el programa:
el movimiento de la web se ve siempre, también si el sistema pide menos (así lo decidió el
propietario el 16/12/2026). La web no carga nada de otros sitios y no usa cookies ni estadísticas.
