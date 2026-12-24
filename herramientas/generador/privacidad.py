import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina, CONTACTO

# Solo si la web da una dirección a la que escribir (CONTACTO en plantilla.py).
escribes = f'''            <li><strong>Si escribes a {CONTACTO[1]},</strong> tu dirección y tu mensaje se usan solo para contestarte. Puedes pedir que se borren cuando quieras.</li>
''' if CONTACTO else ''

SECCIONES = [
    ('en-una-frase', 'En una frase'),
    ('que-lee', 'Qué lee'),
    ('que-no-lee', 'Qué no guarda ni enseña nunca'),
    ('a-donde-va', 'A dónde va la información'),
    ('lo-que-revela', 'Lo que sí revela un informe'),
    ('errores', 'Errores'),
    ('permisos', 'Permisos'),
    ('comprobarlo', 'Cómo comprobarlo tú'),
    ('esta-web', 'Esta web'),
]
indice = '\n'.join(f'          <li><a href="#{i}">{t}</a></li>' for i, t in SECCIONES)

cuerpo = r'''
  <section class="seccion seccion--inicio" aria-labelledby="t-pagina">
    <div class="contenedor">
      <header class="pagina-cabeza">
        <p class="antetitulo">Privacidad</p>
        <h1 id="t-pagina">Lo que lee de tu equipo no sale de tu equipo</h1>
        <p>Argilum no usa internet, ni para enviar datos ni para nada más: el programa no puede abrir conexiones de red, y una prueba automática lo vigila. Lee lo justo para el diagnóstico y no hay estadísticas de uso, ni anónimas.</p>
      </header>
      <div class="dos-columnas">
        <div class="aparece">
          <div class="dato-par">
            <div>
              <h2>Lo que lee</h2>
              <ul class="lista">
                <li>La versión de Windows y el último arranque.</li>
                <li>El modelo del procesador, la memoria, los discos y la tarjeta gráfica.</li>
                <li>Los programas que más consumen y los que arrancan con Windows: solo sus nombres.</li>
                <li>Cuántos archivos temporales hay y cuánto ocupan.</li>
              </ul>
            </div>
            <div>
              <h2>Lo que nunca guarda ni enseña</h2>
              <ul class="lista">
                <li>Tu nombre de usuario ni el del equipo: solo los usa para poder ocultarlos.</li>
                <li>Rutas de tus carpetas con tu nombre.</li>
                <li>Números de serie: ni los lee.</li>
                <li>Tus archivos, correos o mensajes por dentro: no los abre.</li>
                <li>Contraseñas, cookies o historial de navegación: tampoco los lee.</li>
              </ul>
            </div>
          </div>
          <div class="escribe">
            <h2>Solo escribe tres cosas, todas en tu equipo</h2>
            <ol>
              <li><strong>El informe</strong>, si pulsas Guardar informe, en el archivo que tú elijas.</li>
              <li><strong>Tus ajustes</strong>: el tema y Solo mirar, en un archivo pequeño. Nada del equipo ni de ti.</li>
              <li><strong>El historial de arreglos</strong>, con fechas y cifras, sin nombres de archivos ni rutas.</li>
            </ol>
          </div>
          <p style="margin-top:20px"><a href="#detalle">Léelo punto por punto, con lo que hace esta web</a></p>
        </div>
        <div class="aparece">
          <div class="demo" id="ejemplo-ocultar">
            <div class="demo-cabeza"><span>Antes de compartir un informe</span></div>
            <div class="demo-cuerpo"><div class="ap ap--suelta" data-demo-ocultar></div></div>
            <p class="demo-pie">Argilum quita del informe tu nombre de usuario, el del equipo, las rutas de tus carpetas y los números de serie. Ese filtro no puede ser perfecto: míralo antes de enviarlo. Lo que sí dice es qué programas usas; con el interruptor, tampoco eso. El modelo del procesador, de la tarjeta gráfica y de los discos se mantiene: sin él, el informe no serviría.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="seccion seccion--linea" id="detalle" aria-labelledby="t-detalle">
  <div class="contenedor">
    <header class="seccion-cabeza">
      <p class="antetitulo">Punto por punto</p>
      <h2 id="t-detalle">Lo que Argilum lee, y lo que no</h2>
      <p>Escrito para quien use el programa, no para quien lo programa. Al final está también lo que hace esta web.</p>
      <p class="fecha">Versión del 23 de diciembre de 2026, para Argilum 0.1.0.</p>
    </header>

    <div class="con-indice">
      <nav class="indice" aria-labelledby="indice-titulo">
        <h2 id="indice-titulo">En esta página</h2>
        <ol>
INDICE
        </ol>
      </nav>

      <article class="prosa" data-plegable>
        <section id="en-una-frase" aria-labelledby="t-en-una-frase">
          <h2 id="t-en-una-frase">En una frase</h2>
          <p>Argilum mira tu equipo, te lo explica en pantalla y no se lleva nada: no usa internet, solo cambia algo si tú lo permites (sus pocos arreglos, uno a uno) y solo escribe el informe que tú le pidas guardar, donde tú digas, tus ajustes y el historial de los arreglos, los dos en tu equipo.</p>
        </section>

        <section id="que-lee" aria-labelledby="t-que-lee">
          <h2 id="t-que-lee">Qué lee Argilum</h2>
          <p>Solo lo que necesita para el informe:</p>
          <ul>
            <li><strong>Sistema:</strong> versión de Windows, si es de 64 bits y último arranque.</li>
            <li><strong>Procesador y memoria:</strong> modelo, núcleos, velocidad, memoria total y en uso, y el espacio del disco que Windows usa como memoria de apoyo. De cada módulo de memoria, su capacidad, tipo, velocidad, formato y en qué ranura está. Nunca su número de serie ni de pieza.</li>
            <li><strong>Discos:</strong> letra, sistema de archivos, tamaño, espacio usado y libre; y de cada disco físico, el modelo, si es SSD o disco duro, la conexión y el estado de salud que resume Windows. Nunca el número de serie.</li>
            <li><strong>Tarjeta gráfica:</strong> modelo, fabricante, versión y fecha del controlador, memoria (aproximada), y la resolución y la frecuencia que usa la pantalla.</li>
            <li><strong>Procesos:</strong> de los que más consumen, solo su nombre, el número que les da Windows, y cuánto procesador y memoria usan. Nunca con qué opciones se abrieron, en qué carpeta están ni quién los abrió.</li>
            <li><strong>Programas de inicio:</strong> el nombre de cada entrada registrada para arrancar con Windows, si es para todos los usuarios o para uno y si está activada o desactivada. Nunca el comando que ejecuta, el usuario ni la fecha en que se desactivó (Argilum la tiene delante al leer la marca de Windows y no la mira). Algunos programas antiguos solo están apuntados en el registro de Windows: ahí Argilum lee el nombre, descarta lo demás y no cambia nada.</li>
            <li><strong>Archivos temporales:</strong> cuántos hay y cuánto ocupan. No sus nombres ni su contenido.</li>
            <li><strong>Espacio en disco</strong> (Ver qué ocupa el disco): cuánto ocupa cada gran parte de la unidad del sistema y, dentro de las carpetas de aplicaciones y programas, los nombres de las carpetas que más ocupan (normalmente, nombres de programas y fabricantes).</li>
          </ul>
        </section>

        <section id="que-no-lee" aria-labelledby="t-que-no-lee">
          <h2 id="t-que-no-lee">Qué no guarda ni enseña nunca</h2>
          <p><strong>Tu nombre de usuario y el del equipo.</strong> Argilum los mira con un solo fin: reconocer las carpetas y los programas que los llevan y ocultar esos nombres. No los pone en el informe ni los guarda.</p>
          <p><strong>Rutas con tu nombre.</strong> En su lugar, los informes dicen «Descargas» o «Datos de tus aplicaciones».</p>
          <p>Y esto ni siquiera lo lee:</p>
          <ul>
            <li>Identificadores únicos del hardware (números de serie y similares).</li>
            <li>El contenido de ningún archivo, documento, correo o mensaje.</li>
            <li>Contraseñas, cookies, historial de navegación.</li>
          </ul>
          <p>Antes de dar por buena una versión, una prueba automática crea un informe y falla si encuentra en él el nombre de usuario, el del equipo o una ruta personal.</p>
        </section>

        <section id="a-donde-va" aria-labelledby="t-a-donde-va">
          <h2 id="t-a-donde-va">A dónde va la información</h2>
          <ul>
            <li><strong>A tu pantalla</strong> (ventana o línea de comandos) y, si pulsas «Copiar», a tu portapapeles. Nada más.</li>
            <li><strong>No usa internet.</strong> El código no puede abrir conexiones de red: una prueba automática lo impide.</li>
            <li><strong>No hay telemetría ni estadísticas de uso</strong>, ni anónimas. Si algún día Argilum quisiera recibir informes de error o de uso, sería una opción desactivada por defecto, explicada antes de activarla y cancelable.</li>
          </ul>
          <p>Argilum no guarda registros ni copias de los informes. <strong>Solo escribe tres cosas:</strong></p>
          <ol>
            <li><strong>El informe</strong>, y solo cuando tú lo pides («Guardar informe» en la ventana, <code>--output</code> en la línea de comandos), en el archivo que tú eliges. No sustituye uno existente sin tu permiso.</li>
            <li><strong>Tus ajustes de la ventana</strong> (el tema y «Solo mirar»), cuando los cambias en Ajustes, para recordarlos la próxima vez. Van en <code>%LOCALAPPDATA%\Argilum\ajustes.json</code> (la carpeta de datos locales donde los programas de Windows guardan sus ajustes) y contienen solo eso, por ejemplo <code>{"tema": "oscuro", "solo_mirar": false}</code>: nada del equipo ni de ti. Si nunca cambias un ajuste, no se crea. No usa el registro de Windows. Borrar la carpeta de Argilum no lo borra: está aparte, y puedes borrarlo tú cuando quieras.</li>
            <li><strong>El historial de los arreglos</strong>, en <code>%LOCALAPPDATA%\Argilum\historial\</code>: una línea por cada arreglo hecho, dejado para más tarde o que decidiste no tocar, con la fecha, qué arreglo era, qué hallazgo lo propuso y cifras (cuántos archivos, cuántos bytes, el espacio libre antes y después). Si un arreglo no se pudo terminar, también el tipo de error (por ejemplo, <code>OSError</code>), nunca su mensaje. Nunca nombres de archivos, rutas, tu nombre ni el del equipo: una prueba automática rechaza cualquier otra cosa. No sale del equipo y no va en los informes. Argilum solo añade líneas; tú puedes borrarlo cuando quieras. Lo ves en la sección Historial de la ventana, y «Guardar el historial» escribe una copia en texto donde tú elijas, igual que un informe y también sin nombres de archivos ni rutas.</li>
          </ol>
        </section>

        <section id="lo-que-revela" aria-labelledby="t-lo-que-revela">
          <h2 id="t-lo-que-revela">Lo que sí revela un informe</h2>
          <ul>
            <li><strong>Qué programas usas</strong> (nombres de procesos y de programas de inicio) y <strong>qué tienes instalado</strong> (nombres de carpetas en el detalle del espacio). Es información útil para el diagnóstico, y por eso se muestra por defecto, pero delata tus costumbres. Antes de enviar un informe a alguien, revísalo o genera la versión oculta: en la ventana, con el interruptor <strong>Ocultar nombres de programas</strong> de Inicio, antes de analizar; en la línea de comandos, con <code>--redact</code> (los procesos salen como «proceso oculto» y los programas como «Programa 1», «Programa 2»…).</li>
            <li><strong>El modelo de tu procesador, tarjeta gráfica y discos</strong> y las cifras. Eso no se oculta: sin ello el informe no sirve.</li>
            <li><strong>Quizá, un nombre personal que Argilum no reconozca.</strong> Oculta por su cuenta los que llevan tu nombre de usuario, el del equipo, una «@» o un código largo. Pero si una carpeta se llama, por ejemplo, como tu apodo, no puede saberlo. Echa un vistazo al informe antes de enviarlo.</li>
          </ul>
          <p>Puedes ver cómo queda un informe con los nombres ocultos en el <a href="#ejemplo-ocultar">ejemplo de arriba</a>.</p>
        </section>

        <section id="errores" aria-labelledby="t-errores">
          <h2 id="t-errores">Errores</h2>
          <p>Si algo falla por dentro, el informe dice qué tipo de error fue, pero no copia el mensaje de Windows, porque podría llevar una ruta con tu nombre.</p>
          <p>Hay una excepción, y la eliges tú: en la línea de comandos, la opción <code>--debug</code> enseña el error completo en la pantalla, y ahí sí puede salir una ruta con tu nombre. No va en el informe ni se guarda. Revísalo antes de copiárselo a alguien.</p>
        </section>

        <section id="permisos" aria-labelledby="t-permisos">
          <h2 id="t-permisos">Permisos</h2>
          <p>Argilum se ejecuta como usuario normal y no pide permisos de administrador. Por eso hay cosas que no puede medir del todo (la carpeta de Windows, los temporales del sistema) y el informe lo dice.</p>
        </section>

        <section id="comprobarlo" aria-labelledby="t-comprobarlo">
          <h2 id="t-comprobarlo">Cómo comprobarlo tú</h2>
          <p>No hace falta que te fíes de esta página. Con el programa delante, y con lo que trae Windows, puedes mirarlo:</p>
          <ol class="comprueba">
            <li><strong>Que no usa internet</strong>Abre el Monitor de recursos (búscalo en el menú Inicio) y entra en Red. Pulsa «Revisar mi PC» en Argilum: ArgilumApp.exe no aparece en la lista. Con internet desconectado, además, funciona igual.</li>
            <li><strong>Que el informe no lleva tu nombre</strong>Guárdalo, ábrelo con el Bloc de notas, pulsa <span class="junto">Ctrl + F</span> y busca tu nombre de usuario. Es texto normal: lo que ves es todo lo que hay.</li>
            <li><strong>Que solo guarda lo que dice</strong>Entra en <code>%LOCALAPPDATA%\Argilum</code>. Ahí están tus ajustes y el historial, y los dos se leen con el Bloc de notas.</li>
            <li><strong>Que el archivo es el original</strong>El día que se publique, la <a href="descarga.html">página de descarga</a> llevará su huella y cómo compararla.</li>
          </ol>
          <h3>Cómo se vigila por dentro</h3>
          <p>Estas promesas no dependen solo de la buena intención: el programa tiene pruebas automáticas que fallan si el código intenta usar la red, escribir archivos fuera de lo explicado arriba, cambiar el registro de Windows o enseñar un mensaje de error que no sea suyo.</p>
        </section>

        <section id="esta-web" aria-labelledby="t-esta-web">
          <h2 id="t-esta-web">Esta web</h2>
          <ul>
            <li><strong>No usa cookies, ni estadísticas, ni publicidad.</strong> No te pide ningún dato. Lo único que se escribe en ella es la contraseña de los probadores, en Descarga: se comprueba en tu navegador, no se envía y no se guarda.</li>
            <li><strong>No carga nada de otros sitios:</strong> ni letras, ni vídeos, ni programas de terceros. Todo sale de argilum.com.</li>
            <li><strong>Solo recuerda una cosa en tu navegador</strong>, si eliges el tema claro o el oscuro: esa palabra, con el nombre <code>argilum-tema</code>. Si vuelves a Automático, se borra.</li>
            <li><strong>La ventana de ejemplo funciona dentro de la página.</strong> No lee nada de tu ordenador, y lo que hagas en ella (el historial de ejemplo, las pasadas que escribas) se olvida al recargar o cerrar la página.</li>
ESCRIBES            <li><strong>Dónde está alojada:</strong> en GitHub Pages, un servicio de GitHub. Como hace cualquier servidor web, GitHub registra la dirección IP de quien visita la web, por seguridad, aunque no tenga cuenta en GitHub. Lo explican <a href="https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages">su página sobre GitHub Pages</a> y su <a href="https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement">declaración de privacidad</a>.</li>
          </ul>
        </section>
      </article>
    </div>
  </div>
  </section>
'''.replace('INDICE', indice).replace('ESCRIBES', escribes)

pagina('privacidad.html', 'Privacidad: qué lee Argilum de tu PC y qué no · Argilum',
       'Qué lee Argilum de tu equipo, qué no lee nunca y a dónde va la información: a ninguna parte. No usa internet ni tiene estadísticas de uso.',
       cuerpo, actual='privacidad.html', scripts=('assets/ejemplo.js', 'assets/ventana.js'))
