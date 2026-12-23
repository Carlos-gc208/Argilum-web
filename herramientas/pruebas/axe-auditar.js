const { chromium } = require('playwright');
const fs = require('fs');
const axe = fs.readFileSync('/tmp/axe/node_modules/axe-core/axe.min.js', 'utf8');
const [,, tema = 'claro'] = process.argv;
(async () => {
  const b = await chromium.launch();
  for (const pagina of ['index.html', 'que-hace.html', 'arreglos.html', 'privacidad.html', 'juegos.html', 'guia.html', 'descarga.html', 'novedades.html', 'ayuda.html', 'pc-lento.html', 'disco-lleno.html', 'programas-inicio.html', '404.html']) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: tema === 'oscuro' ? 'dark' : 'light' });
    const p = await ctx.newPage();
    await p.goto('http://127.0.0.1:8123/' + pagina, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.querySelectorAll('.aparece').forEach(e => e.classList.add('visible')));
    if (pagina === 'index.html') {
      // abrir un resultado para auditar también la ventana con contenido
      await p.click('.ap-nav-boton[data-pagina="diagnostico"]'); await p.waitForTimeout(300);
      await p.click('.ap [data-accion="empezar"]'); await p.waitForTimeout(3300);
    }
    await p.waitForTimeout(400);
    await p.addScriptTag({ content: axe });
    const r = await p.evaluate(async () => await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } }));
    console.log(`== ${pagina} (${r.violations.length} problemas)`);
    for (const v of r.violations) {
      console.log(`- ${v.id} [${v.impact}] ${v.help} (${v.nodes.length})`);
      for (const n of v.nodes.slice(0, 4)) console.log('    ' + n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n').slice(1, 3).join(' | ').slice(0, 260));
    }
    await ctx.close();
  }
  await b.close();
})();
