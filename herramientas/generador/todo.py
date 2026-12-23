# Genera todas las páginas de la web de Argilum: python3 herramientas/generador/todo.py
import pathlib, runpy
AQUI = pathlib.Path(__file__).resolve().parent
for s in ['inicio', 'que_hace', 'arreglos', 'privacidad', 'juegos', 'descarga', 'guia', 'novedades', 'ayuda', 'no_encontrada']:
    runpy.run_path(str(AQUI / f'{s}.py'), run_name='__main__')
