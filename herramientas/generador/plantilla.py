# Plantilla común de la web de Argilum: cabecera, menú, pie y <head> de cada página.
# Cada página se genera con pagina(...). Para cambiar el menú o el pie, se cambia aquí
# y se vuelven a generar todas (python3 todo.py).
import html as _html, json, pathlib, re

RAIZ = pathlib.Path(__file__).resolve().parents[2]  # la carpeta del repositorio

# Páginas del menú principal: (archivo, texto en el menú, texto largo).
MENU = [
    ('que-hace.html', 'Qué hace', 'Qué hace'),
    ('arreglos.html', 'Arreglos', 'Arreglos con tu permiso'),
    ('privacidad.html', 'Privacidad', 'Privacidad'),
    ('juegos.html', 'Juegos', 'Para quien juega'),
    ('guia.html', 'Guía', 'Guía de uso'),
]
DESCARGA = 'descarga.html'

AYUDA_INICIO = 'ayuda.html'

# Páginas que ayudan aunque no se tenga el programa: (archivo, texto del enlace).
AYUDA = [
    ('pc-lento.html', 'Mi PC va lento'),
    ('disco-lleno.html', 'El disco está lleno'),
    ('programas-inicio.html', 'Tarda en encender'),
]

# Quién hace Argilum y cómo escribirle. Con None, la web no dice nada.
AUTOR = 'Carlos González'
MOTIVO = 'Quiero ayudar a que tu PC vaya mejor sin vender humo, tanto si sabes de ordenadores como si no.'
CONTACTO = ('mailto:contacto@argilum.com', 'contacto@argilum.com')  # (dirección del enlace, texto), o None


def muestra_hallazgo(corta=False):
    """El primer hallazgo del equipo de ejemplo, como sale en la ventana. «corta», para la portada: sin
    la línea de comandos."""
    texto = (RAIZ / 'assets/ejemplo.js').read_text(encoding='utf-8')
    f = json.loads(texto[texto.index('window.ARGILUM_EJEMPLO = ') + 25:].rstrip().rstrip(';'))['diag']['findings'][0]
    e = lambda t: _html.escape(t, quote=False)
    hacer, comprobar = f['todo'], f'<p>{e(f["check"])}</p><p class="ap-datos">Datos: {e("; ".join(f["evidence"]))}</p>'
    if corta:
        hacer = hacer.replace(' (la sección Espacio de la ventana, o el comando argilum space)', '')
    return f'''<div class="ap ap--suelta" data-muestra-hallazgo><div class="ap-lista"><div class="ap-fila ap-hallazgo ap-hallazgo--aviso">
            <div class="ap-fila-boton" style="cursor:default;flex-wrap:wrap;row-gap:8px"><span class="ap-chip tono-aviso">{e(f["label"])}</span><span class="ap-fila-titulo">{e(f["title"])}</span><span class="ap-confianza">{e(f["confidence"])}</span></div>
            <div class="ap-detalle" style="padding-left:16px">
              <div class="ap-que-hacer"><span class="ap-etiqueta">Qué hacer</span><p>{e(hacer)}</p></div>
              <div class="ap-detalle-columnas"><div><span class="ap-etiqueta">Qué significa</span><p>{e(f["meaning"])}</p></div><div><span class="ap-etiqueta">Por qué importa</span><p>{e(f["impact"])}</p></div></div>
              <div class="ap-secundario"><span class="ap-etiqueta">Cómo comprobarlo</span>{comprobar}</div>
            </div>
          </div></div></div>'''


def quien():
    """«Argilum lo hace …» y el contacto, para el pie, la portada y la Descarga; vacío si no se ha puesto."""
    if not AUTOR:
        return ''
    escribir = f' ¿Una duda o un fallo? Escribe a <a href="{CONTACTO[0]}">{CONTACTO[1]}</a>.' if CONTACTO else ''
    return f'Argilum lo hace {AUTOR}.{escribir}'


