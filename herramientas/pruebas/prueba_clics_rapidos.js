const { chromium } = require('playwright');
const PUERTO = process.env.PUERTO || 8123;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errores = []; let crash = false;
  p.on('crash', () => crash = true);
  p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  p.on('pageerror', e => errores.push(String(e)));
  await p.goto(`http://127.0.0.1:${PUERTO}/index.html`); await p.waitForTimeout(1500);
  const pos = async sel => { const r = await p.locator(sel).first().boundingBox(); return [r.x + r.width/2, r.y + r.height/2]; };
  try {
    // teclado rápido
    await p.focus('.tema--cabecera [aria-checked="true"]');
    for (let i = 0; i < 6; i++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(90); }
    await p.waitForTimeout(800);
    console.log('teclado ok, tema', await p.evaluate(() => document.documentElement.dataset.tema || 'auto'));
    // ratón rápido, 10 clics alternos
    const vals = ['claro','oscuro','auto'];
    let ultimo;
    for (let i = 0; i < 10; i++) { ultimo = vals[i%3]; await p.mouse.click(...await pos(`.tema--cabecera [data-tema-valor="${ultimo}"]`)); await p.waitForTimeout(60 + (i%3)*40); }
    await p.waitForTimeout(900);
    console.log('ratón: esperado', ultimo, 'tiene', await p.evaluate(() => document.documentElement.dataset.tema || 'auto'), 'clase', await p.evaluate(()=>document.documentElement.className));
    // tema y enseguida un apartado
    await p.mouse.click(...await pos('.tema--cabecera [data-tema-valor="claro"]')); await p.waitForTimeout(80);
    await p.mouse.click(...await pos('.menu-principal a[href="guia.html"]'));
    await p.waitForURL(/guia/, { timeout: 3000 }); console.log('tema→apartado ok');
    // cadena de apartados rápidos
    for (const h of ['arreglos.html','juegos.html','privacidad.html']) {
      await p.waitForTimeout(120);
      await p.mouse.click(...await pos(`.menu-principal a[href="${h}"]`));
      await p.waitForURL(new RegExp(h), { timeout: 3000 });
    }
    console.log('cadena ok', p.url());
    // apartado y enseguida tema
    await p.waitForTimeout(100);
    await p.mouse.click(...await pos('.tema--cabecera [data-tema-valor="oscuro"]'));
    await p.waitForTimeout(700);
    console.log('apartado→tema:', await p.evaluate(() => document.documentElement.dataset.tema));
  } catch (e) { console.log('FALLO', e.message.split('\n')[0]); }
  console.log('crash:', crash, 'errores:', errores);
  await b.close();
})();
