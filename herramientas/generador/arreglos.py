import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina

NUNCA = [
    ('Limpiar el registro de Windows', ''),
    ('Desactivar o cambiar servicios de Windows', ''),
    ('Poner planes de energía de «máximo rendimiento»', 'Ni otros ajustes «para ir más rápido».'),
    ('Instalar, actualizar o quitar controladores', ''),
    ('Borrar puntos de restauración', ''),
    ('Desinstalar programas', 'Si hace falta, te abre la página de Windows para que lo hagas tú.'),
    ('Vaciar la papelera', 'Eso lo decides tú, cuando quieras.'),
    ('Vaciar las cachés de otros programas desde fuera', ''),
    ('Hacer cambios cuyo beneficio no se pueda medir', ''),
    ('Usar internet o enviar tus datos', 'No lo necesita para nada.'),
]
ICONO_NO = '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>'
nunca = '\n'.join(
    f'        <li>{ICONO_NO}<div><strong>{t}</strong>' + (f'<span class="texto-suave">{s}</span>' if s else '') + '</div></li>'
    for t, s in NUNCA)

cuerpo = r'''
  <section class="seccion seccion--inicio" aria-labelledby="t-pagina">
    <div class="contenedor">
      <header class="pagina-cabeza">
        <p class="antetitulo">Arreglos con tu permiso</p>
        <h1 id="t-pagina">Solo arregla algo si tú le das permiso</h1>
        <p>Revisar no cambia nada. Cuando un hallazgo tiene arreglo, Argilum te lo propone en una ventana de permiso que dice qué va a cambiar exactamente, qué se gana y si se puede deshacer. Y espera a que decidas.</p>
      </header>
      <div class="dos-columnas">
        <div class="aparece">
          <h2 class="subtitulo">Los dos arreglos que puede hacer</h2>
          <ul class="arreglo-tipos">
            <li>
              <h3>Mandar los temporales antiguos a la papelera</h3>
              <p>Los archivos de tu carpeta de temporales que llevan más de 7 días sin cambiar pasan a la papelera de Windows, de donde puedes recuperarlos. Argilum nunca vacía la papelera: eso lo decides tú.</p>
            </li>
            <li>
              <h3>Abrirte la herramienta de Windows adecuada</h3>
              <p>Recomendaciones de limpieza, Almacenamiento, Aplicaciones instaladas, Aplicaciones de inicio o la carpeta Descargas. Abrirla no cambia nada: lo que hagas allí lo decides tú, con Windows.</p>
            </li>
          </ul>
          <h2 class="subtitulo">Tres respuestas, y ninguna por defecto</h2>
          <ul class="respuestas">
            <li><span class="etiqueta-boton">Mandar 1,5 GiB a la papelera</span><p>El botón que nombra el cambio: se hace, y ves el resultado con números.</p></li>
            <li><span class="etiqueta-boton">No tocar nada</span><p>No se toca, y Argilum no te lo vuelve a proponer por su cuenta.</p></li>
            <li><span class="etiqueta-boton">Ahora no</span><p>Se para. La próxima vez que analices, te vuelve a proponer lo pendiente.</p></li>
          </ul>
          <p class="texto-suave" style="margin-top:22px">Pulsar Intro no hace el arreglo. Todo queda anotado en el <strong>historial</strong>, sin nombres de archivos ni rutas. Y si prefieres que no te proponga nada, activa <strong>Solo mirar</strong> en Ajustes.</p>
        </div>
        <div class="aparece">
          <div class="demo">
            <div class="demo-cabeza"><span>Pruébalo con un arreglo de ejemplo</span><button type="button" class="boton boton--texto" data-reiniciar-permiso>Volver a empezar</button></div>
            <div class="demo-cuerpo">
              <div class="ap ap--suelta" data-demo-permiso></div>
              <div class="mini-historial">
                <h3>Historial</h3>
                <div class="ap ap--suelta" data-mini-historial></div>
              </div>
            </div>
            <p class="demo-pie">Es una simulación con los números de las pruebas del programa: en la web no se mueve ningún archivo.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Lo que nunca hace -->
  <section class="seccion seccion--banda" id="nunca" aria-labelledby="t-nunca">
    <div class="contenedor">
      <header class="seccion-cabeza aparece">
        <p class="antetitulo">Sin trucos</p>
        <h2 id="t-nunca">Lo que Argilum nunca hace</h2>
        <p>Muchos programas «optimizadores» cambian ajustes sin explicar por qué y prometen que el equipo irá más rápido. Argilum va al revés: primero te explica, y casi nunca toca nada. Hay cosas que no hace ni con tu permiso:</p>
      </header>
      <ul class="nunca aparece">
NUNCA
      </ul>
      <div class="si-hace">
        <div class="aparece"><span class="paso">Primero</span><h3>Lee y explica</h3><p>Revisar solo lee: no borra, no mueve, no cambia ajustes de Windows, no cierra programas y no instala nada. Y no promete que el equipo vaya a ir más rápido.</p></div>
        <div class="aparece"><span class="paso">Después</span><h3>Propone poco, y claro</h3><p>Dos arreglos de una lista cerrada, uno a uno, con lo que cambia, lo que ganas y cómo deshacerlo.</p></div>
        <div class="aparece"><span class="paso">Siempre</span><h3>Lo deja por escrito</h3><p>El historial anota lo que hizo, lo que dejaste para más tarde y lo que decidiste no tocar. Lo puedes guardar y enseñar.</p></div>
      </div>
    </div>
  </section>
'''.replace('NUNCA', nunca, 1)

pagina('arreglos.html', 'Arreglos con tu permiso: qué toca en tu PC y qué no · Argilum',
       'Argilum solo arregla algo si tú le das permiso: dos arreglos de una lista cerrada, uno a uno, con lo que cambia y cómo deshacerlo. Y lo que no hace nunca.',
       cuerpo, scripts=('assets/ejemplo.js', 'assets/ventana.js'))
