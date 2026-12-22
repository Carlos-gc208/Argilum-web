const { chromium } = require('playwright');
const [,, ancho, alto, tema, prefijo] = process.argv;
(async () => {
  const navegador = await chromium.launch();
  const errores = [];
  const ctx = await navegador.newContext({ viewport: { width: +ancho, height: +alto }, deviceScaleFactor: 1, colorScheme: tema === 'oscuro' ? 'dark' : 'light' });
  const p = await ctx.newPage();
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errores.push(m.type() + ': ' + m.text()); });
  p.on('pageerror', e => errores.push('pageerror: ' + e.message));
  await p.goto('http://127.0.0.1:8123/index.html', { waitUntil: 'networkidle' });
  const v = p.locator('#ventana .ventana');
  await p.evaluate(() => document.querySelector('#ventana').scrollIntoView({block:'start'}));
  await p.waitForTimeout(300);
  const tab = async (k) => { 
    const estrecha = await p.evaluate(() => document.querySelector('.ap').dataset.plegada === 'si');
    if (!await p.locator('.ap-nav').isVisible()) { await p.click('.ap-plegar'); await p.waitForTimeout(300); } // en el móvil, la barra está recogida
    await p.click(`.ap-nav-boton[data-pagina="${k}"]`); await p.waitForTimeout(450); };
  // Diagnóstico
  await tab('diagnostico');
  await p.click('.ap [data-accion="empezar"]');
  await p.waitForTimeout(3400);
  await p.click('[data-accion="ver-permiso"]'); await p.waitForTimeout(400);
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-a-dialogo.png` });
  await p.click('.ap-capa [data-accion="p-confirmar"]'); await p.waitForTimeout(400);
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-b-abierto.png` });
  await p.click('.ap-capa [data-accion="p-seguir"]'); await p.waitForTimeout(400);
  await p.click('.ap-capa [data-accion="p-no-tocar"]'); await p.waitForTimeout(400);
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-c-diagnostico.png` });
  await p.evaluate(() => { const s = document.querySelector('.ap-scroll'); s.scrollTop = 600; });
  await p.waitForTimeout(200);
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-d-diagnostico-abajo.png` });
  // Juegos
  await tab('juegos');
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-e-juegos.png` });
  // Espacio
  await tab('espacio');
  await p.click('.ap [data-accion="empezar"]');
  await p.waitForTimeout(2000);
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-f-espacio-midiendo.png` });
  await p.waitForTimeout(5500);
  // cerrar cadena con Ahora no
  if (await p.locator('[data-accion="ver-permiso"]').count()) { await p.click('[data-accion="ver-permiso"]'); await p.waitForTimeout(400); }
  if (await p.locator('.ap-capa').count()) { await v.screenshot({ path: `/tmp/capturas/${prefijo}-g-espacio-dialogo.png` }); await p.click('.ap-capa [data-accion="p-ahora-no"]'); await p.waitForTimeout(300); }
  await p.click('.ap [data-accion="parte"][data-i="0"]'); await p.waitForTimeout(400);
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-h-espacio.png` });
  // Comparar
  await tab('comparar');
  await p.click('.ap [data-accion="elegir"][data-cual="antes"]');
  await p.click('.ap [data-accion="elegir"][data-cual="despues"]');
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-i-comparar.png` });
  await p.click('.ap [data-accion="comparar"]'); await p.waitForTimeout(400);
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-j-comparado.png` });
  await p.click('.ap [data-accion="pestana"][data-pestana="medidas"]'); await p.waitForTimeout(400);
  await p.click('.ap [data-accion="calcular"]'); await p.waitForTimeout(400);
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-k-medidas.png` });
  // Historial y Ajustes
  await tab('historial');
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-l-historial.png` });
  await tab('ajustes');
  await v.screenshot({ path: `/tmp/capturas/${prefijo}-m-ajustes.png` });
  console.log(errores.join('\n') || 'sin errores');
  await navegador.close();
})();
