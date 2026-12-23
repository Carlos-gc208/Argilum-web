/* Argilum · lo común a todas las páginas de la web: el tema (automático, claro u
   oscuro), el menú del móvil, la sección actual en el índice de la guía, los
   enlaces antiguos de la portada, la sombra de la cabecera al bajar y la
   aparición suave de los bloques al llegar a ellos. El tema elegido se recuerda
   en este navegador (localStorage, clave "argilum-tema"); no se envía a ningún
   sitio. El movimiento se ve siempre, también si el sistema pide menos
   (así lo decidió el propietario, 16/12/2026). */
(() => {
  'use strict';

  const raiz = document.documentElement;
  const CLAVE = 'argilum-tema';
  const VALIDOS = ['auto', 'claro', 'oscuro'];
  const CURVA = 'cubic-bezier(0.25, 1, 0.5, 1)';

  // Lo que va detrás de # en la dirección. Si está mal escrito (por ejemplo, «#%»), como si no hubiera nada.
  const ancla = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ''; } };

  /* Dónde se tocó o se pulsó por última vez: de ahí sale el círculo del cambio de tema. */
  let toque = null;
  document.addEventListener('pointerdown', (ev) => {
    toque = { x: ev.clientX, y: ev.clientY, t: Date.now() };
  }, { capture: true, passive: true });

  /* Tema ------------------------------------------------------------------- */
  function tema() {
    const t = raiz.dataset.tema;
    return t === 'claro' || t === 'oscuro' ? t : 'auto';
  }

  function actualizarControles(animar) {
    const t = tema();
    document.querySelectorAll('[data-tema-valor]').forEach((b) => {
      const sel = b.dataset.temaValor === t;
      const antes = b.getAttribute('aria-checked') === 'true';
      b.setAttribute('aria-checked', String(sel));
      b.tabIndex = sel ? 0 : -1;
      if (animar && sel && !antes) {
        // El icono del elegido gira un poco al marcarse.
        b.classList.remove('gira');
        void b.offsetWidth;
        b.classList.add('gira');
      }
    });
    // La marca del elegido se coloca (y se desliza) bajo su botón.
    document.querySelectorAll('.tema').forEach((grupo) => {
      const botones = Array.from(grupo.querySelectorAll('[data-tema-valor]'));
      const i = botones.findIndex((b) => b.dataset.temaValor === t);
      grupo.style.setProperty('--tema-pos', String(Math.max(0, i)));
    });
  }

  /* La barra del navegador del móvil va del color de la cabecera: con un tema
     elegido en la web, el de ese tema; en Automático, el del sistema. */
  const metasBarra = Array.from(document.querySelectorAll('meta[name="theme-color"]'));
  const barraOriginal = metasBarra.map((m) => m.getAttribute('content'));
  function colorBarra() {
    const t = tema();
    const i = metasBarra.findIndex((m) => (m.getAttribute('media') || '').indexOf(t === 'oscuro' ? 'dark' : 'light') !== -1);
    metasBarra.forEach((m, j) => {
      const color = t === 'auto' || i === -1 ? barraOriginal[j] : barraOriginal[i];
      if (m.getAttribute('content') !== color) m.setAttribute('content', color);
    });
  }

  function aplicar(valor) {
    if (valor === 'auto') delete raiz.dataset.tema;
    else raiz.dataset.tema = valor;
    colorBarra();
    try {
      if (valor === 'auto') localStorage.removeItem(CLAVE);
      else localStorage.setItem(CLAVE, valor);
    } catch (e) {
      /* Sin almacenamiento (modo privado o una vista previa): el tema dura hasta cerrar la página. */
    }
    actualizarControles(true);
    document.dispatchEvent(new CustomEvent('argilum:tema', { detail: valor }));
  }

  /* El tema se puede cambiar en otra página: en otra pestaña, o en una a la que se fue y de la
     que se vuelve con Atrás (el navegador la enseña tal como estaba). Esta se pone al día. */
  function ponerseAlDia() {
    let t;
    try { t = localStorage.getItem(CLAVE); } catch (e) { return; }
    if (t !== 'claro' && t !== 'oscuro') t = 'auto';
    if (t === tema()) return;
    if (t === 'auto') delete raiz.dataset.tema;
    else raiz.dataset.tema = t;
    colorBarra();
    actualizarControles();
    document.dispatchEvent(new CustomEvent('argilum:tema', { detail: t }));
  }
  window.addEventListener('storage', (ev) => { if (ev.key === CLAVE || ev.key === null) ponerseAlDia(); });
  window.addEventListener('pageshow', (ev) => { if (ev.persisted) ponerseAlDia(); });

  // Centro del círculo: el botón pulsado, o donde se acaba de tocar (por ejemplo, dentro de la ventana).
  function centro(origen) {
    if (toque && Date.now() - toque.t < 1500) return toque;
    if (origen && origen.getBoundingClientRect) {
      const r = origen.getBoundingClientRect();
      if (r.width || r.height) return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    return { x: window.innerWidth / 2, y: 0 };
  }

  /* Clics durante una animación de transición (cambio de tema o paso entre páginas).
     Mientras dura, el navegador pone encima una «foto» de la página y los clics no
     llegan a nada. Así, el clic corta la animación en seco y va a lo que se ha pulsado. */
  let activa = null;
  let circulo = null; // la animación del círculo del tema, si está en marcha
  let cortada = false;
  const vigilarTransicion = (t) => {
    activa = t;
    const fin = () => { if (activa === t) activa = null; };
    if (t.finished && t.finished.then) t.finished.then(fin, fin);
  };
  const cortar = () => {
    if (!activa) return false;
    const t = activa;
    activa = null;
    // Primero se para el círculo: cortar la transición con él aún en marcha
    // hace que Chrome se cuelgue al empezar la siguiente.
    if (circulo) { try { circulo.cancel(); } catch (e) { /* ya parada */ } circulo = null; }
    try { t.skipTransition(); } catch (e) { /* ya había acabado */ }
    return true;
  };
  document.addEventListener('pointerdown', () => { cortada = cortar(); }, true);
  document.addEventListener('click', (ev) => {
    if (!cortada) return;
    cortada = false;
    // El clic se quedó en la «foto» (la página entera): se manda a lo que hay debajo.
    if (ev.target !== raiz && ev.target !== document.body) return;
    const debajo = document.elementFromPoint(ev.clientX, ev.clientY);
    const destino = debajo && debajo.closest('a[href], button, summary, label, input, select, textarea, [tabindex]');
    if (!destino || destino === raiz || destino === document.body) return;
    ev.stopImmediatePropagation();
    ev.preventDefault();
    destino.dispatchEvent(new MouseEvent('click', {
      bubbles: true, cancelable: true, view: window, detail: ev.detail,
      clientX: ev.clientX, clientY: ev.clientY, screenX: ev.screenX, screenY: ev.screenY,
      ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, altKey: ev.altKey, metaKey: ev.metaKey, button: ev.button,
    }));
    if (destino.focus) { try { destino.focus({ preventScroll: true }); } catch (e) { /* sin foco */ } }
  }, true);

  let cambios = 0;
  // El tema nuevo se abre en círculo desde el botón pulsado. Sin esa función del
  // navegador, cambia sin más.
  function ponerTema(valor, origen) {
    if (!VALIDOS.includes(valor) || valor === tema()) {
      actualizarControles();
      return;
    }
    if (!document.startViewTransition) {
      aplicar(valor);
      return;
    }
    const { x, y } = centro(origen);
    toque = null;
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    const radio = Math.ceil(Math.hypot(Math.max(x, ancho - x), Math.max(y, alto - y)));
    cortar(); // si aún se abre el círculo de otro tema, se corta y empieza este
    const este = ++cambios;
    const terminar = () => { if (este === cambios) raiz.classList.remove('cambia-tema'); };
    raiz.classList.add('cambia-tema');
    let transicion;
    try {
      transicion = document.startViewTransition(() => aplicar(valor));
    } catch (e) {
      raiz.classList.remove('cambia-tema');
      aplicar(valor);
      return;
    }
    vigilarTransicion(transicion);
    transicion.updateCallbackDone.catch(() => {});
    transicion.ready.then(() => {
      if (activa !== transicion) return; // la cortó otro clic antes de empezar
      circulo = raiz.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radio}px at ${x}px ${y}px)`] },
        { duration: 560, easing: CURVA, pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
    transicion.finished.catch(() => {}).then(terminar);
    setTimeout(terminar, 2000); // por si el navegador no llega a avisar del final
  }

  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-tema-valor]');
    if (b) ponerTema(b.dataset.temaValor, b);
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
    toque = null;
    ponerTema(items[i].dataset.temaValor, items[i]);
    items[i].focus();
  });

  // Paso entre páginas (lo hace el navegador con la regla @view-transition del CSS). Dentro
  // de otra página (una vista previa, por ejemplo) no siempre puede completarlo: ahí se salta,
  // y en ningún caso deja errores.
  const enMarco = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const sinErrores = (ev) => {
    const t = ev.viewTransition;
    if (!t) return;
    [t.ready, t.finished, t.updateCallbackDone].forEach((pr) => { if (pr && pr.catch) pr.catch(() => {}); });
    if (enMarco && ev.type === 'pageswap' && t.skipTransition) t.skipTransition();
    if (ev.type === 'pagereveal') { window.argilumEntrada = null; vigilarTransicion(t); }
  };
  window.addEventListener('pageswap', sinErrores);
  window.addEventListener('pagereveal', sinErrores);
  // Si la página nueva ya se mostró antes de cargar este archivo, la cabecera de la página guardó su transición.
  if (window.argilumEntrada) { vigilarTransicion(window.argilumEntrada); window.argilumEntrada = null; }

  window.ArgilumWeb = { tema, ponerTema };
  actualizarControles();
  colorBarra();
  // La marca del tema solo se desliza a partir de ahora, no al cargar.
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('tema-listo')));

  /* Menú del móvil ----------------------------------------------------------- */
  const boton = document.querySelector('.menu-boton');
  const menu = document.getElementById('menu-movil');
  if (boton && menu) {
    let turno = 0;
    const abierto = () => menu.classList.contains('abierto') && !menu.classList.contains('cerrando');
    const abrir = () => {
      turno++;
      menu.classList.remove('cerrando');
      menu.classList.add('abierto');
      boton.setAttribute('aria-expanded', 'true');
    };
    // Suave: se pliega antes de ocultarse. Si no, se oculta en el acto (al ir a otra página).
    const cerrar = (suave) => {
      if (!menu.classList.contains('abierto')) return;
      boton.setAttribute('aria-expanded', 'false');
      const este = ++turno;
      const fin = () => { if (este === turno) menu.classList.remove('abierto', 'cerrando'); };
      if (suave) {
        menu.classList.add('cerrando');
        setTimeout(fin, 180);
      } else {
        fin();
      }
    };
    boton.addEventListener('click', () => {
      if (abierto()) cerrar(true);
      else abrir();
    });
    menu.addEventListener('click', (ev) => {
      if (ev.target.closest('a')) cerrar(false);
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && abierto()) {
        cerrar(true);
        boton.focus();
      }
    });
    if (window.matchMedia) {
      const ancho = matchMedia('(min-width: 60.0625em)');
      const alCambiar = (e) => { if (e.matches) cerrar(false); };
      if (ancho.addEventListener) ancho.addEventListener('change', alCambiar);
    }
  }

  /* La cabecera, con sombra en cuanto se baja ------------------------------- */
  const cabecera = document.querySelector('.cabecera');
  if (cabecera) {
    let conSombra = null;
    const mirar = () => {
      const s = (window.scrollY || window.pageYOffset || 0) > 2;
      if (s !== conSombra) {
        conSombra = s;
        cabecera.classList.toggle('con-sombra', s);
      }
    };
    mirar();
    window.addEventListener('scroll', mirar, { passive: true });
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

  /* Guía y Privacidad en el móvil: cada apartado se pliega bajo su título, menos el primero. Un enlace,
     la búsqueda del navegador («hidden=until-found») o la impresión lo abren solos. */
  const plegable = document.querySelector('[data-plegable]');
  if (plegable && window.matchMedia('(max-width: 900px)').matches) {
    const abrir = (s, si) => {
      const cuerpo = s.querySelector('.plegado');
      if (si) cuerpo.removeAttribute('hidden');
      else cuerpo.setAttribute('hidden', 'until-found');
      s.querySelector('.plegar').setAttribute('aria-expanded', String(si));
    };
    const secciones = Array.from(plegable.children).filter((s) => s.matches('section[id]'));
    secciones.forEach((s, i) => {
      const h = s.querySelector('h2');
      const cuerpo = document.createElement('div');
      cuerpo.className = 'plegado';
      cuerpo.id = `${s.id}-texto`;
      while (h.nextSibling) cuerpo.appendChild(h.nextSibling);
      s.appendChild(cuerpo);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'plegar';
      b.setAttribute('aria-controls', cuerpo.id);
      b.append(...h.childNodes);
      b.insertAdjacentHTML('beforeend', '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>');
      h.appendChild(b);
      b.addEventListener('click', () => abrir(s, b.getAttribute('aria-expanded') !== 'true'));
      cuerpo.addEventListener('beforematch', () => abrir(s, true));
      abrir(s, i === 0);
    });
    plegable.classList.add('plegable');
    const abrirDestino = (id) => {
      const el = id && document.getElementById(id);
      const s = el && secciones.find((x) => x.contains(el));
      if (s) abrir(s, true);
      return s ? el : null;
    };
    document.addEventListener('click', (ev) => {
      const a = ev.target.closest('a[href^="#"]');
      if (a) abrirDestino(decodeURIComponent(a.hash.slice(1)));
    }, true);
    const llegar = () => { const el = abrirDestino(ancla()); if (el) el.scrollIntoView(); };
    llegar();
    window.addEventListener('hashchange', llegar);
    window.addEventListener('beforeprint', () => secciones.forEach((s) => abrir(s, true)));
  }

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
      const destino = MUDADOS[ancla()];
      if (destino) location.replace(destino);
    };
    ir();
    window.addEventListener('hashchange', ir);
  }

  /* Si se llega a un punto concreto de la página (#…), lo de arriba no se mueve
     mientras se baja hasta él: su entrada se da por terminada. */
  if (location.hash.length > 1 && document.getAnimations) {
    try {
      document.getAnimations().forEach((a) => {
        if (a.animationName && a.animationName.indexOf('argilum-') === 0) a.finish();
      });
    } catch (e) {
      /* Nada que terminar. */
    }
  }

  /* Al pulsar un enlace a otro punto de la misma página, se baja deslizando.
     Solo entonces: puesto para toda la página (en el CSS), el navegador también
     deslizaba al recargar, y a veces la página subía sola y volvía a bajar. */
  document.addEventListener('click', (ev) => {
    if (ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const a = ev.target.closest('a[href*="#"]');
    if (!a || (a.target && a.target !== '_self') || a.hash.length < 2) return;
    if (a.origin !== location.origin || a.pathname !== location.pathname || a.search !== location.search) return;
    raiz.style.scrollBehavior = 'smooth';
    let quitado = false;
    const quitar = () => {
      if (quitado) return;
      quitado = true;
      raiz.style.removeProperty('scroll-behavior');
    };
    if ('onscrollend' in window) window.addEventListener('scrollend', quitar, { once: true });
    setTimeout(quitar, 1500);
  });

  /* «Probar la ventana de ejemplo»: al llegar a ella, un aro dorado la señala. */
  const ventana = document.querySelector('.ventana');
  if (ventana) {
    document.addEventListener('click', (ev) => {
      if (!ev.target.closest('a[href="#ventana"]')) return;
      let hecho = false;
      const senalar = () => {
        if (hecho) return;
        hecho = true;
        ventana.classList.remove('llamada');
        void ventana.offsetWidth;
        ventana.classList.add('llamada');
        setTimeout(() => ventana.classList.remove('llamada'), 1400);
      };
      if ('onscrollend' in window) window.addEventListener('scrollend', senalar, { once: true });
      setTimeout(senalar, 900);
    });
  }

  /* Aparición suave: solo lo que aún no se ve, para que nada parpadee. Lo que
     llega a la vez entra escalonado, de arriba abajo. ----------------------- */
  // En estos grupos entra cada pieza por separado, no el grupo entero.
  document.querySelectorAll('.paginas.aparece, .gravedades.aparece, .preguntas.aparece').forEach((grupo) => {
    grupo.classList.remove('aparece');
    Array.from(grupo.children).forEach((pieza) => pieza.classList.add('aparece'));
  });
  const aparecen = Array.from(document.querySelectorAll('.aparece'));
  if (aparecen.length && 'IntersectionObserver' in window) {
    const alto = window.innerHeight || 800;
    aparecen.forEach((el) => {
      if (el.getBoundingClientRect().top < alto) el.classList.add('visible');
    });
    raiz.classList.add('js-listo');
    const antes = (a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const pie = document.querySelector('.pie');
    const io = new IntersectionObserver((entradas) => {
      const llegan = entradas.filter((e) => e.isIntersecting && e.target !== pie).map((e) => e.target);
      // Si se baja muy deprisa, lo que se pasó de largo se enseña ya, para no encontrarlo oculto al volver.
      if (entradas.some((e) => e.isIntersecting)) {
        aparecen.forEach((el) => {
          if (!el.classList.contains('visible') && !llegan.includes(el) && el.getBoundingClientRect().bottom < 0) {
            el.classList.add('visible');
            io.unobserve(el);
          }
        });
      }
      llegan
        .sort(antes)
        .forEach((el, n) => {
          el.style.setProperty('--i', String(Math.min(n, 5)));
          el.classList.add('visible');
          io.unobserve(el);
        });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    aparecen.forEach((el) => { if (!el.classList.contains('visible')) io.observe(el); });
    if (pie) io.observe(pie);
    // Si se salta a un enlace (#descarga), lo que hay encima no debe quedarse oculto.
    window.addEventListener('hashchange', () => {
      aparecen.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible'); });
    });
    // Al imprimir, todo a la vista.
    window.addEventListener('beforeprint', () => aparecen.forEach((el) => el.classList.add('visible')));
  }

  /* Al imprimir, las preguntas frecuentes salen con su respuesta; después, se quedan como estaban. */
  let abiertasParaImprimir = [];
  window.addEventListener('beforeprint', () => {
    abiertasParaImprimir = Array.from(document.querySelectorAll('.pregunta:not([open])'));
    abiertasParaImprimir.forEach((p) => { p.open = true; });
  });
  window.addEventListener('afterprint', () => {
    abiertasParaImprimir.forEach((p) => { p.open = false; });
    abiertasParaImprimir = [];
  });
})();
