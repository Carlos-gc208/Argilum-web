import sys; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina

cuerpo = '''
  <div class="contenedor no-encontrada">
    <p class="antetitulo">Error 404</p>
    <h1>Esta página no existe</h1>
    <p>Puede que el enlace esté mal escrito o que la página haya cambiado de sitio. Todo lo de Argilum está en la página principal y en la guía de uso.</p>
    <div class="portada-botones">
      <a class="boton boton--principal" href="/">Ir a la página principal</a>
      <a class="boton boton--secundario" href="/guia.html">Abrir la guía de uso</a>
    </div>
  </div>
'''

pagina('404.html', 'Página no encontrada · Argilum',
       'Esta página no existe. Todo lo de Argilum está en la página principal y en la guía de uso.',
       cuerpo, absoluta=True, indexar=False)
