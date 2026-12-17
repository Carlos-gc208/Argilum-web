const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const out = [];
  for (const pg of ['descarga.html', 'guia.html', 'privacidad.html']) {
    for (let w = 300; w <= 400; w += 10) {
      const ctx = await b.newContext({ viewport: { width: w, height: 700 } });
      const p = await ctx.newPage();
      await p.goto('http://127.0.0.1:8123/' + pg, { waitUntil: 'load' });
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      if (sw > w) out.push(`${pg} ${w}px -> ancho ${sw}`);
      await ctx.close();
    }
  }
  console.log(out.join('\n') || 'nada');
  await b.close();
})();
