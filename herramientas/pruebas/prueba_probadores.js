// La descarga para probadores. Uso, con la web servida en 8123:
//   ARGILUM_CLAVE='…' node herramientas/pruebas/prueba_probadores.js
// La contraseña se pasa al ejecutarla: no se escribe aquí, porque el repositorio es público.
const { chromium } = require('playwright'), fs = require('fs'), crypto = require('crypto');
const URL = `http://127.0.0.1:${process.env.PUERTO || 8123}/descarga.html`, CLAVE = process.env.ARGILUM_CLAVE;
const datos = JSON.parse(fs.readFileSync('descargas/probadores.json', 'utf8'));
let fallos = 0;
const ok = (b, t) => { console.log((b ? 'bien  ' : 'FALLO ') + t); if (!b) fallos++; };
(async () => {
  if (!CLAVE) throw new Error('Falta ARGILUM_CLAVE');
  const b = await chromium.launch();
  const c = await b.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
  const p = await c.newPage(), consola = [], pedidos = [];
  p.on('pageerror', e => consola.push(String(e)));
  p.on('console', m => m.type() === 'error' && consola.push(m.text()));
  p.on('request', r => pedidos.push(r.url() + ' ' + (r.postData() || '')));
  await p.goto(URL);
  ok(!(await p.locator('.probador').isVisible()), 'La contraseña no se ve hasta pulsar Descargar');
  await p.click('[data-abrir]');
  ok(await p.evaluate(() => document.activeElement.id === 'clave-probador'), 'Al pulsar, el cursor queda en la contraseña');
  await p.keyboard.press('Enter');
  ok(/Escribe/.test(await p.textContent('[data-error]')), 'Vacía: lo dice');
  await p.fill('#clave-probador', CLAVE + 'x');
  await p.keyboard.press('Enter');
  await p.waitForFunction(() => /no es/.test(document.querySelector('[data-error]').textContent), null, { timeout: 60000 });
  ok(!pedidos.some(u => u.includes('.cifrado')), 'Contraseña mala: lo dice y no baja el archivo');
  // Descarga cortada: avisa y deja repetir
  await p.route('**/*.cifrado', r => r.fulfill({ status: 200, body: 'corto' }));
  await p.fill('#clave-probador', CLAVE);
  await p.keyboard.press('Enter');
  await p.waitForFunction(() => /cortado/.test(document.querySelector('[data-error]').textContent), null, { timeout: 60000 });
  ok(true, 'Descarga cortada: lo dice');
  await p.unroute('**/*.cifrado');
  const espera = p.waitForEvent('download', { timeout: 120000 });
  await p.fill('#clave-probador', '  ' + CLAVE + ' ');
  await p.keyboard.press('Enter');
  const d = await espera;
  const h = crypto.createHash('sha256').update(fs.readFileSync(await d.path())).digest('hex');
  ok(d.suggestedFilename() === datos.nombre, 'Se guarda como ' + datos.nombre);
  ok(h === datos.sha256, 'El .zip que llega es idéntico al original');
  ok((await p.textContent('main')).includes(h), 'La huella de la página es la del archivo');
  await p.waitForSelector('[data-hecho]:not([hidden])');
  ok(true, 'Sale qué hacer después');
  ok(!pedidos.some(u => u.includes(CLAVE) || u.includes(encodeURIComponent(CLAVE))), 'La contraseña no sale del navegador');
  ok(!(await p.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie]))).includes(CLAVE), 'Ni se guarda');
  ok(consola.length === 0, 'Consola limpia ' + consola.join(' | '));
  for (const ancho of [320, 390]) {
    const m = await b.newPage({ viewport: { width: ancho, height: 800 } });
    await m.goto(URL);
    await m.click('[data-abrir]');
    ok(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `A ${ancho} px no se sale a lo ancho`);
    await m.close();
  }
  const s = await (await b.newContext({ javaScriptEnabled: false })).newPage();
  await s.goto(URL);
  ok(await s.locator('noscript strong').isVisible() && !(await s.locator('[data-abrir]').isVisible()), 'Sin JavaScript: lo explica');
  await b.close();
  console.log(fallos ? `${fallos} fallos` : 'Todo bien');
  process.exit(fallos ? 1 : 0);
})();
