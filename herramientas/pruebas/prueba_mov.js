// Pruebas del movimiento de la web: sin errores ni avisos en la consola, nada que se quede
// oculto al bajar, y que todo vuelva a su sitio al acabar las animaciones.
// Uso: node prueba_mov.js [ancho] [alto] [claro|oscuro] [reduce]
const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:8123/';
const PAGINAS = ['index.html', 'que-hace.html', 'arreglos.html', 'privacidad.html', 'juegos.html', 'guia.html', 'descarga.html', 'novedades.html', 'ayuda.html', 'pc-lento.html', 'disco-lleno.html', 'programas-inicio.html', '404.html'];
(async () => {
  const [ancho = '1440', alto = '900', tema = 'claro', mov = ''] = process.argv.slice(2);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: +ancho, height: +alto }, colorScheme: tema === 'oscuro' ? 'dark' : 'light', reducedMotion: mov === 'reduce' ? 'reduce' : 'no-preference' });
  let fallos = 0;
  const ok = (c, m) => { console.log((c ? 'OK   ' : 'FALLO') + ' ' + m); if (!c) fallos++; };
  for (const pag of PAGINAS) {
    const p = await ctx.newPage();
    const avisos = [];
    p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') avisos.push(m.type() + ': ' + m.text()); });
    p.on('pageerror', (e) => avisos.push('uncaught: ' + e.message));
    await p.goto(BASE + pag, { waitUntil: 'load' });
    // Al cargar: cuántas animaciones hay y que acaben.
    const alCargar = await p.evaluate(() => document.getAnimations().map((a) => a.animationName || a.constructor.name));
    await p.waitForTimeout(1500);
    // Bajar poco a poco hasta el final, como una persona.
    const altoPag = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= altoPag; y += Math.round(+alto * 0.6)) {
      await p.evaluate((yy) => window.scrollTo(0, yy), y);
      await p.waitForTimeout(90);
    }
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await p.waitForTimeout(1300);
    const estado = await p.evaluate(() => {
      const ocultos = [];
      document.querySelectorAll('main *, .cabecera *, .pie *').forEach((el) => {
        if (el.closest('.ap, .menu-movil, .oculto-visual, [hidden], details:not([open]) > :not(summary)')) return;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') return;
        if (+cs.opacity < 0.999 && !el.matches('.boton[aria-disabled="true"], .boton[aria-disabled="true"] *')) ocultos.push(el.tagName + '.' + el.className + ' opacidad ' + cs.opacity);
        if (cs.transform !== 'none' && !el.closest('.ventana, .plegar[aria-expanded="true"]')) {
          // Solo valen transformaciones que no muevan nada de sitio.
          const m = cs.transform.match(/matrix\(([^)]+)\)/);
          if (m) {
            const v = m[1].split(',').map(Number);
            if (Math.abs(v[4]) > 0.01 || Math.abs(v[5]) > 0.01 || Math.abs(v[0] - 1) > 0.001) ocultos.push(el.tagName + '.' + el.className + ' movido ' + cs.transform);
          }
        }
      });
      const vivas = document.getAnimations().filter((a) => a.playState === 'running').map((a) => a.animationName || a.transitionProperty || 'anim');
      const nombres = [];
      document.querySelectorAll('*').forEach((el) => {
        const n = getComputedStyle(el).viewTransitionName;
        if (n && n !== 'none') nombres.push(n);
        const n2 = getComputedStyle(el, '::after').viewTransitionName;
        if (n2 && n2 !== 'none' && getComputedStyle(el, '::after').content !== 'none') nombres.push(n2 + '(::after)');
      });
      return { ocultos: ocultos.slice(0, 8), nOcultos: ocultos.length, vivas, nombres, js: document.documentElement.className, hayAparece: !!document.querySelector('.aparece') };
    });
    ok(estado.nOcultos === 0, `${pag}: todo a la vista y en su sitio tras bajar${estado.nOcultos ? ' → ' + estado.ocultos.join(' | ') : ''}`);
    ok(estado.vivas.length === 0, `${pag}: ninguna animación sigue en marcha${estado.vivas.length ? ' → ' + estado.vivas.join(',') : ''}`);
    ok(new Set(estado.nombres).size === estado.nombres.length, `${pag}: nombres de transición únicos (${estado.nombres.join(', ') || 'ninguno'})`);
    if (mov === 'reduce') { ok(alCargar.some((n) => String(n).startsWith('argilum-')), `${pag}: con «reducir movimiento» también hay animaciones al cargar (${alCargar.filter((n) => String(n).startsWith('argilum-')).length})`); ok(/js-listo/.test(estado.js) === estado.hayAparece, `${pag}: aparición al bajar ${estado.hayAparece ? "activa" : "(esta página no la usa)"} (${estado.js})`); }
    else console.log(`      ${pag}: animaciones al cargar: ${alCargar.filter((n) => String(n).startsWith('argilum-')).length}`);
    ok(avisos.length === 0, `${pag}: consola limpia${avisos.length ? ' → ' + avisos.join(' | ') : ''}`);
    await p.close();
  }
  await b.close();
  console.log(fallos ? `${fallos} FALLOS` : 'todo bien');
  process.exit(fallos ? 1 : 0);
})();
