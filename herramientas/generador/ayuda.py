import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import json
from plantilla import pagina, AYUDA, AYUDA_INICIO, CONTACTO

# Páginas de ayuda: sirven sin tener el programa. Los pasos son de Windows (comprobados en la ayuda de
# Microsoft el 23/12/2026, enlazada al final de cada página) y los criterios, los mismos del programa.

MS_LENTO = ('https://support.microsoft.com/es-es/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows', 'Sugerencias para mejorar el rendimiento del PC')
MS_ESPACIO = ('https://support.microsoft.com/es-es/windows/experience/storage-filemanagement/free-up-drive-space-in-windows', 'Liberar espacio en unidades de disco')
MS_INICIO = ('https://support.microsoft.com/es-es/windows/experience/startup-boot/configure-startup-applications-in-windows', 'Configurar las aplicaciones de inicio')


def ruta(*partes):
    """Un camino por los menús de Windows: Configuración › Sistema › …"""
    return '<span class="camino">' + ' <i aria-hidden="true">›</i> '.join(f'<b>{p}</b>' for p in partes) + '</span>'


def dibujo(html, pie):
    """Un dibujo de cómo se ve en Windows. No es una captura: está hecho con HTML y los colores de la web."""
    return f'<figure class="dibujo"><div class="dibujo-hoja">{html}</div><figcaption>{pie}</figcaption></figure>'


def tabla(filas):
    # filas: (nombre, CPU, memoria, disco); la primera es la cabecera y la que más gasta va marcada.
    return '<div class="dibujo-tabla">' + ''.join(
        f'<span{" class=" + chr(34) + "dibujo-fuerte" + chr(34) if c.startswith("*") else ""}>{c.lstrip("*")}</span>' for f in filas for c in f) + '</div>'


def disco(nombre, ocupado, texto, lleno=False):
    return (f'<div class="dibujo-disco"><strong>{nombre}</strong><span class="dibujo-barra" aria-hidden="true"><i{" class=" + chr(34) + "lleno" + chr(34) if lleno else ""} style="width:{ocupado}%"></i></span>'
            f'<small>{texto}</small></div>')


def fila(nombre, detalle, encendido=None, valor=''):
    llave = '' if encendido is None else f'<span class="dibujo-valor">{"Activado" if encendido else "Desactivado"}</span><span class="dibujo-llave{" si" if encendido else ""}" aria-hidden="true"></span>'
    return f'<div class="dibujo-fila"><span>{nombre}<small>{detalle}</small></span>{f"<span class={chr(34)}dibujo-etiqueta{chr(34)}>{valor}</span>" if valor else ""}{llave}</div>'


TECLAS = '<kbd>Ctrl</kbd> + <kbd>Mayús</kbd> + <kbd>Esc</kbd>'


def ayuda(archivo, titulo_web, descripcion, h1, entradilla, corto, pasos, evitar, argilum, enlace_ventana, fuentes):
    lista = '\n'.join(f'''        <li class="ayuda-paso" id="paso-{n}">
          <h2>{t}</h2>
          {''.join(p if p.startswith('<figure') else f'<p>{p}</p>' for p in ps)}
        </li>''' for n, (t, ps) in enumerate(pasos, 1))
    no = '\n'.join(f'          <li>{x}</li>' for x in evitar)
    otras = '\n'.join(f'          <li><a href="{a}">{t}</a></li>' for a, t in AYUDA if a != archivo)
    ms = ' y '.join(f'<a href="{u}">{t}</a>' for u, t in fuentes)
    cuerpo = f'''
  <div class="contenedor">
    <header class="pagina-cabeza">
      <p class="antetitulo"><a href="{AYUDA_INICIO}">Ayuda con tu PC</a></p>
      <h1>{h1}</h1>
      <p>{entradilla}</p>
    </header>
    <div class="ayuda">
      <div class="ayuda-cuerpo">
        <p class="ayuda-corto"><strong>En corto.</strong> {corto}</p>
      <ol class="ayuda-pasos">
{lista}
      </ol>
        <section class="ayuda-no" aria-labelledby="t-no">
          <h2 id="t-no">Lo que no conviene hacer</h2>
          <ul class="lista">
{no}
          </ul>
        </section>
        <p class="ayuda-fuentes">Los pasos son los de Windows 11; donde Windows 10 cambia, lo decimos. De la ayuda de Microsoft: {ms}.</p>
      </div>
      <aside class="ayuda-lado" aria-label="Más ayuda">
        <div class="ayuda-argilum">
          <h2>Qué hace Argilum con esto</h2>
          <p>{argilum}</p>
          <a class="boton boton--principal" href="./#{enlace_ventana}">Probarlo en el ejemplo</a>
          <p class="pequeno">De momento, la <a href="descarga.html">descarga</a> es solo para probadores.</p>
        </div>
        <h2 class="ayuda-otras">También puede ayudarte</h2>
        <ul>
{otras}
        </ul>
      </aside>
    </div>
  </div>
'''
    migas = json.dumps({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'Argilum', 'item': 'https://argilum.com/'},
        {'@type': 'ListItem', 'position': 2, 'name': 'Ayuda con tu PC', 'item': 'https://argilum.com/' + AYUDA_INICIO},
        {'@type': 'ListItem', 'position': 3, 'name': h1, 'item': 'https://argilum.com/' + archivo}]}, ensure_ascii=False)
    pagina(archivo, titulo_web, descripcion, cuerpo, extra=f'\n<script type="application/ld+json">{migas}</script>')


