// En reposo, la web nueva con «reducir movimiento» (8123) tiene que verse igual que la nueva sin él (8123)
// y que la publicada sin él (8124): misma imagen, píxel a píxel, en las 9 páginas, ordenador y móvil, claro y oscuro.
const { chromium } = require('playwright');
const fs = require('fs');
const PAGINAS = ['index.html', 'que-hace.html', 'arreglos.html', 'privacidad.html', 'juegos.html', 'guia.html', 'descarga.html', 'novedades.html', 'ayuda.html', 'pc-lento.html', 'disco-lleno.html', 'programas-inicio.html', '404.html'];
const reposo = async (p) => {
  await p.evaluate(() => document.querySelectorAll('.aparece').forEach((e) => e.classList.add('visible')));
  await p.waitForTimeout(1600);
  await p.evaluate(() => document.getAnimations().forEach((a) => { try { a.finish(); } catch (e) {} }));
  await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
};
(async () => {
  const b = await chromium.launch();
  let iguales = 0, distintas = [];
  fs.mkdirSync('/tmp/sr/cmp', { recursive: true });
  for (const [ancho, alto] of [[1440, 900], [390, 844]]) {
    for (const tema of ['light', 'dark']) {
      const casos = [['nueva-reduce', 8123, 'reduce'], ['nueva', 8123, 'no-preference'], ['publicada', 8124, 'no-preference']];
      const ctxs = {};
      for (const [n, , mov] of casos) ctxs[n] = await b.newContext({ viewport: { width: ancho, height: alto }, colorScheme: tema, reducedMotion: mov, deviceScaleFactor: 1 });
      for (const pag of PAGINAS) {
        const img = {};
        for (const [n, puerto] of casos) {
          const p = await ctxs[n].newPage();
          await p.goto(`http://127.0.0.1:${puerto}/${pag}`, { waitUntil: 'networkidle' });
          await reposo(p);
          img[n] = await p.screenshot({ fullPage: true });
          await p.close();
        }
        const clave = `${pag}-${ancho}-${tema}`;
        const a = img['nueva-reduce'].equals(img['nueva']), c = img['nueva'].equals(img['publicada']);
        if (a && c) iguales++;
        else { distintas.push(`${clave} (reduce=nueva:${a}, nueva=publicada:${c})`); for (const n in img) fs.writeFileSync(`/tmp/sr/cmp/${clave}-${n}.png`, img[n]); }
      }
      for (const n in ctxs) await ctxs[n].close();
    }
  }
  await b.close();
  console.log(`${iguales}/36 iguales`);
  if (distintas.length) { console.log('DISTINTAS:\n' + distintas.join('\n')); process.exit(1); }
})();
