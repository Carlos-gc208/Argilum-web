import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina

cuerpo = r'''
  <section class="seccion seccion--inicio" aria-labelledby="t-pagina">
    <div class="contenedor">
      <header class="pagina-cabeza">
        <p class="antetitulo">Para quien juega</p>
        <h1 id="t-pagina">Sin promesas de más imágenes por segundo</h1>
        <p>La revisión para juegos reúne lo que ya ve el diagnóstico y te dice qué puede influir al jugar. No promete más rendimiento ni cambia ningún ajuste. Y para saber si un cambio se nota de verdad, te ayuda a no engañarte.</p>
      </header>
      <div class="dos-columnas">
        <div class="aparece columna-fija">
          <div class="bloque-juegos">
            <h2 class="subtitulo">Lo que comprueba</h2>
            <ul class="lista">
              <li>El controlador de la tarjeta gráfica: si es el básico de Windows o si es antiguo.</li>
              <li>La cantidad de memoria y cuánta está en uso.</li>
              <li>El disco donde está Windows: SSD o disco duro.</li>
              <li>El espacio libre en los discos.</li>
              <li>Los programas que arrancan con Windows.</li>
            </ul>
          </div>
          <div class="bloque-juegos">
            <h2 class="subtitulo">Lo que no puede saber, y lo dice</h2>
            <ul class="lista">
              <li>Cuántas imágenes por segundo da un juego: Argilum no lo mide.</li>
              <li>Qué tarjeta gráfica usa cada juego, en un equipo que tiene dos.</li>
              <li>En qué disco está instalado cada juego.</li>
              <li>La temperatura del procesador y de la tarjeta gráfica mientras juegas.</li>
              <li>La frecuencia máxima que admite tu pantalla: solo ve la que usa ahora.</li>
              <li>Los ajustes de Windows y de cada juego.</li>
            </ul>
          </div>
          <p class="bloque-juegos"><a href="./#ventana-juegos">Probar la revisión para juegos en la ventana de ejemplo</a></p>
        </div>
        <div class="aparece">
          <h2 class="subtitulo">¿Se nota de verdad un cambio?</h2>
          <ol class="pasos">
            <li><span>Usa siempre <strong>la misma prueba</strong>: la prueba de rendimiento que trae el juego, con los mismos ajustes. Jugar «un rato» no es comparable.</span></li>
            <li><span>Antes del cambio, pásala <strong>cuatro veces</strong> y anota el número de cada una.</span></li>
            <li><span>Cambia <strong>una sola cosa</strong>.</span></li>
            <li><span>Pásala otras cuatro veces, en las mismas condiciones: equipo enchufado, los mismos programas abiertos.</span></li>
            <li><span>Escribe los números y pulsa <strong>Calcular</strong>. Argilum te dirá si la diferencia se distingue de la variación normal; nunca por qué, ni si es para bien.</span></li>
          </ol>
          <div class="demo" style="margin-top:20px">
            <div class="demo-cabeza"><span>Comparar, pestaña Medidas</span><span>Con pasadas de ejemplo</span></div>
            <div class="demo-cuerpo"><div class="ap ap--suelta" data-calculadora></div></div>
            <p class="demo-pie">Son las mismas cuentas que hace el programa. No se mide nada: solo se hacen las cuentas con los números que escribes.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
'''

pagina('juegos.html', 'Revisar el PC para juegos, sin promesas de más FPS · Argilum',
       'La revisión para juegos de Argilum: qué comprueba, qué no puede saber y cómo comprobar con tus propias medidas si un cambio se nota de verdad.',
       cuerpo, scripts=('assets/ejemplo.js', 'assets/ventana.js'))