ayuda('pc-lento.html', 'Mi PC con Windows va lento: qué mirar, paso a paso · Argilum',
      'Por qué va lento un PC con Windows y qué mirar, en orden: reiniciar, qué programa lo ocupa, el espacio libre, los programas de inicio, el disco y la memoria.',
      'Mi PC va lento: qué mirar primero',
      'Casi siempre es una de estas siete cosas. Van en orden: primero lo que cuesta un minuto, al final lo que cuesta dinero.',
      'Reinicia, mira qué programa está ocupando el equipo y comprueba que el disco no esté casi lleno. Si aun así va lento siempre, mira si Windows está en un disco duro antiguo.',
      [
          ('Reinicia de verdad', ['Elige <strong>Reiniciar</strong>, no Apagar. Con el inicio rápido de Windows, apagar y encender no siempre empieza de cero, y algunas actualizaciones solo terminan al reiniciar.']),
          ('Mira qué lo está ocupando ahora', [
              f'Pulsa {TECLAS} para abrir el <strong>Administrador de tareas</strong>. En <strong>Procesos</strong>, pulsa el título de la columna CPU, Memoria o Disco para poner arriba lo que más gasta.',
              dibujo(tabla([('Nombre', 'CPU', 'Memoria', 'Disco'), ('Navegador', '*62 %', '2.140 MB', '1 MB/s'), ('Antivirus', '6 %', '180 MB', '4 MB/s'), ('Música', '1 %', '210 MB', '0 MB/s')]),
                     'Dibujo de ejemplo. Aquí lo que ocupa el equipo es el navegador, con un 62 % del procesador.'),
              'Si es un programa que conoces y no lo estás usando, guarda lo que tengas abierto en él y ciérralo. Si no sabes qué es, no lo cierres: busca antes su nombre.']),
          ('Comprueba el espacio libre', ['Abre el Explorador de archivos y entra en <strong>Este equipo</strong>. Si la barra de C: está en rojo, queda poco sitio para trabajar y para actualizarse. Sigue por <a href="disco-lleno.html">El disco está lleno</a>.',
              dibujo(disco('Disco local (C:)', 94, '14,2 GB disponibles de 237 GB', True) + disco('Datos (D:)', 41, '548 GB disponibles de 931 GB'), 'Dibujo de ejemplo. C: está casi lleno; D: tiene sitio de sobra.')]),
          ('Quita programas del arranque', ['Si lo peor es al encender, suele ser esto: muchos programas que se abren a la vez. Se desactivan en dos minutos y se pueden volver a activar: <a href="programas-inicio.html">Tarda en encender</a>.']),
      ('Descarta un virus', [f'Haz un <strong>Examen rápido</strong> con el antivirus de Windows: {ruta("Configuración", "Privacidad y seguridad", "Seguridad de Windows", "Protección contra virus y amenazas")}.', f'En Windows 10: {ruta("Configuración", "Actualización y seguridad", "Seguridad de Windows")}.']),
          ('Mira si tienes un SSD o un disco duro', [
              'En el Administrador de tareas, entra en <strong>Rendimiento</strong> y pulsa el disco donde está C:. Pone <strong>SSD</strong> o <strong>HDD</strong>.',
              dibujo(fila('Disco 0 (C:)', 'Windows está aquí', valor='HDD') + fila('Disco 1 (D:)', 'Archivos', valor='SSD'), 'Dibujo de ejemplo. Este equipo saldría ganando con Windows en el SSD.'),
              'Si pone HDD, Windows está en un disco duro mecánico, mucho más lento. Cambiarlo por un SSD es de lo que más se nota en un equipo antiguo. Antes de cambiar nada, haz una copia de tus archivos en otro disco o en la nube.']),
          ('Mira si te falta memoria', ['En <strong>Rendimiento</strong>, <strong>Memoria</strong>, con tus programas de siempre abiertos. Si sigue por encima del 90 % durante varios minutos, el equipo va justo. Con menos de 8 GB es fácil que pase: cierra lo que no uses o mira en la web del fabricante si se puede ampliar.']),
          ],
      ['Instalar «limpiadores» o «aceleradores» que prometen milagros: algunos cambian ajustes sin decirte cuáles.',
       'Limpiar el registro de Windows. No acelera el equipo y puede estropear algo.',
       'Cambiar varias cosas a la vez: si mejora o empeora, no sabrás cuál fue.'],
      'Mira de una vez el espacio, el disco, la memoria, el arranque y los días sin reiniciar, y te dice qué pesa más en tu equipo. No busca virus.',
      'ventana-diagnostico', [MS_LENTO])