def motivo():
    """Por qué lo hace, con sus palabras, para la portada y la Descarga; vacío si no se ha puesto."""
    return f'<blockquote class="motivo"><p>«{MOTIVO}»</p></blockquote>' if AUTOR and MOTIVO else ''


# Orden de lectura, para los enlaces «Anterior» y «Siguiente» al final de cada página.
SECUENCIA = [('index.html', 'Inicio')] + [(a, largo) for a, _, largo in MENU] + [(DESCARGA, 'Descarga')]

ICONO_DESCARGA = '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'
ICONO_ANTERIOR = '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
ICONO_SIGUIENTE = '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'


def logo(id_degradado):
    return (f'<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="{id_degradado}" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#1B2D54"/><stop offset="1" stop-color="#0D172E"/></linearGradient></defs>'
            f'<rect x="4" y="4" width="92" height="92" rx="22" fill="url(#{id_degradado})"/>'
            '<polyline points="27,80 50,20 73,80" fill="none" stroke="#FFC44D" stroke-width="11.6" stroke-linecap="round" stroke-linejoin="round"/>'
            '<circle cx="50" cy="60" r="8.5" fill="#F6F2E2"/></svg>')


def tema(cabecera):
    clase = 'tema tema--cabecera' if cabecera else 'tema'
    auto = 'Automático: el mismo que tu sistema' if cabecera else 'Automático'
    return f'''<div class="{clase}" role="radiogroup" aria-label="Tema de la web">
      <button type="button" role="radio" aria-checked="true" data-tema-valor="auto" title="{auto}"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg><span class="oculto-visual">Automático</span></button>
      <button type="button" role="radio" aria-checked="false" tabindex="-1" data-tema-valor="claro" title="Claro"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg><span class="oculto-visual">Claro</span></button>
      <button type="button" role="radio" aria-checked="false" tabindex="-1" data-tema-valor="oscuro" title="Oscuro"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><span class="oculto-visual">Oscuro</span></button>
    </div>'''


def enlace(archivo, base):
    """Dirección de una página: './' o '/' para la portada, 'x.html' o '/x.html' para las demás."""
    if archivo == 'index.html':
        return base or './'
    return base + archivo


def actual_attr(archivo, actual):
    if archivo == AYUDA_INICIO and actual in [a for a, _ in AYUDA]:
        return ' aria-current="true"'  # dentro de ese apartado, pero no es esa página
    return ' aria-current="page"' if archivo == actual else ''


def cabecera(actual, base):
    items = '\n'.join(f'        <li><a href="{enlace(a, base)}"{actual_attr(a, actual)}>{corto}</a></li>' for a, corto, _ in MENU)
    movil = '\n'.join(
        [f'        <li><a href="{enlace("index.html", base)}"{actual_attr("index.html", actual)}>Inicio</a></li>']
        + [f'        <li><a href="{enlace(a, base)}"{actual_attr(a, actual)}>{largo}</a></li>' for a, _, largo in MENU]
        + [f'        <li><a href="{enlace(AYUDA_INICIO, base)}"{actual_attr(AYUDA_INICIO, actual)}>Ayuda con tu PC</a></li>']
        + [f'        <li><a href="{enlace("novedades.html", base)}"{actual_attr("novedades.html", actual)}>Novedades</a></li>'])
    return f'''<a class="saltar" href="#contenido">Saltar al contenido</a>

<header class="cabecera">
  <div class="contenedor cabecera-fila">
    <a class="marca" href="{enlace('index.html', base)}">
      {logo('logo-fondo')}
      <span>Argilum</span>
    </a>
    <nav class="menu-principal" aria-label="Principal">
      <ul>
{items}
        <li><a href="{enlace(AYUDA_INICIO, base)}"{actual_attr(AYUDA_INICIO, actual)}>Ayuda</a></li>
        <li><a href="{enlace('novedades.html', base)}"{actual_attr('novedades.html', actual)}>Novedades</a></li>
        <li class="menu-descarga"><a href="{enlace(DESCARGA, base)}"{actual_attr(DESCARGA, actual)}>{ICONO_DESCARGA}Descarga</a></li>
      </ul>
    </nav>
    {tema(True)}
    <button class="menu-boton" type="button" aria-expanded="false" aria-controls="menu-movil"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span class="menu-boton-texto">Menú</span></button>
  </div>
  <div class="menu-movil" id="menu-movil">
    <div class="contenedor">
      <ul>
{movil}
      </ul>
      <div class="menu-movil-tema">
        <span>Tema de la web</span>
        {tema(False)}
      </div>
    </div>
  </div>
</header>'''


