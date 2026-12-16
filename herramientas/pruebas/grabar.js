// Graba un recorrido corto por la web con el movimiento nuevo (para enseñarlo y revisarlo).
const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:8123/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, colorScheme: 'light', recordVideo: { dir: '/tmp/mov/video', size: { width: 1280, height: 720 } } });
  // Solo para la grabación: una flecha de ratón que se vea en el vídeo.
  await ctx.addInitScript(() => {
    const poner = () => {
      const c = document.createElement('div');
      c.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 3l13 8-6 1.5L9 19z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;view-transition-name:cursor-demo;transform:translate(-4px,-3px)';
      document.documentElement.appendChild(c);
      const mover = (x, y) => { c.style.left = x + 'px'; c.style.top = y + 'px'; };
      try { const u = JSON.parse(sessionStorage.getItem('cursor-demo') || 'null'); if (u) mover(u.x, u.y); } catch (e) {}
      document.addEventListener('mousemove', (e) => { mover(e.clientX, e.clientY); try { sessionStorage.setItem('cursor-demo', JSON.stringify({ x: e.clientX, y: e.clientY })); } catch (er) {} }, true);
    };
    if (document.documentElement) poner();
    else new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); poner(); } }).observe(document, { childList: true });
  });
  const p = await ctx.newPage();
  const espera = (ms) => p.waitForTimeout(ms);
  const centro = (sel) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, sel);
  const ir = async (sel, pasos = 12) => { const c = await centro(sel); await p.mouse.move(c.x, c.y, { steps: pasos }); };
  const pulsar = async (sel) => { await ir(sel); await espera(250); await p.mouse.down(); await espera(70); await p.mouse.up(); };
  await p.goto(BASE + 'index.html', { waitUntil: 'load' });
  await p.evaluate(() => localStorage.removeItem('argilum-tema'));
  await p.reload({ waitUntil: 'load' });
  await espera(1700);
  // El botón principal reacciona al ratón.
  await ir('.portada-botones .boton--principal', 20);
  await espera(700);
  await p.mouse.move(640, 700, { steps: 10 });
  // Bajar hasta «Sigue por aquí»: los cuadros entran escalonados.
  for (let i = 0; i < 14; i++) { await p.mouse.wheel(0, 120); await espera(60); }
  const destino = await p.evaluate(() => document.querySelector('.paginas').getBoundingClientRect().top + window.scrollY - 160);
  await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), destino);
  await espera(1600);
  // Un cuadro bajo el ratón.
  await ir('.paginas li:nth-child(2) a', 16);
  await espera(900);
  await ir('.paginas li:nth-child(6) a', 16);
  await espera(1000);
  // Cambio a oscuro desde el selector de la cabecera.
  await pulsar('.tema--cabecera [data-tema-valor="oscuro"]');
  await espera(1400);
  // Paso a otra página: la cabecera se queda y la raya dorada llega a su sitio.
  await pulsar('.menu-principal li:nth-child(1) a');
  await p.waitForLoadState('load');
  await espera(1500);
  await pulsar('.menu-principal li:nth-child(3) a');
  await p.waitForLoadState('load');
  await espera(1500);
  // El logo se dibuja.
  await ir('.cabecera .marca', 14);
  await espera(1100);
  // De vuelta al claro.
  await pulsar('.tema--cabecera [data-tema-valor="claro"]');
  await espera(1500);
  await p.close();
  await ctx.close();
  await b.close();
})();
