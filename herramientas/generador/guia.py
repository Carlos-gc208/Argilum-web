import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina

SECCIONES = [
    ('que-es', 'Qué es y qué no hace'),
    ('abrir', 'Abrir Argilum'),
    ('la-ventana', 'La ventana'),
    ('arreglos', 'Arreglos con tu permiso'),
    ('historial', 'El historial'),
    ('hallazgos', 'Cómo leer un hallazgo'),
    ('comprobaciones', 'Qué comprueba'),
    ('extranar', 'Cosas que pueden extrañar'),
    ('compartir', 'Antes de compartir un informe'),
    ('juegos', 'Revisión para juegos'),
    ('comparar', 'Comparar dos informes'),
    ('medidas', 'Saber si un cambio se nota'),
    ('comandos', 'Línea de comandos'),
    ('preguntas', 'Preguntas frecuentes'),
    ('si-falla', 'Si algo falla'),
]
indice = '\n'.join(f'          <li><a href="#{i}">{t}</a></li>' for i, t in SECCIONES)

cuerpo = r'''
  <div class="contenedor">
    <header class="pagina-cabeza">
      <p class="antetitulo">Guía de uso</p>
      <h1>Cómo se usa Argilum</h1>
      <p>Todo lo que hace la ventana, explicado para quien usa el programa, no para quien lo programa. Es el manual de Argilum, adaptado a la web.</p>
      <p class="fecha">Para la versión 0.1.0, que todavía no se ha publicado.</p>
    </header>

    <div class="con-indice">
      <nav class="indice" aria-labelledby="indice-titulo">
        <h2 id="indice-titulo">En esta guía</h2>
        <ol>
INDICE
        </ol>
      </nav>

      <article class="prosa">
        <section id="que-es" aria-labelledby="t-que-es">
          <h2 id="t-que-es">Qué es y qué no hace</h2>
          <p>Argilum mira tu equipo y te explica lo que ve: cuánta memoria y espacio tienes, cómo están los discos, qué versión de Windows usas y si hay algo que merezca tu atención.</p>
          <ul>
            <li><strong>Revisar no cambia nada.</strong> Analizar solo lee: no borra, no mueve, no cambia ajustes de Windows, no cierra programas y no instala nada. Cuando recomienda algo, te dice cómo hacerlo tú desde Windows.</li>
            <li><strong>Solo arregla con tu permiso, y muy poco.</strong> En la ventana puede hacer dos cosas de una lista cerrada, una a una y después de preguntarte: mandar a la papelera los temporales antiguos de tu usuario y abrirte la herramienta de Windows adecuada (lo explica <a href="#arreglos">Arreglos con tu permiso</a>). Nunca vacía la papelera ni borra nada para siempre. La línea de comandos sigue sin cambiar nada.</li>
            <li><strong>No usa internet.</strong> Nada de lo que lee sale de tu equipo.</li>
            <li><strong>No pide permisos de administrador.</strong> Por eso hay cosas que Windows no le deja ver; cuando pasa, el informe lo dice.</li>
            <li><strong>No promete que el equipo vaya más rápido.</strong> Te da datos y cuánto se fía de cada conclusión.</li>
          </ul>
        </section>

        <section id="abrir" aria-labelledby="t-abrir">
          <h2 id="t-abrir">Abrir Argilum</h2>
          <p>En la carpeta de Argilum hay dos programas:</p>
          <ul>
            <li><strong>ArgilumApp.exe</strong>: la ventana. Es el que usarás normalmente.</li>
            <li><strong>argilum.exe</strong>: lo mismo desde la <a href="#comandos">línea de comandos</a>.</li>
          </ul>
          <p>No hace falta instalar nada: se abre con doble clic. Los programas todavía no están firmados, así que es posible que Windows o tu antivirus te pidan confirmación la primera vez. En la <a href="descarga.html">página de descarga</a> se explica qué pulsar.</p>
          <p>Para quitarlo, borra la carpeta de Argilum. Borra también la carpeta <code>%LOCALAPPDATA%\Argilum</code>, si existe: ahí guarda tus ajustes y el historial de los arreglos (lo explica la pregunta <a href="#guarda-algo">¿Guarda algo por su cuenta?</a>).</p>
        </section>

        <section id="la-ventana" aria-labelledby="t-la-ventana">
          <h2 id="t-la-ventana">La ventana</h2>
          <p>A la izquierda están las secciones: <strong>Inicio</strong>, <strong>Diagnóstico</strong>, <strong>Espacio</strong>, <strong>Juegos</strong>, <strong>Comparar</strong>, <strong>Historial</strong> y, abajo, <strong>Ajustes</strong>. Se abre en Inicio, que tiene las tres acciones (con la ventana grande, van una al lado de otra). El botón de tres rayas, arriba a la izquierda, pliega la barra para dejar solo los iconos (al pasar el ratón por uno, sale su nombre); púlsalo otra vez para desplegarla. También funciona con el teclado (Tab hasta él y Espacio). Argilum se abre siempre con la barra desplegada.</p>
          <p>En Windows 11 no hay barra de título de otro color: los botones de <strong>minimizar</strong>, <strong>maximizar</strong> y <strong>cerrar</strong> están arriba a la derecha, dentro de la propia ventana, y funcionan como los de cualquier ventana de Windows 11 (al dejar el ratón sobre el de maximizar salen los diseños para colocar la ventana en la pantalla). La franja de arriba, también el logo y el nombre, sirve para arrastrar la ventana, y con doble clic la maximiza o la devuelve a su tamaño. El clic derecho en esa franja, o Alt+Espacio, abre el menú de la ventana: <strong>Restaurar</strong>, <strong>Minimizar</strong>, <strong>Maximizar</strong> y <strong>Cerrar</strong>. En Windows 10, la ventana tiene la barra de título de siempre.</p>
          <p>Las acciones de Inicio son:</p>
          <div class="tabla-desplazable">
            <table>
              <thead><tr><th scope="col">Acción</th><th scope="col">Qué hace</th><th scope="col">Cuánto tarda</th></tr></thead>
              <tbody>
                <tr><td><strong>Revisar mi PC</strong></td><td>El diagnóstico general del equipo (sección Diagnóstico)</td><td data-col="Cuánto tarda">Unos segundos</td></tr>
                <tr><td><strong>Ver qué ocupa el disco</strong></td><td>Qué ocupa la unidad donde está Windows (sección Espacio)</td><td data-col="Cuánto tarda">Hasta un minuto</td></tr>
                <tr><td><strong>Revisión para juegos</strong></td><td>El mismo diagnóstico, ordenado para quien juega (sección Juegos)</td><td data-col="Cuánto tarda">Unos segundos</td></tr>
              </tbody>
            </table>
          </div>
          <p>Debajo está el interruptor <strong>Ocultar nombres de programas</strong> (lo explica <a href="#compartir">Antes de compartir un informe</a>).</p>
          <p>Al pulsar una acción, Argilum pasa a su sección y empieza a analizar. También puedes ir directamente a la sección y pulsar allí el botón. Diagnóstico y Juegos usan el mismo análisis: al terminar uno, las dos secciones tienen su resultado.</p>
          <p>Cada resultado empieza con <strong>una frase que lo resume</strong> (por ejemplo, «Hay 2 cosas que conviene mirar»), cuándo se hizo y los botones <strong>Copiar</strong> y <strong>Guardar informe</strong>. Debajo:</p>
          <ul>
            <li>En <strong>Diagnóstico</strong>, «Tu equipo de un vistazo» (memoria, discos, procesador y tarjeta gráfica) y los <strong>hallazgos</strong>, de más a menos importante. Pulsa uno para ver su explicación.</li>
            <li>En <strong>Espacio</strong>, «Qué ocupa el espacio», de mayor a menor (las partes con detalle se despliegan y enseñan sus carpetas), los hallazgos, lo no medido y las notas.</li>
            <li>En <strong>Juegos</strong>, lo que importa para jugar, lo que se ha comprobado, los hallazgos que pueden influir en los juegos y <a href="#juegos">lo que Argilum no puede saber</a>.</li>
            <li>Al final, <strong>Ver informe completo</strong>: el mismo texto que da la línea de comandos, con todos los datos. Encima del informe tienes otra vez <strong>Copiar</strong> y <strong>Guardar informe</strong>, que hacen lo mismo que los de arriba.</li>
          </ul>
          <p>En <strong>Comparar</strong> hay dos pestañas, <a href="#comparar">Informes</a> y <a href="#medidas">Medidas</a>. En <strong>Ajustes</strong> eliges el tema: <strong>Automático</strong> (el de Windows), <strong>Claro</strong> u <strong>Oscuro</strong>. Se aplica al momento y se recuerda la próxima vez. También está el interruptor <strong>Solo mirar</strong> (lo explica <a href="#arreglos">Arreglos con tu permiso</a>).</p>
          <h3>Detalles útiles</h3>
          <ul>
            <li>Para repetir un análisis, pulsa <strong>Analizar otra vez</strong>. Solo hay un análisis a la vez: si hay otro en marcha, la ventana te lo dice.</li>
            <li>El análisis de espacio tiene <strong>Cancelar</strong>. Si cancelas, sigue a la vista el resultado anterior. El diagnóstico es tan corto que no hace falta cancelarlo.</li>
            <li>Al guardar, elige el tipo <strong>JSON</strong> (o escribe un nombre que termine en <code>.json</code>) para guardar el informe en un formato para programas, el que sirve para comparar. Windows te pregunta antes de sustituir un archivo que ya exista.</li>
            <li>El menú del botón derecho en los campos de texto (copiar, pegar…) está en español.</li>
            <li>La ventana se mueve con suavidad, como Windows 11: los hallazgos se despliegan deslizando, las pantallas entran con un movimiento corto y la rueda del ratón desliza en lugar de saltar. Nada hace esperar: puedes pulsar otra cosa mientras algo se mueve. Si Windows tiene apagados los efectos de la interfaz, la ventana no se mueve.</li>
          </ul>
          <div class="caja">
            <span class="caja-titulo">Pruébala antes de descargarla</span>
            <p>En la página principal hay una <a href="./#ventana">ventana de ejemplo</a> que se puede usar, con los datos inventados de las pruebas del programa. No lee nada de tu ordenador.</p>
          </div>
        </section>

        <section id="arreglos" aria-labelledby="t-arreglos">
          <h2 id="t-arreglos">Arreglos con tu permiso</h2>
          <p>Al terminar un análisis, si algún hallazgo tiene arreglo, Argilum te lo propone en una <strong>ventana de permiso</strong>, uno detrás de otro, empezando por el más importante. Esa ventana dice siempre por qué (el hallazgo), qué va a cambiar exactamente, qué se gana, si se puede deshacer, si hacen falta permisos de administrador y si hace falta un punto de restauración. Tiene tres respuestas:</p>
          <ul>
            <li><strong>El botón que nombra el cambio</strong> (por ejemplo, «Mandar 1,2 GiB a la papelera» o «Abrir Almacenamiento»): se hace, y antes de pasar al siguiente ves el resultado, con números.</li>
            <li><strong>No tocar nada</strong>: no se toca, y Argilum no te lo vuelve a proponer por su cuenta.</li>
            <li><strong>Ahora no</strong>: se para, y lo que quedaba de ese análisis espera. La próxima vez que analices, te vuelve a proponer lo que siga pendiente. Cerrar la ventana de permiso con la X o con Esc es lo mismo.</li>
          </ul>
          <p>Ningún botón es el de por defecto: pulsar Intro no hace el arreglo. Lo que hay en la lista, de momento:</p>
          <ul>
            <li><strong>Temporales antiguos a la papelera.</strong> Los archivos de tu carpeta de temporales que llevan más de 7 días sin cambiar pasan a la papelera de Windows; los que estén en uso se saltan. Primero Argilum mide cuántos son (unos segundos, sin cambiar nada) y luego te pregunta. Mientras trabaja ves cuántos lleva y puedes pulsar <strong>Parar</strong>: lo movido se queda en la papelera y el resto, sin tocar. <strong>El espacio libre no cambia hasta que vacías la papelera</strong>, y Argilum no la vacía nunca: eso lo decides tú. Para deshacerlo, abre la papelera (el resultado tiene un botón) y restaura lo que quieras.</li>
            <li><strong>Abrir la herramienta de Windows adecuada.</strong> Recomendaciones de limpieza, Almacenamiento, Aplicaciones instaladas o Aplicaciones de inicio de la Configuración de Windows, o la carpeta Descargas. Abrirla no cambia nada: lo que hagas allí lo decides tú, con Windows. Con poco espacio en la unidad de Windows (normalmente C:) se abre <strong>Recomendaciones de limpieza</strong>, que solo enseña lo que puedes liberar en esa unidad; si el poco espacio es en otra unidad, Almacenamiento, que enseña todas. Para ver qué ocupa C:, usa también <strong>Ver qué ocupa el disco</strong>.</li>
          </ul>
          <p>Cada hallazgo con arreglo tiene además el botón <strong>Ver el arreglo</strong>, que abre la misma ventana de permiso cuando quieras (también después de «Ahora no»). Si prefieres que Argilum no te proponga nada, activa <strong>Solo mirar</strong> en Ajustes: no sale ninguna ventana de permiso, los hallazgos no tienen ese botón y revisar sigue igual. Viene apagado.</p>
          <p>Argilum anota cada arreglo en su historial antes de empezar y al terminar; si no puede anotarlo, no mueve nada a la papelera y te lo dice.</p>
        </section>

        <section id="historial" aria-labelledby="t-historial">
          <h2 id="t-historial">El historial</h2>
          <p>La sección <strong>Historial</strong> enseña, de lo más nuevo a lo más antiguo, todo lo que ha pasado con los arreglos: lo que se hizo, con su resultado y sus números; lo que dejaste para más tarde («Ahora no»); lo que decidiste no tocar y cuándo pediste que te lo volviera a proponer. Cada entrada dice la fecha, qué arreglo era y por qué. Además:</p>
          <ul>
            <li><strong>Dónde comprobarlo</strong> abre en Windows el sitio donde se ve (la papelera o la herramienta que se abrió), para que no dependas de la palabra de Argilum.</li>
            <li><strong>Deshacer</strong>, en los temporales que fueron a la papelera: te explica cómo restaurarlos y abre la papelera. Argilum no saca nada de la papelera por su cuenta: tú eliges qué devolver (botón derecho, «Restaurar»; ordenar por «Fecha de eliminación» ayuda a encontrarlos).</li>
            <li><strong>Lo que decidiste no tocar</strong>, arriba: los arreglos a los que dijiste «No tocar nada». Con <strong>Proponérmelo otra vez</strong>, Argilum te lo vuelve a proponer después del próximo análisis.</li>
            <li><strong>Guardar el historial</strong> lo guarda en un archivo de texto, donde elijas. No lleva nombres de archivos ni rutas, así que puedes enseñárselo a quien te ayude.</li>
          </ul>
          <p>Si Argilum se cerró mientras mandaba temporales a la papelera (por ejemplo, porque se apagó el equipo), al volver a abrirlo mide lo que queda y lo anota en el historial como interrumpido. Lo que llegó a moverse está en la papelera.</p>
        </section>

        <section id="hallazgos" aria-labelledby="t-hallazgos">
          <h2 id="t-hallazgos">Cómo leer un hallazgo</h2>
          <p>Un hallazgo es algo que Argilum cree que merece tu atención. En el informe empieza así:</p>
          <pre><code>[AVISO | confianza alta] La tarjeta gráfica usa el controlador básico de Microsoft</code></pre>
          <p><strong>La gravedad</strong> dice cuánto importa, si es cierto:</p>
          <table>
            <thead><tr><th scope="col">Gravedad</th><th scope="col">Significa</th></tr></thead>
            <tbody>
              <tr><td><span class="chip chip--crit">CRÍTICO</span></td><td>Conviene ocuparse pronto</td></tr>
              <tr><td><span class="chip chip--aviso">AVISO</span></td><td>Conviene revisarlo</td></tr>
              <tr><td><span class="chip chip--info">INFORMACIÓN</span></td><td>Está bien saberlo; puede que no haya nada que hacer</td></tr>
            </tbody>
          </table>
          <p><strong>La confianza</strong> dice cuánto se fía Argilum de su propia conclusión: alta, media o baja. Un hallazgo sacado de una sola medición (por ejemplo, la memoria en uso en un instante) tiene confianza baja: puede que al repetir el análisis no aparezca. Son dos cosas distintas: algo puede ser grave y poco seguro a la vez.</p>
          <p>Debajo, cada hallazgo trae siempre lo mismo:</p>
          <ul>
            <li><strong>Evidencia:</strong> los datos concretos en los que se basa.</li>
            <li><strong>Qué significa:</strong> la explicación, sin tecnicismos.</li>
            <li><strong>Impacto:</strong> qué puede pasar si lo dejas así.</li>
            <li><strong>Qué hacer:</strong> los pasos, que das tú.</li>
            <li><strong>Cómo comprobarlo:</strong> cómo saber que ha quedado resuelto.</li>
          </ul>
          <p>En la ventana, cada hallazgo lleva su gravedad y su confianza al lado del título y, al pulsarlo, enseña lo mismo: «Datos» es la evidencia y «Por qué importa», el impacto. Hay uno de ejemplo, con cada parte señalada, en la página <a href="que-hace.html#hallazgos">Qué hace</a>.</p>
          <p>Los umbrales (cuánto es «poco espacio», por ejemplo) son criterio de Argilum, no una norma de Microsoft. Cuando un dato viene de Microsoft, el hallazgo lo dice.</p>
        </section>

        <section id="comprobaciones" aria-labelledby="t-comprobaciones">
          <h2 id="t-comprobaciones">Qué comprueba Argilum</h2>
          <h3>En el diagnóstico (Revisar mi PC)</h3>
          <ul>
            <li>Poco espacio libre en algún disco.</li>
            <li>Un disco que Windows no considera en buen estado.</li>
            <li>Windows instalado en un disco duro mecánico en lugar de un SSD.</li>
            <li>Memoria casi llena en ese momento, y qué programas ocupan más.</li>
            <li>Menos memoria de la que Microsoft indica como mínimo para Windows 11.</li>
            <li>Windows 10, que ya no recibe soporte general de Microsoft, o una versión de Windows 11 que deja de recibir actualizaciones pronto.</li>
            <li>Muchos días sin reiniciar el equipo.</li>
            <li>La tarjeta gráfica funcionando con el controlador básico de Windows, o con un controlador antiguo.</li>
            <li>Muchos archivos temporales antiguos.</li>
            <li>Muchos programas activados para arrancar con Windows (los que ya desactivaste no cuentan).</li>
          </ul>
          <h3>En el análisis de espacio (Ver qué ocupa el disco)</h3>
          <ul>
            <li>La unidad casi llena.</li>
            <li>Un archivo de hibernación grande.</li>
            <li>Cachés conocidas que crecen con el uso (por ejemplo, de la tarjeta gráfica o del navegador).</li>
            <li>Carpetas de un solo programa que ocupan mucho.</li>
            <li>Una carpeta Descargas grande.</li>
          </ul>
          <p>Si no aparece ningún hallazgo, significa que esas comprobaciones no han visto nada. <strong>No es una garantía de que el equipo esté perfecto:</strong> Argilum cubre unas cuantas comprobaciones, no todas las posibles.</p>
        </section>

        <section id="extranar" aria-labelledby="t-extranar">
          <h2 id="t-extranar">Cosas del informe que pueden extrañar</h2>
          <ul>
            <li><strong>«No disponible» o «No se pudo leer».</strong> Argilum no consiguió ese dato. El resto del informe sigue siendo válido.</li>
            <li><strong>«sin permiso para leerla».</strong> Windows solo deja ver esa carpeta con permisos de administrador, y Argilum no los pide.</li>
            <li><strong>«Protegido por Windows»</strong> (en el análisis de espacio). Es lo que ocupa sitio pero Windows no deja leer sin permisos de administrador, que Argilum no pide: los puntos de restauración, la recuperación de Windows, las carpetas protegidas y los archivos con los que el propio disco se organiza. Si alguna parte se quedó sin tiempo, lo que faltó también se cuenta ahí, y la pantalla lo dice.</li>
            <li><strong>GiB en lugar de GB.</strong> Es la misma cantidad que Windows llama «GB». Argilum usa el nombre exacto para que los números coincidan con los del Explorador de archivos.</li>
            <li><strong>«Memoria dedicada: al menos 4 GiB».</strong> Windows no informa bien de la memoria de las tarjetas gráficas grandes. Argilum prefiere decir «al menos» que inventar una cifra.</li>
            <li><strong>Los módulos de memoria suman más que la memoria total.</strong> Es normal: Windows no puede usar toda la memoria instalada, porque una parte queda reservada para el propio equipo. Si de un módulo sale solo la capacidad, es que Windows no dice más de él.</li>
            <li><strong>«Pantalla: 1920 × 1080 a 143 Hz» en un monitor de 144 Hz.</strong> Windows da la frecuencia sin decimales: en el equipo de pruebas, un monitor de 144 Hz aparece como 143. Es la resolución y la frecuencia que usa la pantalla ahora, no la máxima que admite: si tu monitor anuncia más hercios de los que ves ahí, se cambia en la configuración de pantalla de Windows. Si la línea no aparece, es que Windows no dio ese dato.</li>
            <li><strong>Programas de inicio.</strong> Argilum lee la marca que Windows pone al desactivar uno, así que solo cuenta los activados y en la lista pone «(desactivado)» detrás de los demás. Esa marca no la documenta Microsoft, y Argilum no ve lo que arranca por otras vías (servicios, tareas programadas, aplicaciones de la Tienda): la lista de Windows puede tener alguno más o alguno menos. Si de alguno no puede saberlo, lo cuenta como que puede arrancar y lo dice.</li>
            <li><strong>La hora está en UTC</strong>, no en tu hora local.</li>
            <li><strong>El uso del procesador es orientativo:</strong> sale de una muestra de un segundo.</li>
          </ul>
        </section>

        <section id="compartir" aria-labelledby="t-compartir">
          <h2 id="t-compartir">Antes de compartir un informe</h2>
          <p>El informe nunca incluye el nombre de tu equipo, tu nombre de usuario, rutas de tus carpetas ni números de serie. Pero sí muestra <strong>qué programas tienes abiertos, cuáles arrancan con Windows y cuáles ocupan más espacio</strong>, y eso dice cosas de ti.</p>
          <p>Si vas a enviarlo a alguien o a publicarlo en un foro:</p>
          <ol>
            <li>En Inicio, activa <strong>Ocultar nombres de programas</strong>.</li>
            <li>Haz el análisis (o, si ya lo tenías, pulsa <strong>Analizar otra vez</strong>): el interruptor se aplica al empezar cada análisis, no al que ya está hecho.</li>
            <li>Guarda o copia ese informe.</li>
          </ol>
          <p>Los nombres se sustituyen por «Programa 1», «Programa 2»… y las cifras se mantienen. No se ocultan el modelo del procesador, de la tarjeta gráfica ni de los discos. El detalle completo está en la página de <a href="privacidad.html">privacidad</a>.</p>
        </section>

        <section id="juegos" aria-labelledby="t-juegos">
          <h2 id="t-juegos">Revisión para juegos</h2>
          <p><strong>Revisión para juegos</strong> en Inicio (o la sección Juegos de la ventana, o <code>argilum.exe games</code>) hace el mismo diagnóstico y lo ordena para quien juega: enseña el procesador, la memoria y sus módulos, la tarjeta gráfica y los discos; dice qué ha comprobado que pueda influir en los juegos y qué ha encontrado; y termina con la lista de <strong>lo que Argilum no puede saber</strong>, como las imágenes por segundo o la temperatura mientras juegas.</p>
          <p>En la parte de la tarjeta gráfica verás la resolución y la frecuencia que usa la pantalla en ese momento. No mide el rendimiento de ningún juego ni promete que vayan a ir mejor.</p>
        </section>

        <section id="comparar" aria-labelledby="t-comparar">
          <h2 id="t-comparar">Comparar dos informes</h2>
          <p>Sirve para ver qué ha cambiado en el equipo entre dos momentos: antes y después de actualizar un controlador, de liberar espacio o, simplemente, de unos meses.</p>
          <ol>
            <li>Guarda un informe en JSON: en la ventana, haz un diagnóstico, pulsa «Guardar informe» y elige el tipo JSON; o con <code>argilum.exe diagnose --json --output antes.json</code>.</li>
            <li>Más adelante, guarda otro igual (<code>despues.json</code>).</li>
            <li>En la ventana, ve a <strong>Comparar</strong>, pestaña <strong>Informes</strong>. Con «Elegir archivo…» elige en <strong>Antes</strong> el más antiguo y en <strong>Después</strong> el más reciente, y pulsa <strong>Comparar</strong>. O ejecuta <code>argilum.exe compare antes.json despues.json</code>.</li>
          </ol>
          <p>Comparar no analiza el equipo: solo lee esos dos archivos, y se puede hacer aunque haya un análisis en marcha. La ventana enseña solo el nombre de cada archivo, no la carpeta. La comparación se puede copiar y guardar como texto.</p>
          <p>Verás tres bloques:</p>
          <ul>
            <li><strong>Cambios en el equipo:</strong> lo que no cambia solo, como la versión de Windows, un controlador, la memoria o los discos.</li>
            <li><strong>Estado en cada momento:</strong> lo que varía de un rato a otro, como la memoria en uso o el espacio libre. Te dice si las condiciones eran parecidas.</li>
            <li><strong>Hallazgos:</strong> los que ya no aparecen, los nuevos y los que siguen.</li>
          </ul>
          <p>Que un hallazgo ya no aparezca no demuestra por sí solo que esté resuelto: los de confianza baja dependen del instante. La comparación no vuelve a analizar el equipo y no muestra nombres de procesos ni de programas de inicio.</p>
        </section>

        <section id="medidas" aria-labelledby="t-medidas">
          <h2 id="t-medidas">Saber si un cambio se nota de verdad</h2>
          <p>Si quieres comprobar si un cambio (un controlador nuevo, un ajuste) ha tenido efecto en un juego o en un programa, Argilum no lo mide, pero te ayuda a no engañarte:</p>
          <ol>
            <li>Usa siempre <strong>la misma prueba</strong>: la prueba de rendimiento que trae el juego, con los mismos ajustes. Jugar «un rato» no es comparable.</li>
            <li>Antes del cambio, pásala <strong>cuatro veces</strong> y anota el número de cada una.</li>
            <li>Cambia <strong>una sola cosa</strong>.</li>
            <li>Pásala otras cuatro veces, en las mismas condiciones (equipo enchufado, los mismos programas abiertos).</li>
            <li>Dale los números a Argilum. En la ventana, ve a <strong>Comparar</strong>, pestaña <strong>Medidas</strong>, escribe las pasadas de antes y las de después separadas por espacios (ahí puedes usar coma o punto decimal) y pulsa <strong>Calcular</strong> (o Intro). El resultado dibuja las dos series como puntos sobre una misma escala. Si te faltan pasadas, pulsa <strong>Cambiar las pasadas</strong>: siguen escritas las que pusiste, y solo tienes que añadir las que falten.</li>
          </ol>
          <p>O, en la línea de comandos:</p>
          <pre><code>argilum.exe measure --before 58.9 61.2 60.8 61.5 --after 60.1 64.1 63.8 64.4 --discard-first</code></pre>
          <p>En la línea de comandos, <strong>escribe los decimales con punto</strong> (<code>61.05</code>, no <code>61,05</code>). Si pones una coma, Argilum lo rechaza y te lo dice: la terminal de Windows cambia los números con coma antes de entregárselos a cualquier programa.</p>
          <p><code>--discard-first</code> (en la ventana, la opción «Descartar la primera pasada de cada serie») deja fuera la primera pasada de cada serie, que suele salir distinta. Argilum te dirá una de tres cosas: que no hay pasadas suficientes, que <strong>no se distingue una diferencia</strong> (las pasadas varían entre sí tanto como el cambio) o cuál es la diferencia medida. Nunca te dirá por qué, ni si es para bien: no sabe qué has medido.</p>
          <p>Si además guardas un informe en JSON antes de cada serie y los añades con <code>--reports antes.json despues.json</code>, Argilum comprueba si en el equipo cambió algo más que lo que querías probar. En la ventana no se hace a la vez: compara esos dos informes aparte, en <strong>Comparar</strong>, pestaña <strong>Informes</strong>.</p>
          <div class="caja">
            <span class="caja-titulo">Haz las cuentas aquí</span>
            <p>En la página <a href="juegos.html">Para quien juega</a> puedes probar las mismas cuentas con tus números, en una pestaña Medidas de ejemplo.</p>
          </div>
        </section>

        <section id="comandos" aria-labelledby="t-comandos">
          <h2 id="t-comandos">Línea de comandos</h2>
          <p>Para quien la prefiera. Desde la carpeta de Argilum:</p>
          <div class="tabla-desplazable">
            <table class="tabla-ordenes">
              <thead><tr><th scope="col">Orden</th><th scope="col">Qué hace</th></tr></thead>
              <tbody>
                <tr><td><code>argilum.exe diagnose</code></td><td>El diagnóstico</td></tr>
                <tr><td><code>argilum.exe space</code></td><td>El análisis de espacio</td></tr>
                <tr><td><code>argilum.exe games</code></td><td>La revisión para juegos</td></tr>
                <tr><td><code>argilum.exe compare ANTES DESPUES</code></td><td>Compara dos informes guardados</td></tr>
                <tr><td><code>argilum.exe measure --before … --after …</code></td><td>Hace las cuentas de dos series de medidas</td></tr>
                <tr><td><code>argilum.exe gui</code></td><td>Abre la ventana</td></tr>
              </tbody>
            </table>
          </div>
          <p>Opciones que valen para <code>diagnose</code> y <code>space</code> (y, salvo <code>--json</code>, para <code>games</code>):</p>
          <div class="tabla-desplazable">
            <table>
              <thead><tr><th scope="col">Opción</th><th scope="col">Qué hace</th></tr></thead>
              <tbody>
                <tr><td><code>--redact</code></td><td>Oculta los nombres de procesos y programas</td></tr>
                <tr><td><code>--json</code></td><td>Da el informe en formato para programas</td></tr>
                <tr><td><code>--output RUTA</code></td><td>Guarda el informe en ese archivo en lugar de mostrarlo</td></tr>
                <tr><td><code>--overwrite</code></td><td>Con <code>--output</code>, permite sustituir un archivo que ya exista</td></tr>
                <tr><td><code>--debug</code></td><td>Muestra en la consola el detalle de un error (puede contener rutas con tu nombre: revísalo antes de compartirlo)</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="preguntas" aria-labelledby="t-preguntas">
          <h2 id="t-preguntas">Preguntas frecuentes</h2>
          <h3>¿Argilum ha cambiado algo en mi equipo?</h3>
          <p>Revisar, no. Solo cambia algo si aceptas un arreglo en la <a href="#arreglos">ventana de permiso</a>, y lo anota en su historial: lo ves en la sección <strong>Historial</strong>. Además escribe el informe, solo si pulsas «Guardar informe» o usas <code>--output</code>, en el sitio que tú elijas, y tus ajustes (la pregunta siguiente).</p>
          <h3 id="guarda-algo">¿Guarda algo por su cuenta?</h3>
          <p>Dos cosas, en tu carpeta de datos locales, <code>%LOCALAPPDATA%\Argilum</code>:</p>
          <ul>
            <li><strong>Tus ajustes</strong>, en <code>ajustes.json</code>: el tema y si «Solo mirar» está activado (por ejemplo, <code>{"tema": "oscuro", "solo_mirar": false}</code>). Se crea la primera vez que cambias uno. Si lo borras, Argilum vuelve al tema de Windows y a proponer arreglos.</li>
            <li><strong>El historial de los arreglos</strong>, en <code>historial\historial.jsonl</code>: una línea por cada cosa que hizo, que dejaste para más tarde o que decidiste no tocar, con la fecha y los números (cuántos archivos, cuánto ocupaban). No guarda nombres de archivos ni rutas, no sale del equipo y no va en los informes. Se puede leer con el Bloc de notas. Argilum solo añade líneas: nunca borra ni cambia lo anotado. Tú sí puedes borrarlo; entonces Argilum olvida también lo que decidiste no tocar.</li>
          </ul>
          <h3>¿Por qué no lo arregla todo él?</h3>
          <p>Porque un programa que cambia cosas por su cuenta puede romper algo que no entiende. Argilum solo hace lo de su lista cerrada, uno a uno y con tu permiso, y de lo demás te explica el problema y los pasos: la decisión es tuya.</p>
          <h3>¿Necesita internet?</h3>
          <p>No. Funciona igual sin conexión y no envía nada.</p>
          <h3>¿Por qué el análisis de espacio tarda tanto?</h3>
          <p>Tiene que recorrer muchas carpetas. Tiene un límite de un minuto; si no le da tiempo a medirlo todo, lo que falta se cuenta en «Protegido por Windows» y la parte que no terminó lo dice. Puedes cancelarlo.</p>
          <h3>He repetido el análisis y un hallazgo ya no sale.</h3>
          <p>Es normal en los de confianza baja, que dependen de un instante (memoria, uso del procesador). Por eso Argilum indica la confianza.</p>
          <h3>¿Solo analiza la unidad C:?</h3>
          <p>El diagnóstico muestra todos los discos. El análisis de espacio mira solo la unidad donde está Windows.</p>
          <h3>No ha encontrado nada. ¿Mi equipo está bien?</h3>
          <p>Las comprobaciones de Argilum no han visto nada. Es una buena señal, no una garantía.</p>
        </section>

        <section id="si-falla" aria-labelledby="t-si-falla">
          <h2 id="t-si-falla">Si algo falla</h2>
          <ul>
            <li><strong>La ventana no se abre:</strong> prueba <code>argilum.exe diagnose</code> desde la línea de comandos.</li>
            <li><strong>Un apartado dice «No se pudo leer»:</strong> el resto del informe vale. Para ver el detalle del error, <code>argilum.exe diagnose --debug</code>.</li>
            <li><strong>«Error inesperado»:</strong> Argilum no ha cambiado nada. Vuelve a intentarlo; si se repite, el detalle que da <code>--debug</code> es lo que hay que enseñar a quien te ayude, después de revisar que no lleve tu nombre de usuario.</li>
          </ul>
        </section>
      </article>
    </div>
  </div>
'''.replace('INDICE', indice)

pagina('guia.html', 'Guía de uso · Argilum',
       'Cómo se usa Argilum: la ventana, los arreglos con tu permiso, el historial, cómo leer un hallazgo, qué comprueba, comparar informes y medidas, y la línea de comandos.',
       cuerpo, actual='guia.html')
