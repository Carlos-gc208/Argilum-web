// Cambio de tema a velocidad normal: con ratón, con teclado, desde el menú del móvil y desde la ventana.
const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:8123/';
(async () => {
  const b = await chromium.launch();
  let fallos = 0;
  const ok = (c, m) => { console.log((c ? 'OK   ' : 'FALLO') + ' ' + m); if (!c) fallos++; };
  for (const mov of ['no-preference', 'reduce']) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 860 }, colorScheme: 'light', reducedMotion: mov });
    const p = await ctx.newPage();
    const avisos = [];
    p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') avisos.push(m.text()); });
    p.on('pageerror', (e) => avisos.push('uncaught: ' + e.message));
    await p.goto(BASE + 'index.html', { waitUntil: 'load' });
    await p.waitForTimeout(400);
    const estado = () => p.evaluate(() => {
      const g = document.querySelector('.tema--cabecera');
      const sel = g.querySelector('[aria-checked="true"]');
      const marca = getComputedStyle(g, '::before');
      const rg = g.getBoundingClientRect();
      const m = new DOMMatrix(marca.transform);
      const xMarca = rg.left + 1 + 2 + m.m41; // borde + left
      const xBoton = sel.getBoundingClientRect().left;
      return { tema: document.documentElement.dataset.tema || 'auto', sel: sel.dataset.temaValor, clase: document.documentElement.classList.contains('cambia-tema'), desfase: Math.round(Math.abs(xMarca - xBoton) * 10) / 10, guardado: localStorage.getItem('argilum-tema') };
    });
    await p.evaluate(() => { window.__vt = 0; const o = document.startViewTransition && document.startViewTransition.bind(document); if (o) document.startViewTransition = (...a) => { window.__vt++; return o(...a); }; });
    for (const v of ['oscuro', 'claro', 'auto', 'oscuro']) {
      await p.locator(`.tema--cabecera [data-tema-valor="${v}"]`).click();
      await p.waitForTimeout(900);
      const e = await estado();
      ok(e.tema === v && e.sel === v && !e.clase && e.desfase < 0.6, `[${mov}] ratón → ${v}: ${JSON.stringify(e)}`);
    }
    const circulos = await p.evaluate(() => window.__vt);
    ok(circulos === 4, `[${mov}] el tema se abre en círculo las 4 veces (${circulos})`);
    // Teclado: flechas dentro del selector.
    await p.locator('.tema--cabecera [data-tema-valor="oscuro"]').focus();
    await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(900);
    let e = await estado();
    ok(e.tema === 'claro' && !e.clase && e.desfase < 0.6, `[${mov}] teclado ← claro: ${JSON.stringify(e)}`);
    ok(await p.evaluate(() => document.activeElement.dataset.temaValor) === 'claro', `[${mov}] el foco sigue en el botón elegido`);
    await p.keyboard.press('End'); await p.waitForTimeout(900);
    e = await estado();
    ok(e.tema === 'oscuro' && !e.clase, `[${mov}] teclado Fin → oscuro`);
    // Dos cambios seguidos muy rápidos: el último manda y nada se queda a medias.
    await p.locator('.tema--cabecera [data-tema-valor="claro"]').click();
    await p.locator('.tema--cabecera [data-tema-valor="auto"]').click({ delay: 10 });
    await p.waitForTimeout(1000);
    e = await estado();
    ok(e.tema === 'auto' && !e.clase && e.desfase < 0.6, `[${mov}] dos cambios seguidos: ${JSON.stringify(e)}`);
    // Al recargar se recuerda.
    await p.locator('.tema--cabecera [data-tema-valor="oscuro"]').click(); await p.waitForTimeout(900);
    await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(400);
    e = await estado();
    ok(e.tema === 'oscuro' && e.sel === 'oscuro' && e.desfase < 0.6, `[${mov}] al recargar sigue oscuro y la marca en su sitio: ${JSON.stringify(e)}`);
    // Desde el menú del móvil.
    await p.setViewportSize({ width: 390, height: 844 });
    await p.locator('.menu-boton').click(); await p.waitForTimeout(400);
    await p.locator('#menu-movil [data-tema-valor="claro"]').click(); await p.waitForTimeout(900);
    e = await p.evaluate(() => ({ tema: document.documentElement.dataset.tema, clase: document.documentElement.classList.contains('cambia-tema'), menu: document.getElementById('menu-movil').classList.contains('abierto') }));
    ok(e.tema === 'claro' && !e.clase && e.menu, `[${mov}] desde el menú del móvil: ${JSON.stringify(e)}`);
    await p.locator('.menu-boton').click(); await p.waitForTimeout(400);
    ok(!(await p.evaluate(() => document.getElementById('menu-movil').classList.contains('abierto'))), `[${mov}] el botón Menú lo cierra`);
    // Desde Ajustes de la ventana de ejemplo.
    await p.setViewportSize({ width: 1280, height: 860 });
    await p.waitForTimeout(300);
    const ajustes = p.locator('.ventana .ap-nav-boton', { hasText: 'Ajustes' });
    if (await ajustes.count()) {
      await ajustes.first().click(); await p.waitForTimeout(500);
      const opc = p.locator('.ventana [data-valor="oscuro"]');
      if (await opc.count()) {
        await opc.first().click(); await p.waitForTimeout(900);
        e = await p.evaluate(() => ({ tema: document.documentElement.dataset.tema, clase: document.documentElement.classList.contains('cambia-tema') }));
        ok(e.tema === 'oscuro' && !e.clase, `[${mov}] desde Ajustes de la ventana: ${JSON.stringify(e)}`);
      } else ok(false, `[${mov}] no encuentro el tema en Ajustes de la ventana`);
    } else ok(false, `[${mov}] no encuentro Ajustes en la ventana`);
    ok(avisos.length === 0, `[${mov}] consola limpia${avisos.length ? ': ' + avisos.join(' | ') : ''}`);
    await ctx.close();
  }
  await b.close();
  console.log(fallos ? `${fallos} FALLOS` : 'todo bien');
})();
