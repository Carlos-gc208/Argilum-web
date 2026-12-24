import sys, json, pathlib; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina, ICONO_DESCARGA, RAIZ, logo, quien, motivo

# Versión, tamaño y huella del .zip para probadores. Lo escribe herramientas/descarga/cifrar.py.
ZIP = json.loads((RAIZ / 'descargas/probadores.json').read_text(encoding='utf-8'))

# Las preguntas frecuentes (antes en la portada).
PREGUNTAS = (pathlib.Path(__file__).resolve().parent / 'preguntas.html').read_text(encoding='utf-8')

cuerpo = r'''
  <section class="seccion seccion--inicio" aria-labelledby="t-pagina">
    <div class="contenedor">
      <header class="pagina-cabeza">
        <p class="antetitulo">Descarga</p>
        <h1 id="t-pagina">De momento, solo para probadores</h1>
        <p>Argilum está en fase de pruebas. Si eres probador, descárgalo aquí con la contraseña que te dieron.</p>
      </header>
      <div class="descarga">
        <div>
          <!-- El archivo publicado va cifrado con la contraseña de probador (assets/probadores.js y
               herramientas/descarga/cifrar.py). Cuando sea para todo el mundo, bastará un enlace normal al .zip. -->
          <div class="descarga-caja" data-probadores>
            <div class="descarga-producto">
              LOGO_DESCARGA
              <div>
                <p class="descarga-nombre">Argilum para Windows</p>
                <p class="descarga-estado">Versión ZIP_VERSION · para probadores</p>
              </div>
            </div>
            <p>Al pulsar el botón te pedirá la contraseña que te dieron.</p>
            <button type="button" class="boton boton--principal boton--grande necesita-js" data-abrir>ICONO_DESCARGADescargar Argilum</button>
            <noscript><p><strong>Para descargarlo hace falta JavaScript.</strong> Actívalo en tu navegador y recarga la página.</p></noscript>
            <form class="probador" novalidate hidden>
              <label for="clave-probador">Contraseña de probador</label>
              <input id="clave-probador" type="password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-describedby="clave-error">
              <p class="probador-error" id="clave-error" role="alert" data-error hidden></p>
              <label class="probador-ver"><input type="checkbox" data-ver> Mostrar la contraseña</label>
              <button type="submit" class="boton boton--principal boton--grande">ICONO_DESCARGADescargar</button>
              <p class="probador-estado" role="status" data-estado hidden></p>
              <progress aria-label="Descarga de Argilum" hidden></progress>
              <p class="descarga-detalle">La contraseña se comprueba en tu navegador: no se envía ni se guarda.</p>
            </form>
            <div class="probador-hecho" data-hecho tabindex="-1" hidden>
              <p><strong>Listo: ZIP_NOMBRE está en tus descargas.</strong></p>
              <ol>
                <li>Clic derecho en el archivo y «Extraer todo…».</li>
                <li>Entra en la carpeta «argilum» y abre <strong>ArgilumApp.exe</strong> con doble clic.</li>
                <li>Si Windows avisa, mira <a href="#aviso-windows">qué verás la primera vez</a>.</li>
              </ol>
              <button type="button" class="boton boton--texto" data-otra>Descargarlo otra vez</button>
            </div>
            <p class="descarga-detalle">Para Windows 10 y 11 de 64&nbsp;bits&nbsp;· unos ZIP_MB&nbsp;MB&nbsp;· sin&nbsp;instalación</p>
          </div>

          <div class="smartscreen" id="aviso-windows">
            <h2>Qué verás la primera vez que lo abras</h2>
            <p>Esta versión todavía no lleva firma digital, así que Windows puede decir «Windows protegió su PC». Si lo has descargado de esta página, pulsa «Más información» y después «Ejecutar de todas formas».</p>
            <p>Si Windows o tu antivirus no te dejan abrirlo, no apagues nada: cuéntaselo a quien te dio la contraseña. También es parte de la prueba.</p>
          </div>

          <div class="smartscreen">
            <h2>Cómo saber que es el original</h2>
            <p>El único sitio bueno para descargarlo es esta página. Si lo ves en otro, no lo abras.</p>
            <p>Para comprobarlo, pulsa con el botón derecho en el menú Inicio, abre Terminal (o PowerShell) y pega esto:</p>
            <pre class="huella"><code>Get-FileHash "$HOME\Downloads\ZIP_NOMBRE"</code></pre>
            <p>El código que sale (la huella SHA-256) tiene que ser este, sin importar las mayúsculas:</p>
            <pre class="huella"><code>ZIP_SHA</code></pre>
            <p>Y lo que promete sobre tus datos lo puedes <a href="privacidad.html#comprobarlo">comprobar tú</a>, sin fiarte de esta página.</p>
          </div>

          <h2 class="subtitulo descarga-titulo">En qué punto está</h2>
          <ul class="estado-proyecto">
            <li class="hecho">El programa funciona: revisa el equipo, el espacio y los juegos.<small>Es lo que ves en la <a href="./#ventana">ventana de ejemplo</a>, con los textos del programa.</small></li>
            <li class="hecho">Más de 4.000 pruebas automáticas, todas pasadas el 24 de diciembre de 2026.<small>Vigilan, entre otras cosas, que no use internet y que no cambie nada sin permiso.</small></li>
            <li class="hecho">Los primeros probadores ya pueden descargarlo.<small>Cada PC es distinto: ahora toca ver cómo va en los suyos.</small></li>
            <li>Falta decidir la firma digital y cerrar la licencia de uso.<small>La descarga para todo el mundo saldrá cuando esto esté. No hay fecha.</small></li>
          </ul>
        </div>
        <div>
          <h2 class="subtitulo">Lo que necesitas</h2>
          <dl class="requisitos">
            <dt>Sistema</dt><dd>Windows 10 u 11, de 64 bits</dd>
            <dt>Instalación</dt><dd>No hace falta<small>Es una carpeta: la descomprimes y abres ArgilumApp.exe con doble clic.</small></dd>
            <dt>Permisos</dt><dd>Tu usuario normal<small>No pide permisos de administrador.</small></dd>
            <dt>Internet</dt><dd>No lo usa</dd>
            <dt>Tamaño</dt><dd>Unos ZIP_MB MB el archivo .zip<small>Unos 62 MB una vez descomprimido.</small></dd>
            <dt>Para quitarlo</dt><dd>Borra su carpeta<small>Quedan tus ajustes y el historial: abajo, en «¿Cómo lo desinstalo?», tienes dónde están.</small></dd>
          </dl>
          <div class="mientras">
            <h2 class="subtitulo">Si no eres probador</h2>
            <ul>
              <li><a href="./#ventana">Prueba la ventana de ejemplo</a><span>Se usa aquí mismo, sin descargar nada.</span></li>
              <li><a href="pc-lento.html">Mi PC va lento: qué mirar</a><span>Los pasos, con lo que ya trae Windows.</span></li>
              <li><a href="disco-lleno.html">El disco está lleno: qué quitar</a><span>Y qué no conviene borrar a mano.</span></li>
            </ul>
          </div>QUIEN
        </div>
      </div>
    </div>
  </section>

  <!-- Preguntas frecuentes -->
  <section class="seccion seccion--banda" id="preguntas" aria-labelledby="t-preguntas">
    <div class="contenedor">
      <header class="seccion-cabeza aparece">
        <p class="antetitulo">Preguntas frecuentes</p>
        <h2 id="t-preguntas">Lo que suele preguntarse</h2>
      </header>
      PREGUNTAS
      <p class="texto-suave" style="margin-top:28px">¿Más dudas? La <a href="guia.html">guía de uso</a> lo explica todo, paso a paso.</p>
    </div>
  </section>
'''.replace('ZIP_VERSION', ZIP['version']).replace('ZIP_NOMBRE', ZIP['nombre']).replace('ZIP_SHA', ZIP['sha256']).replace('ZIP_MB', str(round(ZIP['bytes'] / 1e6))).replace('ICONO_DESCARGA', ICONO_DESCARGA).replace('LOGO_DESCARGA', logo('logo-descarga')).replace('PREGUNTAS', PREGUNTAS).replace('QUIEN', f'\n          <div class="quien"><h2 class="subtitulo">Quién lo hace</h2>{motivo()}<p>{quien()}</p></div>' if quien() else '')

pagina('descarga.html', 'Descargar Argilum para Windows 10 y 11: versión para probadores',
       'Descargar Argilum para Windows 10 y 11. De momento, solo para probadores con contraseña: en qué punto está y qué necesitas. Sin instalación, sin permisos de administrador y sin usar internet.',
       cuerpo, scripts=('assets/probadores.js',))
