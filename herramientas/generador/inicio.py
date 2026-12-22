import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina

JSON_LD = '''
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Argilum",
  "description": "Diagnóstico para PC con Windows: revisa el equipo y explica lo que ve, en palabras claras. No usa internet y solo arregla algo con permiso.",
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "Windows 10, Windows 11",
  "softwareVersion": "0.1.0",
  "inLanguage": "es",
  "url": "https://argilum.com/",
  "image": "https://argilum.com/assets/og.png"
}
</script>'''

def flecha():
    return '<svg class="icono paginas-flecha" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'


def con_flecha(titulo):
    """La flecha y la última palabra van juntas: si el título ocupa dos líneas, la flecha no se queda sola."""
    resto, _, ultima = titulo.rpartition(' ')
    return f'{resto} <span class="junto">{ultima}{flecha()}</span>'.strip()

PAGINAS = [
    ('que-hace.html', 'Qué hace', 'Los tres botones de Argilum y cómo te explica cada aviso que encuentra.',
     '<path d="M3 12h4l2-5 4 10 2-5h6"/>', ''),
    ('arreglos.html', 'Arreglos con tu permiso', 'Los dos únicos arreglos que puede hacer, cómo te pide permiso y lo que nunca hace.',
     '<path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/>', ''),
    ('privacidad.html', 'Privacidad', 'Lo que lee de tu equipo, lo que no lee nunca y por qué nada sale de él.',
     '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>', ''),
    ('juegos.html', 'Para quien juega', 'Qué revisa para los juegos, qué no puede saber y cómo comprobar si un cambio se nota.',
     '<path d="M7 9h10a4 4 0 0 1 3.9 4.9l-.6 2.6a2 2 0 0 1-3.4.9L15 15H9l-1.9 2.4a2 2 0 0 1-3.4-.9l-.6-2.6A4 4 0 0 1 7 9z"/><path d="M8 11v3M6.5 12.5h3M16 12.5h.01"/>', ''),
    ('guia.html', 'Guía de uso', 'El manual de Argilum, paso a paso: la ventana, los hallazgos, el historial y más.',
     '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v14a1.5 1.5 0 0 0-1.5-1.5h-5A1.5 1.5 0 0 1 4 17z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v14a1.5 1.5 0 0 1 1.5-1.5h5a1.5 1.5 0 0 0 1.5-1.5z"/>', ''),
    ('descarga.html', 'Descarga', 'La primera versión pública llegará pronto. Qué necesitas y cómo se abre.',
     '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', ' class="paginas-descarga"'),
]

items = '\n'.join(f'''        <li{clase}>
          <a href="{archivo}">
            <span class="paginas-icono"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true">{icono}</svg></span>
            <h3 class="paginas-titulo">{con_flecha(titulo)}</h3>
            <p class="paginas-texto">{texto}</p>
          </a>
        </li>''' for archivo, titulo, texto, icono, clase in PAGINAS)

cuerpo = r'''
  <!-- Apertura: qué es Argilum, y su ventana para probarla -->
  <section class="portada" aria-labelledby="titulo-portada" data-portada>
    <div class="contenedor">
      <div class="portada-texto">
        <p class="antetitulo">Diagnóstico para PC con Windows</p>
        <h1 id="titulo-portada">Entiende qué le pasa a tu PC, en palabras claras</h1>
        <p class="portada-entradilla">Argilum revisa tu equipo con Windows y te explica lo que ve: memoria, discos, espacio, tarjeta gráfica y programas que arrancan con Windows. Te dice qué conviene mirar, por qué y cómo hacerlo tú. Y si te propone un arreglo, antes te pide permiso.</p>
        <div class="portada-botones">
          <a class="boton boton--principal" href="#ventana">Probar la ventana de ejemplo</a>
          <a class="boton boton--secundario" href="descarga.html">Descarga: próximamente</a>
        </div>
        <ul class="hechos" aria-label="En pocas palabras">
          <li><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8.8a15 15 0 0 1 20 0M5.5 12.4a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01M3 3l18 18"/></svg>No usa internet</li>
          <li><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>Revisar no cambia nada</li>
          <li><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5V18a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-8l-2-2.5H4a1 1 0 0 0-1 1z"/></svg>Sin instalar nada ni ser administrador</li>
          <li><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>Para Windows 10 y 11</li>
        </ul>
      </div>

      <figure class="ventana-figura" id="ventana">
        <div class="ventana" data-ventana>
          <noscript><div class="sin-js-aviso"><p>La ventana de ejemplo necesita JavaScript para funcionar. El resto de la página se lee igual sin él.</p></div></noscript>
        </div>
        <figcaption class="ventana-pie">
          <strong>Esta es la ventana de Argilum, y se puede usar.</strong>
          <span>Pulsa «Revisar mi PC» o cualquier sección. Muestra un equipo de ejemplo con datos inventados, los de las pruebas del programa: no lee nada de tu ordenador.</span>
        </figcaption>
      </figure>
    </div>
  </section>

  <!-- Una página para cada cosa -->
  <section class="seccion seccion--banda" aria-labelledby="t-mirar">
    <div class="contenedor">
      <header class="seccion-cabeza aparece">
        <p class="antetitulo">Sigue por aquí</p>
        <h2 id="t-mirar">Qué conviene mirar</h2>
        <p>Cada apartado tiene su propia página. Empieza por el que más te interese.</p>
      </header>
      <ul class="paginas aparece">
ITEMS
      </ul>
    </div>
  </section>
'''.replace('ITEMS', items)

pagina('index.html', 'Argilum · Entiende qué le pasa a tu PC, en palabras claras',
       'Argilum revisa tu PC con Windows y te explica lo que ve, en palabras claras: memoria, discos, espacio, tarjeta gráfica y programas de inicio. No usa internet y solo arregla algo con tu permiso.',
       cuerpo, scripts=('assets/ejemplo.js', 'assets/ventana.js'),
       og_descripcion='Revisa tu PC con Windows y te explica lo que ve. No usa internet y solo arregla algo con tu permiso.',
       extra=JSON_LD)
