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
| `404.html` | La página que sale si alguien abre una dirección que no existe. |
| `assets/argilum.css` | Todos los estilos: colores, letra, tamaños y movimiento (la sección 21). Los colores son los del programa. |
| `assets/web.js` | El tema claro u oscuro (el nuevo se abre en círculo), el menú del móvil, el índice que se marca al bajar, la sombra de la cabecera y la aparición suave de los bloques. |
| `assets/ventana.js` | La ventana de ejemplo: cada pantalla, la ventana de permiso, el historial y las cuentas de Medidas. |
| `assets/ejemplo.js` | Los datos inventados del equipo de ejemplo (los de las pruebas del programa). |
| `assets/og.png` | La imagen que sale al compartir el enlace en redes o en mensajería. |
| `favicon.*`, `apple-touch-icon.png`, `assets/icono-*.png`, `assets/logo.svg` | El logo, dibujado como el icono del programa. |
| `CNAME` | El dominio, argilum.com. No hay que tocarlo. |
| `.nojekyll`, `robots.txt`, `sitemap.xml`, `site.webmanifest` | Archivos para GitHub Pages y los buscadores. |

## Cambios habituales

- **Un texto:** búscalo en el `.html` que toque y cámbialo. La cabecera (con el menú) y el pie se
  repiten en todas las páginas: si cambias uno, cámbialo en todas.
- **Cuando haya descarga:** en `descarga.html`. El botón está desactivado (`aria-disabled="true"`):
  hay que convertirlo en un enlace al archivo y poner su huella SHA-256 (hay una nota en el propio
  archivo). Cambia también el botón «Descarga: próximamente» de `index.html` y la pregunta
  frecuente sobre el aviso de Windows si deja de hacer falta.
- **Una versión nueva:** añade una entrada arriba del todo en `novedades.html` y cambia la versión
  en `descarga.html` y `index.html` (busca `0.1`), en `guia.html` y en `privacidad.html`.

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
