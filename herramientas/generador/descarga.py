import sys, pathlib; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina, ICONO_DESCARGA, logo, quien

# Las preguntas frecuentes (antes en la portada).
PREGUNTAS = (pathlib.Path(__file__).resolve().parent / 'preguntas.html').read_text(encoding='utf-8')

cuerpo = r'''
  <section class="seccion seccion--inicio" aria-labelledby="t-pagina">
    <div class="contenedor">
      <header class="pagina-cabeza">
        <p class="antetitulo">Descarga</p>
        <h1 id="t-pagina">La primera versión pública llegará pronto</h1>
        <p>Argilum está en fase de pruebas. Será una carpeta que descomprimes y abres con doble clic, sin instalación.</p>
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
            <p>Todavía no se puede descargar. Cuando esté lista, este botón te dará el archivo, y aquí mismo tendrás un código para comprobar que es el original (su huella <span class="junto">SHA-256</span>).</p>
            <button type="button" class="boton boton--grande boton--apagado" disabled>ICONO_DESCARGADescargar Argilum · próximamente</button>
            <p class="descarga-detalle">Para Windows 10 y 11 de 64&nbsp;bits&nbsp;· unos 27&nbsp;MB&nbsp;· sin&nbsp;instalación</p>
          </div>

          <h2 class="subtitulo descarga-titulo">Cómo se abre</h2>
          <ol class="pasos">
            <li><span>Descomprime el archivo .zip en cualquier carpeta, por ejemplo en tu Escritorio: clic derecho en el .zip y «Extraer todo…».</span></li>
            <li><span>Entra en la carpeta «argilum» y abre <strong>ArgilumApp.exe</strong> con doble clic.</span></li>
            <li><span>Pulsa «Revisar mi PC». Tarda unos segundos.</span></li>
          </ol>

          <div class="smartscreen">
            <h2>Si Windows avisa la primera vez</h2>
            <p>Windows puede mostrar «Windows protegió su PC» o decir que el editor es desconocido. Sale porque el programa todavía no tiene firma digital, algo habitual en programas nuevos, no porque se haya encontrado nada malo. Para abrirlo igualmente:</p>
            <ol>
              <li>Pulsa «Más información».</li>
              <li>Pulsa «Ejecutar de todas formas».</li>
            </ol>
            <p style="margin-top:10px">Descárgalo solo desde esta web: si lo has conseguido en otro sitio, no lo abras.</p>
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
'''.replace('ICONO_DESCARGA', ICONO_DESCARGA).replace('LOGO_DESCARGA', logo('logo-descarga')).replace('PREGUNTAS', PREGUNTAS).replace('QUIEN', f'\n          <div class="quien"><h2 class="subtitulo">Quién lo hace</h2><p>{quien()}</p></div>' if quien() else '')

pagina('descarga.html', 'Descargar Argilum para Windows 10 y 11: próximamente',
       'Descargar Argilum para Windows 10 y 11. La primera versión pública llegará pronto: sin instalación, sin permisos de administrador y sin usar internet.',
       cuerpo)