def pie(actual, base):
    enlaces = [(a, largo if a == 'guia.html' else corto) for a, corto, largo in MENU] + [('novedades.html', 'Novedades'), (DESCARGA, 'Descarga')]
    items = '\n'.join(f'          <li><a href="{enlace(a, base)}"{actual_attr(a, actual)}>{t}</a></li>' for a, t in enlaces)
    ayuda = '\n'.join(f'          <li><a href="{enlace(a, base)}"{actual_attr(a, actual)}>{t}</a></li>' for a, t in AYUDA)
    autor = f'\n        <p class="pie-descripcion">{quien()}</p>' if quien() else ''
    return f'''<footer class="pie">
  <div class="contenedor">
    <div class="pie-fila">
      <div>
        <a class="marca" href="{enlace('index.html', base)}">{logo('logo-pie')}<span>Argilum</span></a>
        <p class="pie-descripcion">Diagnóstico para PC con Windows. Te explica lo que ve, sin usar internet, y solo arregla algo con tu permiso.</p>{autor}
      </div>
      <nav class="pie-enlaces" aria-label="Pie de página">
        <div>
          <p class="pie-titulo">Argilum</p>
          <ul>
{items}
          </ul>
        </div>
        <div>
          <p class="pie-titulo"><a href="{enlace(AYUDA_INICIO, base)}"{actual_attr(AYUDA_INICIO, actual) if actual == AYUDA_INICIO else ""}>Ayuda con tu PC</a></p>
          <ul>
{ayuda}
          </ul>
        </div>
      </nav>
    </div>
    <div class="pie-legal">
      <span>© 2026 Argilum. Todos los derechos reservados.</span>
      <span>Esta web no usa cookies ni estadísticas, y no carga nada de otros sitios.</span>
    </div>
  </div>
</footer>'''


def secuencia(actual, base):
    """Enlaces «Anterior» y «Siguiente», en el orden del menú."""
    nombres = [a for a, _ in SECUENCIA]
    if actual not in nombres or actual == 'index.html':
        return ''
    i = nombres.index(actual)
    partes = []
    if i > 0:
        a, t = SECUENCIA[i - 1]
        partes.append(f'    <a class="secuencia-anterior" href="{enlace(a, base)}" rel="prev"><span>{ICONO_ANTERIOR}Anterior</span><strong>{t}</strong></a>')
    if i + 1 < len(SECUENCIA):
        a, t = SECUENCIA[i + 1]
        partes.append(f'    <a class="secuencia-siguiente" href="{enlace(a, base)}" rel="next"><span>Siguiente{ICONO_SIGUIENTE}</span><strong>{t}</strong></a>')
    return '\n  <nav class="contenedor secuencia" aria-label="Seguir leyendo">\n' + '\n'.join(partes) + '\n  </nav>\n'


