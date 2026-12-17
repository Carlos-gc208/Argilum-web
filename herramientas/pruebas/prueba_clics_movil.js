const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ ...devices['iPhone 13'] , isMobile:false, hasTouch:false});
  const errores = []; let crash=false; p.on('crash',()=>crash=true);
  p.on('pageerror', e => errores.push(String(e))); p.on('console', m => { if (m.type()==='error') errores.push(m.text()); });
  await p.goto('http://127.0.0.1:8123/index.html'); await p.waitForTimeout(1500);
  const pos = async sel => { const r = await p.locator(sel).first().boundingBox(); return [r.x + r.width/2, r.y + r.height/2]; };
  try {
    await p.mouse.click(...await pos('.menu-boton')); await p.waitForTimeout(250);
    await p.mouse.click(...await pos('#menu-movil [data-tema-valor="claro"]')); await p.waitForTimeout(90);
    await p.mouse.click(...await pos('#menu-movil [data-tema-valor="oscuro"]')); await p.waitForTimeout(90);
    console.log('tema', await p.evaluate(()=>document.documentElement.dataset.tema));
    await p.mouse.click(...await pos('#menu-movil a[href="juegos.html"]'));
    await p.waitForURL(/juegos/,{timeout:3000}); await p.waitForTimeout(100);
    await p.mouse.click(...await pos('.menu-boton')); await p.waitForTimeout(700);
    console.log('menú abierto tras llegar:', await p.evaluate(()=>document.getElementById('menu-movil').classList.contains('abierto')));
  } catch(e){ console.log('FALLO', e.message.split('\n')[0]); }
  console.log('crash', crash, errores); await b.close();
})();
