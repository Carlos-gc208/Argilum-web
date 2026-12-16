/* Argilum · lo común a todas las páginas de la web: el tema (automático, claro u
   oscuro), el menú del móvil, la sección actual en el índice de la guía, los
   enlaces antiguos de la portada y la aparición suave de los bloques al llegar a ellos. El tema elegido se recuerda en este navegador
   (localStorage, clave "argilum-tema"); no se envía a ningún sitio. */
(() => {
  'use strict';

  const raiz = document.documentElement;
  const CLAVE = 'argilum-tema';
  const VALIDOS = ['auto', 'claro', 'oscuro'];
  const reducir = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* Tema ------------------------------------------------------------------- */
  function tema() {
    const t = raiz.dataset.tema;
    return t === 'claro' || t === 'oscuro' ? t : 'auto';
  }

  function actualizarControles() {
    const t = tema();
    document.querySelectorAll('[data-tema-valor]').forEach((b) => {
      const sel = b.dataset.temaValor === t;
      b.setAttribute('aria-checked', String(sel));
      b.tabIndex = sel ? 0 : -1;
    });
  }

  function aplicar(valor) {
    if (valor === 'auto') delete raiz.dataset.tema;
    else raiz.dataset.tema = valor;
    try {
      if (valor === 'auto') localStorage.removeItem(CLAVE);
      else localStorage.setItem(CLAVE, valor);
    } catch (e) {
      /* Sin almacenamiento (modo privado o una vista previa): el tema dura hasta cerrar la página. */
    }
    actualizarControles();
    document.dispatchEvent(new CustomEvent('argilum:tema', { detail: valor }));
  }

  // El tema nuevo aparece fundiéndose sobre una foto del anterior, como en la ventana.
  function ponerTema(valor) {
    if (!VALIDOS.includes(valor) || valor === tema()) {
      actualizarControles();
      return;
    }
    if (document.startViewTransition && !reducir()) document.startViewTransition(() => aplicar(valor));
    else aplicar(valor);
  }

  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-tema-valor]');
    if (b) ponerTema(b.dataset.temaValor);
  });

  document.addEventListener('keydown', (ev) => {
    const b = ev.target.closest && ev.target.closest('[data-tema-valor]');
    if (!b) return;
    const items = Array.from(b.closest('[role="radiogroup"]').querySelectorAll('[data-tema-valor]'));
    let i = items.indexOf(b);
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') i = (i + 1) % items.length;
    else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') i = (i - 1 + items.length) % items.length;
    else if (ev.key === 'Home') i = 0;
    else if (ev.key === 'End') i = items.length - 1;
    else return;
    ev.preventDefault();
    ponerTema(items[i].dataset.temaValor);
    items[i].focus();
  });

  window.ArgilumWeb = { tema, ponerTema };
  actualizarControles();

  /* Menú del móvil ----------------------------------------------------------- */
  const boton = document.querySelector('.menu-boton');
  const menu = document.getElementById('menu-movil');
  if (boton && menu) {
    const cerrar = () => {
      menu.classList.remove('abierto');
      boton.setAttribute('aria-expanded', 'false');
    };
    boton.addEventListener('click', () => {
      const abrir = !menu.classList.contains('abierto');
      menu.classList.toggle('abierto', abrir);
      boton.setAttribute('aria-expanded', String(abrir));
    });
    menu.addEventListener('click', (ev) => {
      if (ev.target.closest('a')) cerrar();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && menu.classList.contains('abierto')) {
        cerrar();
        boton.focus();
      }
    });
    if (window.matchMedia) {
      const ancho = matchMedia('(min-width: 961px)');
      const alCambiar = (e) => { if (e.matches) cerrar(); };
      if (ancho.addEventListener) ancho.addEventListener('change', alCambiar);
    }
  }

  /* La sección que se está leyendo, marcada en el menú y en el índice -------- */
  function vigilar(enlaces) {
    const pares = enlaces
      .map((a) => [a, document.getElementById(decodeURIComponent((a.hash || '').slice(1)))])
      .filter(([, s]) => s);
    if (!pares.length || !('IntersectionObserver' in window)) return;
    const visibles = new Map();
    const marcar = () => {
      let actual = null;
      for (const [a, s] of pares) {
        if (visibles.get(s)) { actual = a; break; }
      }
      pares.forEach(([a, s]) => {
        if (actual && a.hash === actual.hash) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
        void s;
      });
    };
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => visibles.set(e.target, e.isIntersecting));
      marcar();
    }, { rootMargin: '-30% 0px -62% 0px' });
    new Set(pares.map(([, s]) => s)).forEach((s) => io.observe(s));
  }
  vigilar(Array.from(document.querySelectorAll('.indice a[href^="#"]')));

  /* Enlaces antiguos a apartados de la portada (#descarga…): ahora cada uno tiene su página. */
  const MUDADOS = {
    'que-hace': 'que-hace.html',
    hallazgos: 'que-hace.html#hallazgos',
    arreglos: 'arreglos.html',
    nunca: 'arreglos.html#nunca',
    promesas: 'arreglos.html#nunca',
    privacidad: 'privacidad.html',
    juegos: 'juegos.html',
    descarga: 'descarga.html',
    preguntas: 'descarga.html#preguntas',
  };
  if (document.querySelector('[data-portada]')) {
    const ir = () => {
      const destino = MUDADOS[decodeURIComponent(location.hash.slice(1))];
      if (destino) location.replace(destino);
    };
    ir();
    window.addEventListener('hashchange', ir);
  }

  /* Aparición suave: solo lo que aún no se ve, para que nada parpadee -------- */
  const aparecen = Array.from(document.querySelectorAll('.aparece'));
  if (aparecen.length && 'IntersectionObserver' in window && !reducir()) {
    const alto = window.innerHeight || 800;
    aparecen.forEach((el) => {
      if (el.getBoundingClientRect().top < alto) el.classList.add('visible');
    });
    raiz.classList.add('js-listo');
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    aparecen.forEach((el) => { if (!el.classList.contains('visible')) io.observe(el); });
    // Si se salta a un enlace (#descarga), lo que hay encima no debe quedarse oculto.
    window.addEventListener('hashchange', () => {
      aparecen.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible'); });
    });
  }
})();