def cabeza(titulo, descripcion, ruta, absoluta=False, indexar=True, scripts=(), og_titulo=None, og_descripcion=None, extra=''):
    a = '/' if absoluta else ''
    url = 'https://argilum.com/' + ruta
    robots = '' if indexar else '\n<meta name="robots" content="noindex">'
    canon = f'\n<link rel="canonical" href="{url}">' if indexar else ''
    js = ''.join(f'\n<script src="{a}{s}" defer></script>' for s in scripts)
    return f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="{descripcion}">{canon}{robots}
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#F3F7FC" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#141619" media="(prefers-color-scheme: dark)">
<link rel="icon" href="{a}favicon.ico" sizes="32x32">
<link rel="icon" href="{a}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{a}apple-touch-icon.png">
<link rel="manifest" href="{a}site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="Argilum">
<meta property="og:title" content="{og_titulo or titulo}">
<meta property="og:description" content="{og_descripcion or descripcion}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="https://argilum.com/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="La ventana de Argilum con el resultado de un diagnóstico de ejemplo.">
<meta name="twitter:card" content="summary_large_image">
<script>(function(){{var d=document.documentElement;d.classList.add('js');try{{var t=localStorage.getItem('argilum-tema');if(t==='claro'||t==='oscuro')d.dataset.tema=t;}}catch(e){{}}
/* Paso entre páginas: si se corta (por ejemplo, al pulsar otro enlace muy deprisa), sin errores en la consola. Va aquí, y no en web.js, para estar listo antes de que la página se muestre. */
function c(e){{var v=e.viewTransition;if(!v)return;[v.ready,v.finished,v.updateCallbackDone].forEach(function(p){{if(p&&p.catch)p.catch(function(){{}});}});if(e.type==='pagereveal')window.argilumEntrada=v;}}
addEventListener('pageswap',c);addEventListener('pagereveal',c);
/* A veces el propio navegador cancela el paso entre páginas por dentro, sin dejar que la página lo vea: ese aviso tampoco va a la consola. */
addEventListener('unhandledrejection',function(e){{var r=e.reason;if(r&&r.name==='InvalidStateError'&&/[Tt]ransition/.test(r.message||''))e.preventDefault();}});}})();</script>
<link rel="stylesheet" href="{a}assets/argilum.css">{extra}
<script src="{a}assets/web.js" defer></script>{js}
<script type="speculationrules">{{"prefetch":[{{"where":{{"href_matches":"/*"}},"eagerness":"moderate"}}]}}</script>
</head>
<body>
'''


def unidades_juntas(html):
    """Una cifra y su unidad («1,5 GiB», «64 bits») no se separan al partir la línea. No toca etiquetas, <pre> ni <code>."""
    trozos = re.split(r'(<pre.*?</pre>|<code.*?</code>|<!--.*?-->|<[^>]+>)', html, flags=re.S)
    return ''.join(t if t.startswith('<') else re.sub(r'(\d) (%|GiB|MiB|GB|MHz|Hz|bits)\b', r'\1&nbsp;\2', t) for t in trozos)


def pagina(nombre, titulo, descripcion, cuerpo, actual=None, absoluta=False, indexar=True, scripts=(), og_titulo=None, og_descripcion=None, extra=''):
    base = '/' if absoluta else ''
    actual = actual if actual is not None else nombre
    ruta = '' if nombre == 'index.html' else nombre
    # Una opción no se parte por el guion: «--output», «--output RUTA» o la de dentro de una orden más larga.
    cuerpo = re.sub(r'<code>(--[\w-]+(?: [A-Z]+)?)</code>', r'<code class="junto">\1</code>', cuerpo)
    cuerpo = re.sub(r'<code>([^<]*?--[^<]*)</code>',
                    lambda m: '<code>' + re.sub(r'(--[\w-]+)', r'<span class="junto">\1</span>', m[1]) + '</code>', cuerpo)
    cuerpo = unidades_juntas(cuerpo)
    html = (cabeza(titulo, descripcion, ruta, absoluta, indexar, scripts, og_titulo, og_descripcion, extra)
            + cabecera(actual, base)
            + '\n\n<main id="contenido">\n' + cuerpo.strip('\n') + '\n' + secuencia(actual, base) + '</main>\n\n'
            + pie(actual, base) + '\n</body>\n</html>\n')
    (RAIZ / nombre).write_text(html, encoding='utf-8')
    print('escrito', nombre, len(html))
