// Hace assets/og.png (la imagen que sale al compartir un enlace de la web): a la
// izquierda el nombre y la frase de la portada; a la derecha, la ventana de ejemplo
// en Diagnóstico, con el tema claro. Uso: web servida en 8123 y
//   node hacer_og.js /ruta/al/repo/assets/og.png
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const SALIDA = process.argv[2] || '/tmp/og/og.png';
const FONDO = process.env.FONDO || '#E8EEF7';
const ESCALA = +(process.env.ESCALA || 0.65);
(async () => {
  fs.mkdirSync('/tmp/og', { recursive: true });
  const b = await chromium.launch();
  // 1. La ventana de ejemplo, en Diagnóstico y con el primer hallazgo abierto.
  const ctx = await b.newContext({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2, colorScheme: 'light' });
  await ctx.addInitScript(() => { try { localStorage.setItem('argilum-tema', 'claro'); } catch (e) {} });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:8123/index.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelector('#ventana').scrollIntoView({ block: 'start' }));
  await p.waitForTimeout(1500);
  await p.click('.ap-nav-boton[data-pagina="diagnostico"]');
  await p.waitForTimeout(500);
  await p.click('.ap [data-accion="empezar"]');
  await p.waitForTimeout(3600);
  for (let i = 0; i < 6 && await p.locator('.ap-capa').count(); i++) {
    await p.click('.ap-capa [data-accion="p-ahora-no"]');
    await p.waitForTimeout(500);
  }
  await p.evaluate(() => { const s = document.querySelector('.ap-scroll'); if (s) s.scrollTop = 0; });
  const hallazgo = p.locator('.ap-pagina:visible [data-accion="hallazgo"], .ap [data-accion="hallazgo"]:visible').first();
  if (await hallazgo.count() && (await hallazgo.getAttribute('aria-expanded')) !== 'true') { await hallazgo.click(); await p.waitForTimeout(700); }
  await p.evaluate(() => { const s = document.querySelector('.ap-scroll'); if (s) s.scrollTop = 0; document.activeElement && document.activeElement.blur(); });
  await p.mouse.move(5, 5);
  await p.waitForTimeout(800);
  const ventana = p.locator('.ap').first();
  await ventana.screenshot({ path: '/tmp/og/ventana.png' });
  const caja = await ventana.boundingBox();
  await ctx.close();
  // 2. La composición, 1200 x 630.
  const icono = 'http://127.0.0.1:8123/assets/icono-512.png';
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>
    html, body { margin: 0; }
    body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: ${FONDO};
      font-family: "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
      -webkit-font-smoothing: antialiased; }
    .panel { position: absolute; inset: 0 auto 0 0; width: 540px; background: #1B2D54; color: #fff; }
    .marca { position: absolute; left: 65px; top: 66px; display: flex; align-items: center; gap: 20px; }
    .marca img { width: 60px; height: 60px; border-radius: 13px; display: block; }
    .marca span { font-size: 36px; font-weight: 600; letter-spacing: -0.01em; }
    .ante { position: absolute; left: 65px; top: 286px; padding-left: 16px; border-left: 4px solid #F2B84B;
      color: #C3CCDD; font-size: 20px; font-weight: 600; line-height: 30px; }
    h1 { position: absolute; left: 65px; top: 322px; width: 420px; margin: 0; font-size: 48px; line-height: 53px;
      font-weight: 700; letter-spacing: -0.02em; }
    p { position: absolute; left: 65px; top: 514px; width: 400px; margin: 0; color: #C3CCDD; font-size: 20px; line-height: 30px; }
    .ventana { position: absolute; left: 584px; top: 60px; width: ${Math.round(caja.width * ESCALA)}px; height: auto;
      border-radius: 8px; box-shadow: 0 8px 24px rgb(16 32 64 / 0.14); }
  </style></head><body>
    <div class="panel">
      <div class="marca"><img src="${icono}" alt=""><span>Argilum</span></div>
      <div class="ante">Diagnóstico para PC con Windows</div>
      <h1>Entiende qué le pasa a tu PC, en palabras claras</h1>
      <p>No usa internet. Revisar no cambia nada, y solo arregla algo con tu permiso.</p>
    </div>
    <img class="ventana" src="file:///tmp/og/ventana.png" alt="">
  </body></html>`;
  fs.writeFileSync('/tmp/og/og.html', html);
  const ctx2 = await b.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const p2 = await ctx2.newPage();
  await p2.goto('file:///tmp/og/og.html', { waitUntil: 'load' });
  await p2.waitForTimeout(300);
  await p2.screenshot({ path: SALIDA });
  await b.close();
  console.log('hecho', SALIDA, 'ventana', Math.round(caja.width), 'x', Math.round(caja.height));
})();