ayuda('disco-lleno.html', 'Disco C: lleno en Windows: qué ocupa espacio y qué quitar · Argilum',
      'Cómo ver qué ocupa espacio en el disco C: de Windows y qué quitar primero: papelera, descargas, temporales y programas. Y lo que no conviene borrar.',
      'El disco está lleno: qué quitar y qué no',
      'Primero mira qué ocupa. Después quita lo que seguro que sobra. Todo se puede hacer con lo que ya trae Windows.',
      'Vacía la papelera, revisa Descargas y usa las Recomendaciones de limpieza de Windows. No borres a mano nada de la carpeta Windows.',
      [
          ('Mira qué ocupa', [f'Entra en {ruta("Configuración", "Sistema", "Almacenamiento")}. Windows reparte lo ocupado por tipos: aplicaciones, documentos, archivos temporales… Pulsa uno para ver el detalle.',
              dibujo(disco('Aplicaciones instaladas', 68, '118 GB') + disco('Archivos temporales', 15, '26,4 GB') + disco('Documentos', 6, '9,8 GB'), 'Dibujo de ejemplo. Lo primero que mirar serían las aplicaciones.')]),
          ('Vacía la papelera', ['Lo que borras sigue ocupando sitio hasta que la vacías. Ábrela, comprueba que no hay nada que quieras y pulsa <strong>Vaciar Papelera de reciclaje</strong>.']),
          ('Revisa la carpeta Descargas', ['Suele estar llena de instaladores y archivos que se usaron una vez. En el Explorador de archivos, ordénala por <strong>Tamaño</strong> y empieza por los grandes.']),
          ('Usa las Recomendaciones de limpieza', [
              f'En Windows 11: {ruta("Configuración", "Sistema", "Almacenamiento", "Recomendaciones de limpieza")}. Te enseña temporales, archivos grandes o sin usar y programas que no abres. Marcas lo que quieras y pulsas el botón de limpiar.',
              'Ojo: si aparece la carpeta Descargas en la lista, márcala solo si ya la has revisado.',
              f'En Windows 10: {ruta("Configuración", "Sistema", "Almacenamiento", "Archivos temporales")}.']),
          ('Desinstala lo que no uses', [f'{ruta("Configuración", "Aplicaciones", "Aplicaciones instaladas")}. Ordena por tamaño: los juegos suelen estar arriba del todo. Desinstálalos desde ahí, no borrando su carpeta. En Windows 10 se llama <strong>Aplicaciones y características</strong>.',
              'Ojo con las partidas: algunos juegos las guardan solo en tu equipo. Antes de quitar uno, mira si el juego o su tienda las tiene en la nube.']),
          ('Si usas OneDrive, deja archivos solo en la nube', ['En el Explorador, clic derecho en una carpeta de OneDrive y <strong>Liberar espacio</strong>. Los archivos siguen ahí y se descargan al abrirlos, así que necesitarás internet.',
              '<strong>No es lo mismo que Eliminar.</strong> Si borras un archivo de OneDrive, se borra también de la nube y de tus otros equipos.']),
      ],
      ['Borrar a mano dentro de <strong>Windows</strong>, <strong>Archivos de programa</strong> o <strong>AppData</strong>: algo puede dejar de funcionar.',
       'Borrar archivos que no sabes qué son solo porque ocupan mucho.',
       'Vaciar la unidad pequeña que se llama Recovery o Recuperación: sirve para restaurar el equipo.'],
      'Mide las carpetas de la unidad de Windows y las ordena de mayor a menor, con lo que hay dentro de las grandes. Puede mandar a la papelera los temporales antiguos, si le das permiso.',
      'ventana-espacio', [MS_ESPACIO])

