/* La descarga para probadores: pide la contraseña, baja el archivo cifrado y lo descifra aquí, en el
   navegador. La contraseña no se envía a ningún sitio ni se guarda. El archivo publicado está cifrado
   (lo prepara herramientas/descarga/cifrar.py): sin la contraseña no sirve de nada bajarlo. */
(function () {
  'use strict';
  var caja = document.querySelector('[data-probadores]');
  if (!caja) return;
  var abrir = caja.querySelector('[data-abrir]');
  var form = caja.querySelector('form');
  var campo = form.querySelector('input');
  var ver = form.querySelector('[data-ver]');
  var enviar = form.querySelector('[type="submit"]');
  var error = form.querySelector('[data-error]');
  var estado = form.querySelector('[data-estado]');
  var barra = form.querySelector('progress');
  var hecho = caja.querySelector('[data-hecho]');
  var trabajando = false;

  function Aviso(texto) { this.texto = texto; }
  function bytes(b64) { return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }); }
  function mostrarError(texto) {
    error.textContent = texto;
    error.hidden = !texto;
    if (texto) campo.setAttribute('aria-invalid', 'true'); else campo.removeAttribute('aria-invalid');
  }
  function decir(texto) { estado.textContent = texto; estado.hidden = !texto; }

  abrir.addEventListener('click', function () {
    abrir.hidden = true;
    form.hidden = false;
    campo.focus();
  });
  ver.addEventListener('change', function () { campo.type = ver.checked ? 'text' : 'password'; });
  campo.addEventListener('input', function () { mostrarError(''); });

  async function pedir(url, opciones) {
    var r;
    try { r = await fetch(url, opciones); } catch (e) { r = null; }
    if (!r || !r.ok) throw new Aviso('No se ha podido bajar el archivo. Mira si tienes internet y vuelve a probar.');
    return r;
  }

  async function abrirClave(datos, clave) {
    var base = await crypto.subtle.importKey('raw', new TextEncoder().encode(clave), 'PBKDF2', false, ['deriveKey']);
    var derivada = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt: bytes(datos.sal), iterations: datos.vueltas },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    try {
      var cruda = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(datos.ivClave) }, derivada, bytes(datos.claveCifrada));
      return await crypto.subtle.importKey('raw', cruda, 'AES-GCM', false, ['decrypt']);
    } catch (e) {
      throw new Aviso('Esa contraseña no es. Mira que esté escrita igual que te la dieron, con sus mayúsculas y signos.');
    }
  }

  async function bajar(datos) {
    var r = await pedir('descargas/' + datos.archivo);
    var total = datos.bytes + 16, lleva = 0, lector = r.body.getReader(), todo = new Uint8Array(total);
    barra.max = total;
    barra.value = 0;
    barra.hidden = false;
    try {
      for (;;) {
        var trozo = await lector.read();
        if (trozo.done) break;
        todo.set(trozo.value, lleva);
        lleva += trozo.value.length;
        barra.value = lleva;
      }
    } catch (e) { lleva = -1; }
    if (lleva !== total) throw new Aviso('La descarga se ha cortado. Vuelve a probar.');
    return todo;
  }

  form.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    if (trabajando) return;
    var clave = campo.value.normalize('NFC').trim();
    if (!clave) { mostrarError('Escribe la contraseña de probador.'); campo.focus(); return; }
    if (!window.crypto || !crypto.subtle) { mostrarError('Este navegador no puede abrir la descarga. Prueba con Edge, Chrome o Firefox al día.'); return; }
    trabajando = true;
    mostrarError('');
    enviar.setAttribute('aria-disabled', 'true');
    try {
      decir('Comprobando la contraseña…');
      var datos = await (await pedir('descargas/probadores.json', { cache: 'no-cache' })).json();
      var llave = await abrirClave(datos, clave);
      decir('Bajando Argilum…');
      var cifrado = await bajar(datos);
      decir('Preparando el archivo…');
      var zip;
      try { zip = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(datos.ivArchivo) }, llave, cifrado); }
      catch (e) { throw new Aviso('El archivo no ha llegado bien. Vuelve a probar.'); }
      var url = URL.createObjectURL(new Blob([zip], { type: 'application/zip' }));
      var a = document.createElement('a');
      a.href = url;
      a.download = datos.nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      campo.value = '';
      form.hidden = true;
      hecho.hidden = false;
      hecho.focus();
    } catch (e) {
      mostrarError(e instanceof Aviso ? e.texto : 'Algo ha fallado. Recarga la página y vuelve a probar.');
      campo.focus();
      campo.select();
    } finally {
      trabajando = false;
      enviar.removeAttribute('aria-disabled');
      barra.hidden = true;
      decir('');
    }
  });

  caja.querySelector('[data-otra]').addEventListener('click', function () {
    hecho.hidden = true;
    form.hidden = false;
    campo.focus();
  });
})();
