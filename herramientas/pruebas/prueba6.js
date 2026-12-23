const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'light' });
  const p = await ctx.newPage();
  const errores = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errores.push(p.url() + ' ' + m.text()); });
  p.on('pageerror', e => errores.push('pageerror: ' + e.message));
  let fallos = 0;
  const ok = (cond, msg) => { if (!cond) fallos++; console.log((cond ? 'OK   ' : 'FALLO') + ' ' + msg); };
  const B = 'http://127.0.0.1:8123/';

  // 1. Arreglos: el arreglo de ejemplo
  await p.goto(B + 'arreglos.html', { waitUntil: 'networkidle' });
  const demo = p.locator('[data-demo-permiso]');
  await demo.scrollIntoViewIfNeeded();
  await demo.locator('[data-accion="ver"]').click();
  await p.waitForTimeout(1900);
  ok(/Mandar 1,5\sGiB a la papelera/.test(await demo.innerText()), 'Arreglos: la ventana de permiso nombra el cambio');
  await demo.locator('button', { hasText: 'Mandar' }).click();
  await p.waitForTimeout(700);
  await demo.locator('button', { hasText: 'Parar' }).click();
  await p.waitForTimeout(1200);
  ok(/papelera/i.test(await demo.innerText()), 'Arreglos: resultado tras Parar');
  ok(/papelera|parado/i.test(await p.locator('[data-mini-historial]').innerText()), 'Arreglos: el mini historial lo anota');
  await p.locator('[data-reiniciar-permiso]').click(); await p.waitForTimeout(300);
  ok(await demo.locator('[data-accion="ver"]').count() === 1, 'Arreglos: Volver a empezar');
  ok(await p.locator('.menu-principal a[aria-current="page"]').innerText() === 'Arreglos', 'Arreglos: marcado en el menú');

  // 2. Privacidad: ocultar nombres
  await p.goto(B + 'privacidad.html', { waitUntil: 'networkidle' });
  const oc = p.locator('[data-demo-ocultar]');
  const antes = await oc.locator('pre').innerText();
  await oc.locator('[role="switch"]').click(); await p.waitForTimeout(300);
  const despues = await oc.locator('pre').innerText();
  ok(/juego\.exe/.test(antes) && !/juego\.exe/.test(despues), 'Privacidad: ocultar nombres cambia el extracto');
  await p.click('a[href="#detalle"]'); await p.waitForTimeout(600);
  ok(await p.evaluate(() => { const r = document.getElementById('detalle').getBoundingClientRect(); return r.top < 200 && r.top > -10; }), 'Privacidad: el enlace baja al detalle');

  // 3. Juegos: calculadora
  await p.goto(B + 'juegos.html', { waitUntil: 'networkidle' });
  const calc = p.locator('[data-calculadora]');
  await calc.locator('button', { hasText: 'Calcular' }).click(); await p.waitForTimeout(300);
  ok(/\+2,9, un \+4,7 %/.test(await calc.innerText()), 'Juegos: la calculadora da el resultado de ejemplo');

  // 4. Qué hace: muestra del hallazgo y enlace a la ventana
  await p.goto(B + 'que-hace.html', { waitUntil: 'networkidle' });
  ok((await p.locator('[data-muestra-hallazgo]').innerText()).length > 100, 'Qué hace: se ve el hallazgo de muestra');
  await p.locator('a[href="./#ventana-espacio"]').click();
  await p.waitForLoadState('networkidle'); await p.waitForTimeout(900);
  ok(p.url().endsWith('/#ventana-espacio'), 'Qué hace → portada: ' + p.url());
  ok(await p.locator('.ap-nav-boton[data-pagina="espacio"]').getAttribute('aria-selected') === 'true', 'La ventana abre Espacio');
  ok(await p.evaluate(() => { const r = document.querySelector('.ventana-figura').getBoundingClientRect(); return r.top < 140 && r.bottom > 300; }), 'La ventana queda a la vista');

  // 5. Enlaces antiguos de la portada
  await p.goto(B + 'index.html#descarga'); await p.waitForTimeout(600);
  ok(p.url().endsWith('descarga.html'), '#descarga lleva a descarga.html');
  await p.goto(B + '#preguntas'); await p.waitForTimeout(600);
  ok(p.url().endsWith('descarga.html#preguntas'), '#preguntas lleva a las preguntas de descarga.html');
  await p.goto(B + '#nombre', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
  ok(p.url().endsWith('/#nombre'), '#nombre se queda en la portada');

  // 6. Tema: se recuerda entre páginas, y la ventana lo sigue
  await p.goto(B, { waitUntil: 'networkidle' });
  await p.locator('.tema--cabecera [data-tema-valor="oscuro"]').click(); await p.waitForTimeout(400);
  await p.goto(B + 'descarga.html', { waitUntil: 'networkidle' });
  ok(await p.evaluate(() => document.documentElement.dataset.tema) === 'oscuro', 'El tema oscuro se recuerda en otra página');
  ok(await p.locator('.tema--cabecera [aria-checked="true"]').getAttribute('data-tema-valor') === 'oscuro', 'La cabecera marca Oscuro');
  await p.locator('.tema--cabecera [data-tema-valor="auto"]').click(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => localStorage.getItem('argilum-tema')) === null, 'Automático borra el tema guardado');

  // 7. Menú: cada página marcada, Descarga en todas, anterior y siguiente
  for (const [pag, texto] of [['que-hace.html', 'Qué hace'], ['privacidad.html', 'Privacidad'], ['juegos.html', 'Juegos'], ['guia.html', 'Guía']]) {
    await p.goto(B + pag, { waitUntil: 'domcontentloaded' });
    ok(await p.locator('.menu-principal a[aria-current="page"]').innerText() === texto, pag + ': marcada en el menú');
  }
  await p.goto(B + 'que-hace.html', { waitUntil: 'domcontentloaded' });
  ok(await p.locator('.secuencia-anterior strong').innerText() === 'Inicio' && await p.locator('.secuencia-siguiente strong').innerText() === 'Arreglos con tu permiso', 'Qué hace: anterior Inicio, siguiente Arreglos');
  await p.locator('.menu-descarga a').click(); await p.waitForLoadState('domcontentloaded');
  ok(p.url().endsWith('descarga.html'), 'El botón Descarga del menú lleva a descarga.html');
  ok(await p.locator('.menu-descarga a').getAttribute('aria-current') === 'page', 'Descarga marcada en su página');
  ok(await p.locator('.secuencia-siguiente').count() === 0, 'Descarga es la última: sin «Siguiente»');

  // 8. Móvil: Descarga a la vista, menú con todas las páginas
  await p.setViewportSize({ width: 360, height: 760 });
  await p.goto(B + 'juegos.html', { waitUntil: 'networkidle' });
  const caja = await p.locator('.menu-descarga a').boundingBox();
  ok(caja && caja.width > 60 && caja.x + caja.width <= 360, 'Móvil 360: Descarga a la vista en la cabecera');
  const boton = await p.locator('.menu-boton').boundingBox();
  ok(boton && boton.x + boton.width <= 360 && boton.x >= caja.x + caja.width, 'Móvil 360: el botón de menú cabe a la derecha');
  await p.click('.menu-boton'); await p.waitForTimeout(250);
  const enlaces = await p.locator('#menu-movil a').allInnerTexts();
  ok(enlaces.join('|') === 'Inicio|Qué hace|Arreglos con tu permiso|Privacidad|Para quien juega|Guía de uso|Ayuda con tu PC|Novedades', 'Menú del móvil: ' + enlaces.join(', '));
  ok(await p.locator('#menu-movil a[aria-current="page"]').innerText() === 'Para quien juega', 'Menú del móvil marca la página actual');
  await p.keyboard.press('Escape'); await p.waitForTimeout(250);
  ok(!(await p.locator('#menu-movil').evaluate(e => e.classList.contains('abierto'))), 'Esc cierra el menú');
  await p.click('.menu-boton'); await p.waitForTimeout(250);
  await p.locator('#menu-movil a', { hasText: 'Inicio' }).click(); await p.waitForLoadState('domcontentloaded');
  ok(/\/(index\.html)?$/.test(p.url()), 'El menú del móvil lleva a Inicio');

  console.log(fallos ? `${fallos} FALLOS` : 'todo bien');
  console.log(errores.length ? 'ERRORES:\n' + errores.join('\n') : 'sin errores de consola');
  await b.close();
})();
