import sys, pathlib; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina, ICONO_DESCARGA, logo, quien, motivo

# Las preguntas frecuentes (antes en la portada).
PREGUNTAS = (pathlib.Path(__file__).resolve().parent / 'preguntas.html').read_text(encoding='utf-8')

cuerpo = r'''
  <section class="seccion seccion--inicio" aria-labelledby="t-pagina">
    <div class="contenedor">
      <header class="pagina-cabeza">
        <p class="antetitulo">Descarga</p>
        <h1 id="t-pagina">Todavía no se puede descargar</h1>
        <p>Argilum está en fase de pruebas. Cuando salga, será una carpeta que descomprimes y abres con doble clic, sin instalación.</p>
      </header>
      <div class="descarga">
        <div>
          <!-- Cuando se publique: cambiar el <button ... disabled> de abajo por un enlace <a href="..."> al .zip,
               con las clases «boton boton--principal boton--grande» (sin «boton--apagado» ni «disabled»),
               y poner aquí la huella SHA-256 del archivo. -->
          <div class="descarga-caja">
            <div class="descarga-producto">
              LOGO_DESCARGA
              <div>
                <p class="descarga-nombre">Argilum para Windows</p>
                <p class="descarga-estado">Próximamente · versión 0.1</p>
              </div>
            </div>
            <p>Cuando esté lista la primera versión, este botón te dará el archivo, y aquí mismo tendrás un código para comprobar que es el original (su huella <span class="junto">SHA-256</span>).</p>
            <button type="button" class="boton boton--grande boton--apagado" disabled>ICONO_DESCARGADescargar Argilum · próximamente</button>
            <p class="descarga-detalle">Para Windows 10 y 11 de 64&nbsp;bits&nbsp;· unos 27&nbsp;MB&nbsp;· sin&nbsp;instalación</p>
          </div>

          <h2 class="subtitulo descarga-titulo">En qué punto está</h2>
          <ul class="estado-proyecto">
            <li class="hecho">El programa funciona: revisa el equipo, el espacio y los juegos.<small>Es lo que ves en la <a href="./#ventana">ventana de ejemplo</a>, con los textos del programa.</small></li>
            <li class="hecho">Más de 3.300 pruebas automáticas, todas pasadas el 22 de diciembre de 2026.<small>Vigilan, entre otras cosas, que no use internet y que no cambie nada sin permiso.</small></li>
            <li>Falta probarlo en más equipos.<small>Cada PC es distinto. Hasta entonces, no se reparte.</small></li>
            <li>Falta decidir la firma digital y cerrar la licencia de uso.<small>No hay fecha: saldrá cuando esto esté.</small></li>
          </ul>

          <div class="smartscreen">
            <h2>Cómo sabrás que es de fiar</h2>
            <p>El único enlace bueno será el de esta página. Si hoy lo ves para descargar en otro sitio, no lo abras: todavía no se reparte.</p>
            <p>Cuando salga, aquí tendrás tres cosas: la huella del archivo y cómo compararla en Windows, si lleva o no firma digital, y qué verás exactamente la primera vez que lo abras.</p>
            <p>Y lo que promete sobre tus datos lo podrás <a href="privacidad.html#comprobarlo">comprobar tú</a>, sin fiarte de esta página.</p>
          </div>
        </div>
        <div>
          <h2 class="subtitulo">Lo que necesitas</h2>
          <dl class="requisitos">
            <dt>Sistema</dt><dd>Windows 10 u 11, de 64 bits</dd>
            <dt>Instalación</dt><dd>No hace falta<small>Es una carpeta: la descomprimes y abres ArgilumApp.exe con doble clic.</small></dd>
            <dt>Permisos</dt><dd>Tu usuario normal<small>No pide permisos de administrador.</small></dd>
            <dt>Internet</dt><dd>No lo usa</dd>
            <dt>Tamaño</dt><dd>Unos 27 MB el archivo .zip<small>Unos 64 MB una vez descomprimido.</small></dd>
            <dt>Para quitarlo</dt><dd>Borra su carpeta<small>Quedan tus ajustes y el historial: abajo, en «¿Cómo lo desinstalo?», tienes dónde están.</small></dd>
          </dl>
          <div class="mientras">
            <h2 class="subtitulo">Mientras tanto</h2>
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
'''.replace('ICONO_DESCARGA', ICONO_DESCARGA).replace('LOGO_DESCARGA', logo('logo-descarga')).replace('PREGUNTAS', PREGUNTAS).replace('QUIEN', f'\n          <div class="quien"><h2 class="subtitulo">Quién lo hace</h2>{motivo()}<p>{quien()}</p></div>' if quien() else '')

pagina('descarga.html', 'Descargar Argilum para Windows 10 y 11: próximamente',
       'Descargar Argilum para Windows 10 y 11. Todavía en pruebas: en qué punto está y cómo será. Sin instalación, sin permisos de administrador y sin usar internet.',
       cuerpo)
