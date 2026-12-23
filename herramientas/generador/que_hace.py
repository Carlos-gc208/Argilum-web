import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina, muestra_hallazgo

cuerpo = r'''
  <section class="seccion seccion--inicio" aria-labelledby="t-pagina">
    <div class="contenedor">
      <header class="pagina-cabeza">
        <p class="antetitulo">Qué hace</p>
        <h1 id="t-pagina">Tres botones, tres respuestas</h1>
        <p>Eliges qué quieres saber y Argilum te responde con una frase que lo resume, los datos de tu equipo y lo que conviene mirar, de más a menos importante.</p>
      </header>
      <div class="acciones">
        <article class="accion aparece">
          <span class="accion-icono"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></span>
          <h2>Revisar mi PC</h2>
          <p>Memoria, discos, procesador, tarjeta gráfica y programas que arrancan con Windows.</p>
          <ul class="lista">
            <li>Tu equipo de un vistazo: la memoria en uso, el espacio libre de cada disco, el procesador y la tarjeta gráfica.</li>
            <li>Diez comprobaciones: desde un disco que Windows no ve en buen estado hasta muchos días sin reiniciar.</li>
          </ul>
          <p class="accion-meta"><span>Unos segundos</span><a href="./#ventana-diagnostico">Probarlo en la ventana de ejemplo</a></p>
        </article>
        <article class="accion aparece">
          <span class="accion-icono"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 14h.01M11 14h6"/></svg></span>
          <h2>Ver qué ocupa el disco</h2>
          <p>Qué carpetas llenan la unidad de Windows.</p>
          <ul class="lista">
            <li>Lo usado y lo libre, y todo lo que ocupa, de mayor a menor, con el detalle de las carpetas grandes.</li>
            <li>Avisos como una carpeta Descargas enorme, cachés que crecen o un archivo de hibernación grande.</li>
          </ul>
          <p class="accion-meta"><span>Hasta un minuto, y se puede cancelar</span><a href="./#ventana-espacio">Probarlo en la ventana de ejemplo</a></p>
        </article>
        <article class="accion aparece">
          <span class="accion-icono"><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9h10a4 4 0 0 1 3.9 4.9l-.6 2.6a2 2 0 0 1-3.4.9L15 15H9l-1.9 2.4a2 2 0 0 1-3.4-.9l-.6-2.6A4 4 0 0 1 7 9z"/><path d="M8 11v3M6.5 12.5h3M16 12.5h.01"/></svg></span>
          <h2>Revisión para juegos</h2>
          <p>Lo que puede influir en los juegos y lo que Argilum no puede saber.</p>
          <ul class="lista">
            <li>El mismo diagnóstico, ordenado para quien juega: procesador, memoria, tarjeta gráfica y pantalla, y discos.</li>
            <li>Dice con claridad lo que queda fuera de su alcance, como las imágenes por segundo o la temperatura.</li>
          </ul>
          <p class="accion-meta"><span>Unos segundos</span><a href="./#ventana-juegos">Probarlo en la ventana de ejemplo</a></p>
        </article>
      </div>
      <h2 class="subtitulo ademas-titulo">Y además</h2>
      <div class="ademas">
        <div class="aparece">
          <h3><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h13l-3-3M19 16H6l3 3"/></svg>Comparar</h3>
          <p>Dos informes guardados, para ver qué cambió en el equipo y qué avisos ya no salen. O dos series de medidas, para saber si un cambio se nota de verdad.</p>
        </div>
        <div class="aparece">
          <h3><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>Historial</h3>
          <p>Todo lo que Argilum ha hecho con tu permiso, lo que dejaste para más tarde y lo que decidiste no tocar.</p>
        </div>
        <div class="aparece">
          <h3><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>Un informe para compartir</h3>
          <p>Con Copiar o Guardar informe, en texto o en JSON, para quien te ayuda. Si quieres, sin los nombres de tus programas.</p>
        </div>
        <div class="aparece">
          <h3><svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>Claro u oscuro</h3>
          <p>Automático, como Windows, o el que prefieras. Se aplica al momento y se recuerda la próxima vez.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Cómo explica un hallazgo -->
  <section class="seccion seccion--banda" id="hallazgos" aria-labelledby="t-hallazgos">
    <div class="contenedor">
      <header class="seccion-cabeza aparece">
        <p class="antetitulo">Cómo te lo explica</p>
        <h2 id="t-hallazgos">Cada aviso viene con su explicación</h2>
        <p>Argilum no se queda en «tienes un problema». Cada hallazgo dice qué significa, qué puede pasar, qué puedes hacer tú y cómo comprobar que ha quedado resuelto. Y cuánto se fía de su propia conclusión.</p>
      </header>
      <div class="anatomia">
        <div class="aparece">
          MUESTRA
          <p class="texto-suave pequeno" style="margin-top:10px">Un hallazgo del equipo de ejemplo, tal como sale en la ventana.</p>
        </div>
        <ol class="partes aparece" aria-label="Las partes de un hallazgo">
          <li class="parte-gravedad"><div><strong>Gravedad</strong><span class="tres-tonos" aria-hidden="true"><i class="t-crit"></i><i class="t-aviso"></i><i class="t-info"></i></span><p>Cuánto importa, si es cierto: crítico, aviso o información.</p></div></li>
          <li><div><strong>Confianza</strong><p>Cuánto se fía Argilum de su propia conclusión: alta, media o baja. Algo puede ser grave y poco seguro a la vez.</p></div></li>
          <li class="parte-clave"><div><strong>Qué hacer</strong><p>Los pasos, que das tú desde Windows. Si hay un arreglo, Argilum te lo propone y te pide permiso.</p></div></li>
          <li><div><strong>Qué significa</strong><p>La explicación, sin tecnicismos.</p></div></li>
          <li><div><strong>Por qué importa</strong><p>Qué puede pasar si lo dejas así.</p></div></li>
          <li class="parte-secundaria"><div><strong>Cómo comprobarlo</strong><p>Cómo saber que ha quedado resuelto, sin depender de la palabra de Argilum.</p></div></li>
          <li class="parte-secundaria"><div><strong>Datos</strong><p>Los datos concretos en los que se basa.</p></div></li>
        </ol>
      </div>
      <div class="gravedades aparece">
        <div class="grav--crit"><span class="chip chip--crit">CRÍTICO</span><p>Conviene ocuparse pronto.</p></div>
        <div class="grav--aviso"><span class="chip chip--aviso">AVISO</span><p>Conviene revisarlo.</p></div>
        <div class="grav--info"><span class="chip chip--info">INFORMACIÓN</span><p>Está bien saberlo; puede que no haya nada que hacer.</p></div>
      </div>
      <p class="nota-confianza aparece"><strong>Los umbrales son criterio de Argilum, no una norma de Microsoft,</strong> y cuando un dato viene de Microsoft, el hallazgo lo dice. Si no aparece ningún hallazgo, es que esas comprobaciones no han visto nada: una buena señal, no una garantía.</p>
    </div>
  </section>
'''

cuerpo = cuerpo.replace('MUESTRA', muestra_hallazgo())

pagina('que-hace.html', 'Qué hace Argilum: revisar tu PC, el disco y los juegos',
       'Los tres botones de Argilum: revisar el PC, ver qué ocupa el disco y la revisión para juegos. Y cómo explica cada aviso: qué significa, qué hacer y cómo comprobarlo.',
       cuerpo, scripts=('assets/ejemplo.js', 'assets/ventana.js'))
