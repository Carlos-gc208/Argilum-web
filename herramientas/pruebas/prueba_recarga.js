const { chromium } = require('playwright');
const PUERTO = process.env.PUERTO || '8123';
const JS = process.env.JS !== '0';
const VECES = +(process.env.VECES || 4);
(async () => {
  const b = await chromium.launch();
  const res = {};
  for (const [vp, nom] of [[{ width: 1280, height: 800 }, 'escritorio'], [{ width: 390, height: 844 }, 'movil']]) {
    for (const pg of ['index.html', 'guia.html', 'que-hace.html']) {
      for (const frac of [0.25, 0.45, 0.7]) {
        for (let n = 0; n < VECES; n++) {
          const ctx = await b.newContext({ viewport: vp, javaScriptEnabled: JS });
          const p = await ctx.newPage();
          await p.goto(`http://127.0.0.1:${PUERTO}/${pg}`, { waitUntil: 'load' });
          await p.waitForTimeout(400);
          const cdp = await ctx.newCDPSession(p);
          const alto = (await cdp.send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true })).result.value;
          const meta = Math.round(alto * frac);
          await cdp.send('Runtime.evaluate', { expression: `window.scrollTo({top:${meta},behavior:'instant'})` });
          await p.waitForTimeout(900);
          const guardado = (await cdp.send('Runtime.evaluate', { expression: 'scrollY', returnByValue: true })).result.value;
          await p.reload({ waitUntil: 'load' });
          // sample scrollY via CDP for ~900ms
          const ys = [];
          const t0 = Date.now();
          while (Date.now() - t0 < 900) {
            const v = (await cdp.send('Runtime.evaluate', { expression: 'scrollY', returnByValue: true }).catch(() => ({ result: { value: null } }))).result.value;
            if (v !== null) ys.push(Math.round(v));
            await p.waitForTimeout(16);
          }
          const desv = Math.max(...ys.map((y) => Math.abs(y - guardado)));
          const k = `${nom} ${pg} ${frac}`;
          (res[k] = res[k] || []).push(desv);
          await ctx.close();
        }
      }
    }
  }
  for (const [k, v] of Object.entries(res)) console.log(k, 'peor desvío por intento:', v.join(' '));
  await b.close();
})();
