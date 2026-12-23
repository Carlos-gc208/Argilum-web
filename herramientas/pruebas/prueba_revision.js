// Los fallos encontrados en la revisión del 22/12/2026, para que no vuelvan.
// Uso: web servida en 8123 (o PUERTO=…) y  node herramientas/pruebas/prueba_revision.js
const { chromium } = require('playwright');
const B = `http://127.0.0.1:${process.env.PUERTO || 8123}/`;
let fallos = 0;
const ok = (bien, que, dato) => { if (!bien) fallos++; console.log(`${bien ? 'OK   ' : 'MAL  '} ${que}${bien || dato === undefined ? '' : ': ' + JSON.stringify(dato)}`); };
(async () => {
  const b = await chromium.launch();
  const caso = async (nombre, opciones, f) => {
    const c = await b.newContext(opciones);
    const p = await c.newPage();
    p.setDefaultTimeout(10000);
    const errores = [];
    p.on('pageerror', (e) => errores.push(e.message));
    try { await f(p, c); } catch (e) { ok(false, nombre, e.message.slice(0, 200)); }
    ok(!errores.length, `${nombre}: sin errores en la consola`, errores);
    await c.close();
  };
  const movil = { viewport: { width: 390, height: 844 } };
  const grande = { viewport: { width: 1280, height: 900 } };
  const pulsar = (p, sel, i = 0) => p.evaluate(([s, n]) => document.querySelectorAll(s)[n].click(), [sel, i]);

  await Promise.all([
    caso('dirección mal escrita (#%)', grande, async (p) => {
      await p.goto(B + '#%');
      ok(await p.evaluate(() => document.documentElement.classList.contains('js-listo')), 'con «#%» la página funciona');
    }),
    caso('tema en otra pestaña', grande, async (p, c) => {
      await p.goto(B);
      const q = await c.newPage();
      await q.goto(B + 'guia.html');
      await q.evaluate(() => window.ArgilumWeb.ponerTema('oscuro'));
      await p.waitForTimeout(900);
      ok(await p.evaluate(() => document.documentElement.dataset.tema === 'oscuro'), 'el tema elegido en una pestaña pasa a las demás');
    }),
    caso('menú en un móvil apaisado', { viewport: { width: 740, height: 360 } }, async (p) => {
      await p.goto(B);
      await p.click('.menu-boton');
      await p.waitForTimeout(500);
      await p.mouse.move(300, 200);
      await p.mouse.wheel(0, 600);
      await p.waitForTimeout(500);
      const y = await p.evaluate(() => document.querySelector('.menu-movil-tema').getBoundingClientRect().bottom);
      ok(y <= 360, 'se llega al final del menú', y);
    }),
    caso('pie en pantallas altas', { viewport: { width: 1920, height: 1400 } }, async (p) => {
      for (const n of ['novedades.html', '404.html']) {
        await p.goto(B + n);
        const y = await p.evaluate(() => document.querySelector('.pie').getBoundingClientRect().bottom);
        ok(Math.abs(y - 1400) < 1, `${n}: el pie llega abajo`, y);
      }
    }),
    caso('piezas sueltas en el móvil', movil, async (p) => {
      const columnas = (s) => p.evaluate((x) => getComputedStyle(document.querySelector(x)).gridTemplateColumns.split(' ').length, s);
      await p.goto(B + 'que-hace.html');
      ok(await columnas('.ap-detalle-columnas') === 1, 'Qué hace: el hallazgo, en una columna');
      await p.goto(B + 'juegos.html');
      ok(await columnas('.ap-campos') === 1, 'Juegos: las casillas, una debajo de otra');
      await p.fill('[data-campo="antes"]', '1234567 1234568 1234570 1234571');
      await p.fill('[data-campo="despues"]', '2234567 2234568 2234570 2234571');
      await p.press('[data-campo="despues"]', 'Enter');
      const pisan = await p.evaluate(() => {
        const r = [...document.querySelectorAll('.ap-grafico svg text')].map((t) => t.getBoundingClientRect());
        return r.filter((x, i) => i && x.left < r[i - 1].right).length;
      });
      ok(pisan === 0, 'Juegos: los números del gráfico no se pisan', pisan);
    }),
    caso('abrir otro hallazgo en el móvil', movil, async (p) => {
      await p.goto(B);
      await pulsar(p, '[data-que="diagnostico"]');
      await p.waitForSelector('[data-nota]');
      ok(await p.locator('.ap-capa').count() === 0, 'el permiso no tapa el resultado');
      await pulsar(p, '[data-accion="ver-permiso"]');
      await p.waitForTimeout(500);
      const botones = await p.evaluate(() => {
        const v = document.querySelector('.ventana').getBoundingClientRect();
        return [...document.querySelectorAll('.ap-capa .ap-dialogo-botones button')].every((x) => x.getBoundingClientRect().bottom <= v.bottom);
      });
      ok(botones, 'las tres respuestas se ven sin deslizar');
      await pulsar(p, '[data-accion="p-ahora-no"]');
      const y = (i) => p.evaluate((n) => document.querySelectorAll('[data-accion="hallazgo"]')[n].getBoundingClientRect().top, i);
      await p.evaluate(() => {
        const s = document.querySelector('.ap-scroll');
        s.scrollTop += document.querySelectorAll('[data-accion="hallazgo"]')[1].getBoundingClientRect().top - s.getBoundingClientRect().top - 300;
      });
      const antes = await y(1);
      await pulsar(p, '[data-accion="hallazgo"]', 1);
      await p.waitForTimeout(700);
      const despues = await y(1);
      ok(Math.abs(antes - despues) < 3, 'el hallazgo pulsado no se escapa de la vista', [antes, despues]);
    }),
    caso('análisis cancelado', grande, async (p) => {
      await p.goto(B + '#ventana-espacio');
      await p.click('[data-accion="cancelar"]');
      await p.waitForSelector('[data-accion="empezar"]');
      const t = await p.textContent('[data-estado]');
      ok(t === 'Análisis cancelado.', 'sin un resultado anterior, no dice que siga a la vista', t);
    }),
    caso('ventana de permiso', grande, async (p) => {
      await p.goto(B);
      await pulsar(p, '[data-que="diagnostico"]');
      await p.focus('.pie nav a');
      await p.waitForSelector('[data-nota]');
      ok(await p.evaluate(() => !!document.activeElement.closest('.pie')), 'no quita el foco a otra parte de la página');
      await pulsar(p, '[data-accion="ver-permiso"]');
      ok(await p.evaluate(() => !!document.activeElement.closest('.ap-capa')), 'al abrirla, el foco entra en ella');
      await p.keyboard.press('Escape');
      ok(await p.locator('.ap-capa').count() === 0, 'Escape la cierra');
    }),
    caso('apartados plegados en el móvil', movil, async (p) => {
      await p.goto(B + 'guia.html');
      ok(await p.locator('.plegado:not([hidden])').count() === 1, 'Guía: solo el primero, abierto');
      await pulsar(p, '#comandos .plegar');
      ok(await p.locator('#comandos pre, #comandos table').first().isVisible(), 'Guía: se abre al pulsar su título');
      await p.goto(B + 'novedades.html');
      await p.goto(B + 'guia.html#guarda-algo');
      await p.waitForTimeout(400);
      ok(await p.locator('#guarda-algo').isVisible(), 'Guía: un enlace abre el apartado al que lleva');
      await p.goto(B + 'privacidad.html');
      ok(await p.locator('.plegado:not([hidden])').count() === 1, 'Privacidad: solo el primero, abierto');
    }),
    caso('imprimir en oscuro', { ...grande, colorScheme: 'dark' }, async (p) => {
      await p.goto(B + 'descarga.html');
      await p.emulateMedia({ media: 'print', colorScheme: 'dark' });
      await p.waitForTimeout(300);
      const color = await p.evaluate(() => getComputedStyle(document.querySelector('.descarga-nombre')).color);
      ok(color === 'rgb(19, 26, 38)', 'el texto sale oscuro sobre blanco', color);
      await p.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
      ok(await p.evaluate(() => [...document.querySelectorAll('.pregunta')].every((d) => d.open)), 'las respuestas salen');
      await p.evaluate(() => window.dispatchEvent(new Event('afterprint')));
      ok(await p.locator('.pregunta[open]').count() === 0, 'y después se vuelven a cerrar');
    }),
    caso('datos de ejemplo', grande, async (p) => {
      await p.goto(B);
      const r = await p.evaluate(() => { const s = window.ARGILUM_EJEMPLO.space; return [s.parts.reduce((t, x) => t + x.gib, 0), s.usedGib]; });
      ok(Math.abs(r[0] - r[1]) < 0.1, 'las partes del disco suman lo usado', r);
    }),
    caso('nada cortado en el móvil', movil, async (p) => {
      for (const pag of ['guia.html', 'privacidad.html']) {
        await p.goto(B + pag);
        const m = await p.evaluate(() => [...document.querySelectorAll('pre, .tabla-desplazable')].map((x) => x.scrollWidth - x.clientWidth));
        ok(m.length && m.every((x) => x <= 1), `${pag}: las órdenes y los informes caben sin deslizar`, m);
      }
    }),
    caso('nombre de la sección', { viewport: { width: 700, height: 900 } }, async (p) => {
      await p.goto(B);
      await p.locator('#ventana').scrollIntoViewIfNeeded();
      await p.hover('[data-pagina="juegos"]');
      ok(await p.locator('.ap-aviso-nombre').isVisible(), 'con la barra plegada, sale al pasar el ratón');
      await p.click('[data-pagina="juegos"]');
      ok(!await p.locator('.ap-aviso-nombre').isVisible(), 'y se quita al pulsar, para no tapar la sección');
    }),
    caso('contraste alto', { ...grande, forcedColors: 'active' }, async (p) => {
      await p.goto(B);
      const r = await p.evaluate(() => {
        const s = document.querySelector('.ap-interruptor');
        return [getComputedStyle(s, '::after').backgroundColor, getComputedStyle(s).backgroundColor];
      });
      ok(r[0] !== r[1], 'el interruptor se distingue de su fondo', r);
    }),
    caso('aviso de otro análisis', grande, async (p) => {
      await p.goto(B);
      await pulsar(p, '[data-que="diagnostico"]');
      await p.click('[data-pagina="espacio"]');
      await p.click('[data-accion="empezar"]');
      ok((await p.textContent('[data-estado]')).startsWith('Hay otro análisis'), 'sale mientras hay otro en marcha');
      await p.waitForSelector('[data-nota]', { state: 'attached' });
      ok(await p.textContent('[data-estado]') === '', 'y se quita cuando ese acaba');
    }),
    caso('fechas del informe', grande, async (p) => {
      await p.goto(B);
      await pulsar(p, '[data-que="diagnostico"]');
      await p.waitForSelector('[data-nota]');
      const t = await p.locator('.ap-informe pre').textContent();
      const [, g] = t.match(/Generado: (\S+ \S+) UTC/);
      const [, a] = t.match(/arranque completo: (\S+ \S+) UTC/);
      const horas = (Date.parse(g.replace(' ', 'T') + 'Z') - Date.parse(a.replace(' ', 'T') + 'Z')) / 3600e3;
      ok(horas > 0 && horas < 24, 'el último arranque es de hace menos de 1 día, como dice', [g, a]);
    }),
    caso('cuentas del espacio', grande, async (p) => {
      await p.goto(B);
      const mal = await p.evaluate(() => {
        const S = window.ARGILUM_EJEMPLO.space;
        const suma = (l) => l.reduce((a, x) => a + x.gib, 0);
        const r = S.parts.filter((x) => x.folders.length).flatMap((x) => [[x.label, x.gib, suma(x.folders)], [x.label, x.gib, suma(x.foldersHidden)]]);
        r.push(['las partes', S.usedGib, suma(S.parts)]);
        return r.filter(([, a, z]) => Math.abs(a - z) > 0.2);
      });
      ok(!mal.length, 'el detalle suma lo que dice cada parte', mal);
    }),
    caso('móvil pequeño', { ...movil, viewport: { width: 320, height: 568 } }, async (p) => {
      await p.goto(B);
      const a = await p.evaluate(() => document.querySelector('.menu-boton').getBoundingClientRect().width);
      ok(a >= 36, 'el botón del menú no se encoge', a);
    }),
    caso('casillas en el ordenador', { viewport: { width: 1440, height: 900 } }, async (p) => {
      await p.goto(B + 'juegos.html');
      const n = await p.evaluate(() => getComputedStyle(document.querySelector('.ap-campos')).gridTemplateColumns.split(' ').length);
      ok(n === 2, 'Juegos: una al lado de la otra', n);
    }),
    caso('teclado en la ventana', grande, async (p) => {
      await p.goto(B);
      const dentro = (q) => p.evaluate((s) => !!document.activeElement.closest(s), q);
      await p.locator('[data-que="diagnostico"]').first().focus();
      await p.keyboard.press('Enter');
      await p.waitForSelector('.ap-analizando');
      ok(await dentro('[data-ventana]'), 'al empezar con Intro, el foco sigue en la ventana');
      await p.waitForSelector('[data-nota]');
      await pulsar(p, '[data-accion="ver-permiso"]');
      await p.waitForSelector('[data-capa]');
      let fuera = 0;
      for (const t of ['Tab', 'Shift+Tab']) for (let i = 0; i < 6; i++) { await p.keyboard.press(t); if (!await dentro('[data-capa]')) fuera++; }
      ok(fuera === 0, 'el tabulador no sale del permiso', fuera);
      await p.evaluate(() => document.activeElement.blur());
      await p.keyboard.press('Escape');
      ok(await p.locator('[data-capa]').count() === 0, 'Escape lo cierra aunque el foco no esté en él');
    }),
    caso('menú en 961 px', { viewport: { width: 961, height: 700 } }, async (p) => {
      await p.goto(B + 'ayuda.html');
      const r = await p.evaluate(() => {
        const x = [...document.querySelectorAll('.cabecera-fila > *')].map((e) => e.getBoundingClientRect()).filter((q) => q.width);
        return { ancho: document.documentElement.scrollWidth, pisan: x.some((q, i) => i && q.left < x[i - 1].right), fin: x[x.length - 1].right };
      });
      ok(r.ancho === 961 && !r.pisan && r.fin <= 961, 'los ocho apartados caben', r);
    }),
    caso('selector de tema con el dedo', { viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true }, async (p) => {
      await p.goto(B);
      await p.click('.tema--cabecera [data-tema-valor="oscuro"]');
      await p.waitForTimeout(900);
      const r = await p.evaluate(() => {
        const g = document.querySelector('.tema--cabecera');
        const s = getComputedStyle(g, '::before');
        const x = g.getBoundingClientRect().left + g.clientLeft + parseFloat(s.left) + new DOMMatrix(s.transform).e;
        const q = g.querySelector('[data-tema-valor="oscuro"]').getBoundingClientRect();
        return [x - q.left, parseFloat(s.width) - q.width];
      });
      ok(r.every((d) => Math.abs(d) < 1.5), 'la marca cae sobre el botón elegido', r);
    }),
  ]);
  // Sin JavaScript, el menú del móvil está a la vista.
  const c = await b.newContext({ ...movil, javaScriptEnabled: false });
  const p = await c.newPage();
  await p.goto(B);
  ok(await p.locator('.menu-movil a').first().isVisible(), 'sin JavaScript, el menú del móvil se ve');
  await p.goto(B + 'que-hace.html');
  ok((await p.locator('[data-muestra-hallazgo]').innerText()).length > 100, 'sin JavaScript, se lee el hallazgo de muestra');
  await b.close();
  console.log(fallos ? `${fallos} fallos` : 'todo bien');
  process.exit(fallos ? 1 : 0);
})();
