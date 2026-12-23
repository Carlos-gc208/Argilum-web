// Compara, en reposo y con «reducir movimiento», la web nueva (8123) con la publicada (8124):
// deben verse idénticas píxel a píxel (mismos textos, disposición y colores).
const { chromium } = require('playwright');
const fs = require('fs');
const PAGINAS = ['index.html', 'que-hace.html', 'arreglos.html', 'privacidad.html', 'juegos.html', 'guia.html', 'descarga.html', 'novedades.html', 'ayuda.html', 'pc-lento.html', 'disco-lleno.html', 'programas-inicio.html', '404.html'];
(async () => {
  const b = await chromium.launch();
  fs.mkdirSync('/tmp/mov/cmp', { recursive: true });
  const salida = [];
  for (const [ancho, alto] of [[1440, 900], [390, 844]]) {
    for (const tema of ['light', 'dark']) {
      const ctx = await b.newContext({ viewport: { width: ancho, height: alto }, colorScheme: tema, reducedMotion: 'reduce', deviceScaleFactor: 1 });
      for (const pag of PAGINAS) {
        const fotos = [];
        for (const puerto of [8123, 8124]) {
          const p = await ctx.newPage();
          await p.goto(`http://127.0.0.1:${puerto}/${pag}`, { waitUntil: 'networkidle' });
          await p.waitForTimeout(250);
          const f = `/tmp/mov/cmp/${puerto}-${ancho}-${tema}-${pag}.png`;
          await p.screenshot({ path: f, fullPage: true });
          fotos.push(f);
          await p.close();
        }
        salida.push(fotos.join(' '));
      }
      await ctx.close();
    }
  }
  fs.writeFileSync('/tmp/mov/cmp/pares.txt', salida.join('\n'));
  await b.close();
})();
