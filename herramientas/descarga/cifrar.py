# Prepara la descarga para probadores: cifra el .zip con la contraseña de probador.
#
#     python3 herramientas/descarga/cifrar.py ruta/Argilum-0.1.0.zip 0.1.0
#
# Pide la contraseña al ejecutarlo (o la lee de la variable ARGILUM_CLAVE). La contraseña no se guarda
# en ningún archivo: NO la escribas en este repositorio, que es público.
#
# Deja en descargas/ el archivo cifrado y probadores.json, que es lo que lee assets/probadores.js.
# Después hay que volver a generar las páginas (herramientas/generador/todo.py): Descarga enseña la
# huella y el tamaño de probadores.json.
#
# Cómo va: el .zip se cifra con una clave al azar (AES-256-GCM), y esa clave, con otra que sale de la
# contraseña (PBKDF2-SHA256). Así la web sabe si la contraseña es buena antes de bajar el archivo.
import base64, getpass, hashlib, json, os, pathlib, sys, unicodedata
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

VUELTAS = 1_500_000  # lo que cuesta probar cada contraseña: alrededor de un segundo en un PC normal
DESTINO = pathlib.Path(__file__).resolve().parents[2] / 'descargas'


def b64(datos):
    return base64.b64encode(datos).decode()


def main():
    if len(sys.argv) != 3:
        sys.exit('Uso: cifrar.py ARCHIVO.zip VERSIÓN')
    origen, version = pathlib.Path(sys.argv[1]), sys.argv[2]
    clave = os.environ.get('ARGILUM_CLAVE') or getpass.getpass('Contraseña de probador: ')
    clave = unicodedata.normalize('NFC', clave).strip()
    if not clave:
        sys.exit('Falta la contraseña.')
    datos = origen.read_bytes()
    clave_archivo = AESGCM.generate_key(bit_length=256)
    sal, iv_clave, iv_archivo = os.urandom(16), os.urandom(12), os.urandom(12)
    derivada = hashlib.pbkdf2_hmac('sha256', clave.encode('utf-8'), sal, VUELTAS, 32)
    cifrado = AESGCM(clave_archivo).encrypt(iv_archivo, datos, None)

    DESTINO.mkdir(exist_ok=True)
    for viejo in DESTINO.glob('*.cifrado'):
        viejo.unlink()
    # El nombre cambia cada vez que se cifra, para que el navegador no mezcle un archivo guardado con otro nuevo.
    nombre = f'argilum-{version}-{hashlib.sha256(cifrado).hexdigest()[:10]}.cifrado'
    (DESTINO / nombre).write_bytes(cifrado)
    (DESTINO / 'probadores.json').write_text(json.dumps({
        'version': version,
        'nombre': origen.name,
        'bytes': len(datos),
        'sha256': hashlib.sha256(datos).hexdigest(),
        'archivo': nombre,
        'vueltas': VUELTAS,
        'sal': b64(sal),
        'ivClave': b64(iv_clave),
        'claveCifrada': b64(AESGCM(derivada).encrypt(iv_clave, clave_archivo, None)),
        'ivArchivo': b64(iv_archivo),
    }, indent=2) + '\n', encoding='utf-8')
    print('escrito', nombre, len(cifrado))


main()
