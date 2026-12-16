import sys, html; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina

# De la más reciente a la más antigua. Sale del historial de cambios del programa, contado para quien lo usa.
NOVEDADES = [
  ('2026-12-16', '16 de diciembre de 2026', 'Tema claro azul', [
    'El <strong>tema claro</strong> deja de ser casi blanco: ahora es azulado, con los mismos colores que el tema claro de esta web. El tema oscuro no cambia.',
  ]),
  ('2026-12-13', '13 de diciembre de 2026', 'Lo que salió de la primera prueba a mano', [
    'Con poco espacio en la unidad de Windows, el arreglo abre <strong>Recomendaciones de limpieza</strong>, que solo enseña lo que puedes liberar en esa unidad. Con poco espacio en otra unidad, sigue abriendo Almacenamiento.',
    '<strong>Cada análisis vuelve a proponer</strong> los arreglos que sigan pendientes, menos los que marcaste «No tocar nada». El botón «Dejarlo para otro día» se llama ahora <strong>Ahora no</strong>.',
    '<strong>Programas de inicio: solo cuentan los activados.</strong> Argilum lee, sin cambiar nada, la marca que Windows pone al desactivar un programa de arranque. El aviso ya no salta por programas que desactivaste, y el informe pone «(desactivado)» detrás de cada uno.',
    'El botón de ese aviso se llama <strong>Aplicaciones de inicio</strong>, como la página de Configuración que abre.',
  ]),
  ('2026-12-12', '12 de diciembre de 2026', 'Arreglos con tu permiso, y su historial', [
    'Tras cada análisis, la ventana propone los arreglos de sus hallazgos, uno a uno, en una <strong>ventana de permiso</strong> que dice por qué, qué cambia, qué se gana y cómo se deshace. Ningún botón es el de por defecto: Intro no hace nada.',
    'Dos arreglos, de momento: <strong>los temporales antiguos de tu usuario a la papelera</strong> (con progreso y «Parar»; Argilum no vacía nunca la papelera) y <strong>abrir la herramienta de Windows adecuada</strong>, que no cambia nada.',
    '<strong>Ver el arreglo</strong> en cada hallazgo con arreglo, y <strong>Solo mirar</strong> en Ajustes, apagado de partida, para que no te proponga ninguno.',
    'La sección <strong>Historial</strong>: todo lo que pasó con los arreglos, con «Dónde comprobarlo», «Deshacer», «Lo que decidiste no tocar» y «Guardar el historial».',
    'La línea de comandos sigue sin cambiar nada.',
  ]),
  ('2026-12-10', '10 de diciembre de 2026', '«Protegido por Windows»', [
    'En el análisis de espacio, lo que antes salía como «Sin clasificar» se llama ahora <strong>Protegido por Windows</strong> y dice qué es: lo que Windows no deja leer sin permisos de administrador (puntos de restauración, recuperación de Windows, carpetas protegidas), que Argilum no pide. Si alguna parte se quedó sin tiempo, también lo dice.',
    'La barra de desplazamiento va de arriba abajo y casi pegada al borde de la ventana, como en las aplicaciones de Windows 11.',
  ]),
  ('2026-12-09', '9 de diciembre de 2026', 'Nítido y fluido en cualquier monitor', [
    'Con dos monitores a distinta escala, los iconos y el logo se ven igual de nítidos en los dos.',
    'Las animaciones van al ritmo del monitor donde está la ventana, también en monitores rápidos.',
    'Al plegar la barra lateral, el logo y el nombre se quedan en su sitio. Un doble clic rápido en el botón de las tres rayas ya no maximiza la ventana.',
  ]),
  ('2026-12-06', '6 de diciembre de 2026', 'Todo en la misma ventana', [
    'En Windows 11, la barra lateral y el contenido llegan arriba del todo, y los botones de minimizar, maximizar y cerrar están dentro de la ventana, iguales que los de Windows 11. En Windows 10, la barra de título de siempre.',
    'En el tema oscuro, la barra lateral es la parte más clara y el contenido la más oscura, en dos planos lisos separados por una línea fina.',
  ]),
  ('2026-12-05', '5 de diciembre de 2026', 'Ventana nueva', [
    '<strong>Ventana nueva</strong>, con las secciones a la izquierda. Inicio tiene las tres acciones (Revisar mi PC, Ver qué ocupa el disco y Revisión para juegos) y el interruptor «Ocultar nombres de programas».',
    'Cada resultado empieza con una frase que lo resume y los botones <strong>Copiar</strong> y <strong>Guardar informe</strong>. Los hallazgos se despliegan de uno en uno.',
    '<strong>Comparar</strong> reúne los informes y las medidas en dos pestañas. Las medidas se dibujan como puntos sobre una misma escala.',
    'Temas <strong>Claro</strong>, <strong>Oscuro</strong> y <strong>Automático</strong>, en Ajustes.',
    'Movimiento suave y corto, como el de Windows 11. Si Windows tiene apagados los efectos de la interfaz, la ventana no se mueve.',
    'Lo que pidió el primer probador: a pantalla completa, el contenido va centrado; la barra lateral se pliega con el botón de tres rayas; y «Copiar» y «Guardar informe» están también encima del informe completo.',
  ]),
  ('2026-11-28', '28 de noviembre de 2026', 'Se llama Argilum', [
    'El programa estrena su nombre, <strong>Argilum</strong>. Los ejecutables son <strong>ArgilumApp.exe</strong> (la ventana) y <strong>argilum.exe</strong> (la línea de comandos).',
    'Listo para probadores: se reparte como un archivo comprimido con un LEEME que explica cómo abrirlo, el aviso de Windows por no estar firmado todavía y cómo quitarlo.',
  ]),
  ('2026-11-21', '19 y 21 de noviembre de 2026', 'Comparar medidas, también en la ventana', [
    'Escribes las pasadas de antes y de después y Argilum hace las mismas cuentas que en la línea de comandos. En la ventana se puede usar la coma decimal.',
    'Al volver a abrirlo siguen escritas las pasadas de la última vez, para añadir las que falten sin teclearlo todo otra vez.',
  ]),
  ('2026-11-16', '16 de noviembre de 2026', 'Juegos, comparar y medidas', [
    '<strong>Revisión para juegos</strong>: el mismo diagnóstico, ordenado para quien juega, con la lista de lo que Argilum no puede saber.',
    '<strong>Comparar dos informes</strong> guardados, para ver qué ha cambiado en el equipo, y <strong>comparar dos series de medidas</strong>, para saber si un cambio se distingue de la variación normal.',
    'La resolución y la frecuencia de la pantalla, y los módulos de memoria, en el diagnóstico.',
    'Al comparar informes, una memoria USB o un disco externo que se enchufa o se quita ya no cuenta como cambio en el equipo.',
  ]),
  ('2026-11-15', '15 de noviembre de 2026', 'Discos físicos y versión de Windows 11', [
    'Cada disco físico dice si es SSD o disco duro, cómo está conectado y el estado de salud que resume Windows. Hay un aviso cuando Windows está instalado en un disco duro mecánico.',
    'La versión de Windows 11 en el informe, con aviso cuando deja de recibir actualizaciones o le quedan menos de 90 días.',
    'La lista de programas que arrancan con Windows y los procesos agrupados por programa.',
    'La ayuda y los errores, en español, y el manual de usuario.',
  ]),
  ('2026-11-14', '14 de noviembre de 2026', 'Qué ocupa el disco', [
    'El análisis de espacio: qué ocupa cada gran parte de la unidad de Windows, con el detalle de las carpetas grandes y avisos sobre la unidad casi llena, el archivo de hibernación, las cachés que crecen, las carpetas de un solo programa y la carpeta Descargas.',
    'Guardar el informe en el archivo que tú elijas, y Cancelar el análisis de espacio.',
    'Pruebas automáticas que impiden al programa usar la red o escribir archivos por su cuenta, y que comprueban que los informes no llevan tu nombre de usuario, el del equipo ni rutas personales.',
  ]),
  ('2026-11-13', '10 a 13 de noviembre de 2026', 'Los primeros pasos', [
    'El diagnóstico, con informe de texto y en formato para programas, y la opción de ocultar los nombres de los procesos.',
    'Las primeras comprobaciones, cada una con su gravedad y su confianza por separado. Si una falla, el resto del informe sigue y dice cuál falló.',
    'Una guardia del tono: sin palabras alarmistas ni exclamaciones.',
  ]),
]

items = []
for fecha, texto, titulo, puntos in NOVEDADES:
    lis = '\n'.join(f'            <li>{p}</li>' for p in puntos)
    items.append(f'''      <li class="novedad">
        <time datetime="{fecha}">{texto}</time>
        <div>
          <h2>{titulo}</h2>
          <ul>
{lis}
          </ul>
        </div>
      </li>''')

cuerpo = '''
  <div class="contenedor">
    <header class="pagina-cabeza">
      <p class="antetitulo">Novedades</p>
      <h1>Lo que ha cambiado en Argilum</h1>
      <p>Argilum todavía no se ha publicado: esto es lo que ha ido cambiando en la versión 0.1.0 mientras se prepara, de lo más reciente a lo más antiguo.</p>
    </header>
    <ol class="novedades" reversed>
''' + '\n'.join(items) + '''
    </ol>
    <p class="novedades-pie">Cuando salga la primera versión pública, aquí estará lo nuevo de cada una.</p>
  </div>
'''

pagina('novedades.html', 'Novedades · Argilum',
       'Lo que ha cambiado en Argilum mientras se prepara su primera versión pública, de lo más reciente a lo más antiguo.',
       cuerpo, actual='novedades.html')
