// Interacciones nuevas: ratón, pulsar, menú del móvil, foco, paso entre páginas, aro de la ventana,
// enlace directo a la ventana, preguntas e impresión. Todo con la consola limpia.
const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:8123/';
(async () => {
  const b = await chromium.launch();
  let fallos = 0;
  const ok = (c, m) => { console.log((c ? 'OK   ' : 'FALLO') + ' ' + m); if (!c) fallos++; };
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', reducedMotion: process.env.MOV || 'no-preference' });
  const p = await ctx.newPage();
  const avisos = [];
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') avisos.push(p.url().split('/').pop() + ' ' + m.type() + ': ' + m.text()); });
  p.on('pageerror', (e) => avisos.push('uncaught: ' + e.message));
  const tr = (sel, pseudo) => p.evaluate(([s, ps]) => { const e = document.querySelector(s); return e ? getComputedStyle(e, ps || null).transform : 'falta'; }, [sel, pseudo]);

  // 1. Ratón sobre un cuadro de «Sigue por aquí»: sube, la flecha apunta; al salir, vuelve.
  await p.goto(BASE + 'index.html', { waitUntil: 'load' });
  await p.waitForTimeout(1300);
  const tarjeta = p.locator('.paginas a').first();
  await tarjeta.scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
  await tarjeta.hover(); await p.waitForTimeout(400);
  const alzada = await tr('.paginas a');
  const flecha = await tr('.paginas a .paginas-flecha');
  ok(/matrix\(1, 0, 0, 1, 0, -2\)/.test(alzada) && /matrix\(1, 0, 0, 1, 3, 0\)/.test(flecha), `cuadro con ratón: sube (${alzada}) y la flecha apunta (${flecha})`);
  await p.mouse.move(5, 450); await p.waitForTimeout(400);
  ok(await tr('.paginas a') === 'none', 'al quitar el ratón, el cuadro vuelve a su sitio');
  // Pulsar: se hunde un poco mientras se mantiene pulsado.
  const caja = await tarjeta.boundingBox();
  await p.mouse.move(caja.x + 30, caja.y + 30); await p.mouse.down(); await p.waitForTimeout(150);
  const pulsada = await tr('.paginas a');
  await p.mouse.up();
  await p.waitForLoadState('load'); await p.waitForTimeout(800);
  ok(/matrix\(0\.985/.test(pulsada), `al pulsar se hunde (${pulsada}) y lleva a ${p.url().split('/').pop()}`);

  // 2. Logo: al pasar el ratón la A se dibuja.
  await p.locator('.cabecera .marca').hover(); await p.waitForTimeout(120);
  const trazo = await p.evaluate(() => document.getAnimations().filter((a) => a.animationName === 'argilum-trazar' || a.animationName === 'argilum-punto').length);
  ok(trazo === 2, `logo: se dibuja la A y aparece el punto (${trazo} animaciones)`);
  await p.mouse.move(700, 600); await p.waitForTimeout(900);

  // 3. Descarga del menú: la flecha baja y sube.
  await p.locator('.menu-principal .menu-descarga a').hover(); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.getAnimations().some((a) => a.animationName === 'argilum-descargar')), 'Descarga: la flecha hace el gesto de bajar');
  await p.mouse.move(700, 600); await p.waitForTimeout(700);

  // 4. Sombra de la cabecera al bajar.
  ok(!(await p.evaluate(() => document.querySelector('.cabecera').classList.contains('con-sombra'))), 'arriba del todo la cabecera no tiene sombra');
  await p.mouse.wheel(0, 600); await p.waitForTimeout(500);
  ok(await p.evaluate(() => document.querySelector('.cabecera').classList.contains('con-sombra')), 'al bajar, la cabecera gana sombra');
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
  ok(!(await p.evaluate(() => document.querySelector('.cabecera').classList.contains('con-sombra'))), 'al volver arriba, la pierde');

  // 5. Foco con el teclado: el anillo se ve al terminar su pequeño movimiento.
  await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.waitForTimeout(400);
  const foco = await p.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { el: e.className || e.tagName, estilo: cs.outlineStyle, ancho: cs.outlineWidth, desplaz: cs.outlineOffset }; });
  ok(foco.estilo === 'solid' && foco.ancho === '2px' && foco.desplaz === '2px', `foco visible y en su sitio: ${JSON.stringify(foco)}`);

  // 6. Paso entre páginas: recorrer la web con «Siguiente» y volver atrás; consola limpia.
  await p.goto(BASE + 'que-hace.html', { waitUntil: 'load' });
  const recorrido = [];
  for (let i = 0; i < 7; i++) {
    const sig = p.locator('.secuencia-siguiente');
    if (!(await sig.count())) break;
    await sig.click(); await p.waitForLoadState('load'); await p.waitForTimeout(700);
    recorrido.push(p.url().split('/').pop());
  }
  ok(recorrido.join(',') === 'arreglos.html,privacidad.html,juegos.html,guia.html,descarga.html', `recorrido con «Siguiente»: ${recorrido.join(' → ')}`);
  await p.goBack(); await p.waitForTimeout(800);
  // La entrada escalonada de la cabecera puede seguir en marcha (sin caché de atrás,
  // la página se carga de nuevo): se espera a que acabe, hasta 2 s.
  await p.waitForFunction(() => !document.getAnimations().some((a) => a.playState === 'running'), null, { timeout: 2000 }).catch(() => {});
  ok(p.url().endsWith('guia.html'), `atrás vuelve a ${p.url().split('/').pop()}`);
  const visibles = await p.evaluate(() => Array.from(document.querySelectorAll('.pagina-cabeza > *')).every((e) => +getComputedStyle(e).opacity === 1));
  ok(visibles, 'al volver atrás la cabecera de la página se ve entera');

  // 7. «Probar la ventana de ejemplo»: baja hasta ella y un aro dorado la señala, luego se va.
  await p.goto(BASE + 'index.html', { waitUntil: 'load' }); await p.waitForTimeout(1300);
  await p.locator('.portada-botones a[href="#ventana"]').click();
  let aro = false;
  for (let i = 0; i < 20 && !aro; i++) { await p.waitForTimeout(100); aro = await p.evaluate(() => document.querySelector('.ventana').classList.contains('llamada')); }
  ok(aro, 'la ventana recibe el aro dorado al llegar');
  await p.waitForTimeout(1700);
  ok(!(await p.evaluate(() => document.querySelector('.ventana').classList.contains('llamada'))), 'y el aro se quita solo');
  const arriba = await p.evaluate(() => Math.round(document.getElementById('ventana').getBoundingClientRect().top));
  ok(arriba > 40 && arriba < 120, `la ventana queda justo bajo la cabecera (a ${arriba}px)`);

  // 8. Enlace directo a una sección de la ventana desde otra página.
  await p.goto(BASE + 'que-hace.html', { waitUntil: 'load' }); await p.waitForTimeout(900);
  await p.locator('a[href="./#ventana-juegos"]').first().click();
  await p.waitForLoadState('load'); await p.waitForTimeout(1500);
  const enlace = await p.evaluate(() => ({ top: Math.round(document.querySelector('.ventana-figura').getBoundingClientRect().top), op: getComputedStyle(document.querySelector('.ventana-figura')).opacity }));
  ok(enlace.top >= 40 && enlace.top < 140 && enlace.op === '1', `«Probarlo en la ventana»: la ventana queda a la vista (${JSON.stringify(enlace)})`);

  // 9. Preguntas frecuentes: se abren y se cierran; la respuesta se ve entera.
  await p.goto(BASE + 'descarga.html#preguntas', { waitUntil: 'load' }); await p.waitForTimeout(900);
  const preg = p.locator('.pregunta').nth(2);
  await preg.locator('summary').click(); await p.waitForTimeout(700);
  const abierta = await preg.evaluate((d) => ({ open: d.open, op: getComputedStyle(d.querySelector('.pregunta-respuesta')).opacity, alto: Math.round(d.querySelector('.pregunta-respuesta').getBoundingClientRect().height) }));
  ok(abierta.open && abierta.op === '1' && abierta.alto > 20, `pregunta abierta y legible: ${JSON.stringify(abierta)}`);
  await preg.locator('summary').click(); await p.waitForTimeout(500);
  ok(!(await preg.evaluate((d) => d.open)), 'y se vuelve a cerrar');

  // 10. Menú del móvil: se despliega, se cierra con Esc (devuelve el foco) y con un enlace.
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto(BASE + 'juegos.html', { waitUntil: 'load' }); await p.waitForTimeout(900);
  await p.locator('.menu-boton').click(); await p.waitForTimeout(450);
  const menu = await p.evaluate(() => { const m = document.getElementById('menu-movil'); return { abierto: m.classList.contains('abierto'), op: getComputedStyle(m).opacity, alto: Math.round(m.getBoundingClientRect().height), exp: document.querySelector('.menu-boton').getAttribute('aria-expanded') }; });
  ok(menu.abierto && menu.op === '1' && menu.alto > 300 && menu.exp === 'true', `menú abierto y entero: ${JSON.stringify(menu)}`);
  await p.keyboard.press('Escape');
  ok(await p.evaluate(() => document.querySelector('.menu-boton').getAttribute('aria-expanded')) === 'false', 'Esc: aria-expanded pasa a false en el acto');
  await p.waitForTimeout(300);
  const cerrado = await p.evaluate(() => ({ abierto: document.getElementById('menu-movil').classList.contains('abierto'), visible: getComputedStyle(document.getElementById('menu-movil')).display !== 'none', foco: document.activeElement.className }));
  ok(!cerrado.abierto && !cerrado.visible && cerrado.foco === 'menu-boton', `Esc lo pliega y devuelve el foco al botón: ${JSON.stringify(cerrado)}`);
  // Abrir y cerrar muy rápido: no se queda a medias.
  await p.locator('.menu-boton').click(); await p.locator('.menu-boton').click(); await p.locator('.menu-boton').click();
  await p.waitForTimeout(500);
  const rapido = await p.evaluate(() => ({ abierto: document.getElementById('menu-movil').classList.contains('abierto'), cerrando: document.getElementById('menu-movil').classList.contains('cerrando'), exp: document.querySelector('.menu-boton').getAttribute('aria-expanded') }));
  ok(rapido.abierto && !rapido.cerrando && rapido.exp === 'true', `tres pulsaciones seguidas lo dejan abierto: ${JSON.stringify(rapido)}`);
  await p.locator('#menu-movil a', { hasText: 'Privacidad' }).click();
  await p.waitForLoadState('load'); await p.waitForTimeout(800);
  ok(p.url().endsWith('privacidad.html'), 'un enlace del menú lleva a su página');

  // 11. Al imprimir, todo a la vista.
  await p.setViewportSize({ width: 1280, height: 900 });
  await p.goto(BASE + 'que-hace.html', { waitUntil: 'load' }); await p.waitForTimeout(500);
  await p.emulateMedia({ media: 'print' }); await p.waitForTimeout(200);
  const ocultosImp = await p.evaluate(() => Array.from(document.querySelectorAll('.aparece')).filter((e) => +getComputedStyle(e).opacity < 1).length);
  ok(ocultosImp === 0, `al imprimir no queda nada oculto (${ocultosImp})`);
  await p.emulateMedia({ media: 'screen' });

  ok(avisos.length === 0, `consola limpia en todo el recorrido${avisos.length ? ': ' + avisos.join(' | ') : ''}`);
  await b.close();
  console.log(fallos ? `${fallos} FALLOS` : 'todo bien');
})();