ayuda('programas-inicio.html', 'El PC tarda en encender: quitar programas del inicio de Windows · Argilum',
      'Cómo desactivar los programas que se abren solos al encender Windows, cuáles conviene dejar y cómo volver atrás. No se desinstala nada.',
      'Tarda en encender: quita programas del inicio',
      'Muchos programas se apuntan solos para abrirse con Windows. Puedes quitarlos de ahí sin desinstalarlos, y volver atrás cuando quieras.',
      f'Ve a {ruta("Configuración", "Aplicaciones", "Inicio")}, apaga los que no necesites nada más encender y reinicia.',
      [
          ('Abre la lista', [
              f'{ruta("Configuración", "Aplicaciones", "Inicio")}. Cada programa tiene un interruptor y, al lado, cuánto pesa en el arranque: sin impacto, bajo, medio o alto.',
              dibujo(fila('Lanzador de juegos', 'Impacto alto', False) + fila('Música', 'Impacto medio', False) + fila('Seguridad de Windows', 'Impacto bajo', True), 'Dibujo de ejemplo. El programa de seguridad se queda encendido.'),
              f'También está en el Administrador de tareas ({TECLAS}), en <strong>Aplicaciones de arranque</strong>. En Windows 10 se llama <strong>Inicio</strong>.']),
          ('Decide cuáles apagas', [
              '<strong>Suelen sobrar:</strong> lanzadores de juegos, programas de música, chats que no uses a diario y actualizadores.',
              '<strong>Mejor dejarlos:</strong> el antivirus, el sonido, el panel táctil o el teclado del portátil, y la copia de seguridad o la nube si dependes de ella.',
              '¿No sabes qué es? Déjalo encendido y busca su nombre antes.']),
          ('Apaga y reinicia', ['Empieza por los de impacto alto. El programa sigue instalado: lo abres tú cuando lo necesites.']),
          ('Si echas algo en falta', ['Vuelve a la misma lista y enciende su interruptor. No se ha perdido nada.']),
          ('Si sigue tardando', ['Lo más probable es que Windows esté en un disco duro antiguo en lugar de un SSD. Cómo mirarlo: <a href="pc-lento.html#paso-6">Mi PC va lento, paso 6</a>.']),
      ],
      ['Apagar el antivirus para ganar unos segundos.',
       'Desactivar servicios de Windows siguiendo una lista de internet: es otra cosa, y puede dejar algo sin funcionar.'],
      'Cuenta los programas que arrancan con Windows y te avisa si tienes 10 o más. Si quieres, te abre esa lista; apagarlos lo haces tú.',
      'ventana-diagnostico', [MS_INICIO])


# La entrada a la ayuda: ¿qué te pasa?
puertas = [
    ('pc-lento.html', 'Va lento', 'Siete cosas que mirar, de la más rápida a la más cara.', 'Qué mirar primero'),
    ('disco-lleno.html', 'No le queda espacio', 'Qué ocupa el disco, qué quitar primero y qué no tocar.', 'Qué quitar y qué no'),
    ('programas-inicio.html', 'Tarda en encender', 'Los programas que se abren solos con Windows y cómo pararlos.', 'Quitar programas del inicio'),
]
tarjetas = '\n'.join(f'      <li><h2>{t}</h2><p>{d}</p><a href="{a}">{e}</a></li>' for a, t, d, e in puertas)
escribir = f'<p>Si algo de estas páginas no se entiende o no coincide con lo que ves, escribe a <a href="{CONTACTO[0]}">{CONTACTO[1]}</a>.</p>' if CONTACTO else ''
pagina(AYUDA_INICIO, 'Ayuda con tu PC con Windows: lento, lleno o tarda en encender · Argilum',
       'Qué mirar cuando un PC con Windows va lento, no le queda espacio o tarda en encender. Pasos claros con lo que ya trae Windows, sin descargar nada.',
       f'''
  <div class="contenedor">
    <header class="pagina-cabeza">
      <p class="antetitulo">Ayuda con tu PC</p>
      <h1>¿Qué le pasa a tu PC?</h1>
      <p>Pasos claros con lo que ya trae Windows. No hace falta descargar nada, ni siquiera Argilum.</p>
    </header>
    <ul class="ayuda-puertas">
{tarjetas}
    </ul>
    <div class="ayuda-otros">
      <h2>Si no es exactamente eso</h2>
      <dl>
        <dt>Va lento solo a ratos</dt><dd>Míralo justo cuando pase: <a href="pc-lento.html#paso-2">qué programa lo está ocupando</a>.</dd>
        <dt>Windows no se actualiza porque falta sitio</dt><dd>Empieza por la papelera y las <a href="disco-lleno.html#paso-4">Recomendaciones de limpieza</a>.</dd>
        <dt>Va lento desde que instalaste algo</dt><dd>Mira si ese programa <a href="programas-inicio.html">se abre solo con Windows</a>. Si no lo usas, desinstálalo.</dd>
        <dt>Va lento solo en los juegos</dt><dd>En <a href="juegos.html">Para quien juega</a> está qué puede influir y cómo medir si un cambio se nota.</dd>
      </dl>
      <h2>Cuándo no seguir por tu cuenta</h2>
      <p>Si el disco hace ruidos raros, Windows avisa de un fallo en él, o el equipo se apaga solo, copia primero lo importante a otro disco o a la nube. Después, enséñaselo a alguien que entienda.</p>
      {escribir}
    </div>
  </div>
''')
