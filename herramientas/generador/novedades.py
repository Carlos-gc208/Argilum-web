import sys, html; sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from plantilla import pagina

# Una entrada por cada versión publicada, de la más reciente a la más antigua:
#   ('AAAA-MM-DD', 'texto de la fecha', 'Versión X.Y', ['punto 1', 'punto 2', ...])
# Mientras esté vacía, la página solo dice que la primera versión llegará pronto.
# (El historial de cambios durante la preparación ya no sale aquí: está en el historial de git.)
VERSIONES = []

AVISO = (None, 'Próximamente', 'La primera versión', [
    'La primera versión de Argilum está en pruebas y, de momento, solo la tienen los probadores. Cuando salga para todo el mundo, la tendrás en la página de <a href="descarga.html">Descarga</a>, y aquí verás lo nuevo de cada versión.',
])

items = []
for fecha, texto, titulo, puntos in (VERSIONES or [AVISO]):
    if len(puntos) == 1:
        lis = f'          <p class="novedad-texto">{puntos[0]}</p>'
    else:
        lis = '          <ul>\n' + '\n'.join(f'            <li>{p}</li>' for p in puntos) + '\n          </ul>'
    items.append(f'''      <li class="novedad">
        {f'<time datetime="{fecha}">{texto}</time>' if fecha else f'<p class="novedad-fecha">{texto}</p>'}
        <div>
          <h2>{titulo}</h2>
{lis}
        </div>
      </li>''')

cuerpo = '''
  <div class="contenedor">
    <header class="pagina-cabeza">
      <p class="antetitulo">Novedades</p>
      <h1>Las versiones de Argilum</h1>
      <p>Aquí saldrá cada nueva versión de Argilum y lo que trae, de la más reciente a la más antigua.</p>
    </header>
    <ol class="novedades novedades--final" reversed>
''' + '\n'.join(items) + '''
    </ol>
  </div>
'''

pagina('novedades.html', 'Novedades: las versiones de Argilum',
       'Las nuevas versiones de Argilum y lo que trae cada una. Aún no ha salido la primera.',
       cuerpo, actual='novedades.html')
