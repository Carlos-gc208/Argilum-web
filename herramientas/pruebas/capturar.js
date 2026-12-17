// Uso: node capturar.js ancho alto tema(claro|oscuro) prefijo pagina1 [pagina2...]
// Captura la parte de arriba y la página entera, y avisa de errores y de desbordes horizontales.
const { chromium } = require('playwright');
(async () => {
  const [ancho, alto, tema, prefijo, ...paginas] = process.argv.slice(2);
  const navegador = await chromium.launch();
  const ctx = await navegador.newContext({ viewport: { width: +ancho, height: +alto }, deviceScaleFactor: 1, colorScheme: tema === 'oscuro' ? 'dark' : 'light', reducedMotion: 'reduce' });
  for (const pagina of paginas) {
    const p = await ctx.newPage();
    const errores = [];
    p.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
    p.on('pageerror', (e) => errores.push('uncaught ' + e.message));
    await p.goto('http://127.0.0.1:8123/' + pagina, { waitUntil: 'networkidle' });
    await p.waitForTimeout(400);
    const nombre = pagina.replace(/[^a-z0-9-]/gi, '_') || 'index';
    await p.screenshot({ path: `/tmp/capturas/${prefijo}-${nombre}-arriba.png` });
    await p.screenshot({ path: `/tmp/capturas/${prefijo}-${nombre}-entera.png`, fullPage: true });
    const desborde = await p.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const fuera = [];
      document.querySelectorAll('body *').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > w + 1 || r.left < -1) && !el.closest('.oculto-visual, .saltar, [inert], .menu-movil')) fuera.push(el.tagName + '.' + el.className + ' ' + Math.round(r.left) + '-' + Math.round(r.right));
      });
      return { ancho: w, scroll: document.documentElement.scrollWidth, fuera: fuera.slice(0, 6), alto: document.documentElement.scrollHeight };
    });
    console.log(pagina, JSON.stringify(desborde), errores.length ? 'ERRORES: ' + errores.join(' | ') : 'sin errores');
    await p.close();
  }
  await navegador.close();
})();
