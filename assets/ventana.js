/* Argilum · la ventana de ejemplo de la web, las demostraciones y la calculadora.
   Todo funciona en el navegador, sin conexión y sin guardar nada en ningún sitio.
   Los datos son los del equipo de ejemplo (assets/ejemplo.js): datos inventados de
   las pruebas del programa. Los textos son los de la ventana de Argilum 0.1.0. */
(() => {
  'use strict';

  const E = window.ARGILUM_EJEMPLO;
  if (!E) return;

  /* El informe de ejemplo es del 15/11/2026, pero la ventana lo enseña como hecho ahora. Lo que
     cuenta desde hoy (los meses del controlador y el último arranque) se pone al día con él. */
  const CONTROLADOR = new Date(2024, 11, 6);
  const mesesControlador = (d) => (d.getFullYear() - CONTROLADOR.getFullYear()) * 12 + d.getMonth() - CONTROLADOR.getMonth()
    - (d.getDate() < CONTROLADOR.getDate() ? 1 : 0);
  const conMeses = (t, d) => t.replace(/hace 23(\s+meses)/g, `hace ${Math.max(23, mesesControlador(d))}$1`);
  E.diag.findings.forEach((f) => {
    f.title = conMeses(f.title, new Date());
    f.evidence = f.evidence.map((x) => conMeses(x, new Date()));
  });

  /* 1. Utilidades ------------------------------------------------------------ */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  // Para los informes, tal cual: es el texto que se copia y se guarda.
  const escCrudo = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ESC[c]);
  // Para el resto: además, una cifra y su unidad («10,0 %», «44,7 GiB») no se separan al partir la línea.
  const esc = (v) => escCrudo(v).replace(/(\d) (%|GiB|MiB|MHz|Hz)(?![\wáéíóú])/g, '$1\u00a0$2');
  const dos = (n) => (n < 10 ? '0' : '') + n;
  const fecha = (d) => `${dos(d.getDate())}/${dos(d.getMonth() + 1)}/${d.getFullYear()}`;
  const hora = (d) => `${dos(d.getHours())}:${dos(d.getMinutes())}`;
  const fechaHora = (d) => `${fecha(d)} a las ${hora(d)}`;
  const utc = (d) => `${d.getUTCFullYear()}-${dos(d.getUTCMonth() + 1)}-${dos(d.getUTCDate())} ${dos(d.getUTCHours())}:${dos(d.getUTCMinutes())} UTC`;
  const cuandoResultado = (d) => (d.toDateString() === new Date().toDateString()
    ? `Hoy a las ${hora(d)}` : `El ${fecha(d)} a las ${hora(d)}`);
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  let contadorIds = 0;
  const nuevoId = (p) => `${p}-${++contadorIds}`;
  const TONO = { warn: 'aviso', crit: 'crit', info: 'info', ok: 'ok', aviso: 'aviso' };

  async function copiarTexto(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch (e) {
      try {
        const t = document.createElement('textarea');
        t.value = texto;
        t.setAttribute('readonly', '');
        t.style.position = 'fixed';
        t.style.opacity = '0';
        document.body.appendChild(t);
        t.select();
        const ok = document.execCommand('copy');
        t.remove();
        return ok;
      } catch (e2) {
        return false;
      }
    }
  }

  // Dentro de otra página (una vista previa, por ejemplo) el navegador puede no dejar descargar.
  const EN_MARCO = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();

  function descargarTexto(nombre, texto) {
    try {
      const blob = new Blob([texto.replace(/\r?\n/g, '\r\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* 2. Iconos de línea (los mismos dibujos que la ventana) -------------------- */
  const P = {
    inicio: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    diagnostico: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    espacio: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 14h.01M11 14h6"/>',
    juegos: '<path d="M7 9h10a4 4 0 0 1 3.9 4.9l-.6 2.6a2 2 0 0 1-3.4.9L15 15H9l-1.9 2.4a2 2 0 0 1-3.4-.9l-.6-2.6A4 4 0 0 1 7 9z"/><path d="M8 11v3M6.5 12.5h3M16 12.5h.01"/>',
    comparar: '<path d="M5 8h13l-3-3M19 16H6l3 3"/>',
    historial: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    derecha: '<path d="M9 6l6 6-6 6"/>',
    aviso: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17h.01"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>',
    copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    guardar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    documento: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'
  };
  const ico = (n, extra) => `<svg class="icono${extra ? ' ' + extra : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n]}</svg>`;
  const insignia = (tono) => {
    const t = TONO[tono] || 'info';
    const n = t === 'ok' ? 'ok' : t === 'info' ? 'info' : 'aviso';
    return `<span class="ap-insignia tono-${t}">${ico(n)}</span>`;
  };
  const LOGO = '<svg class="ap-logo" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect width="16" height="16" rx="4" fill="#1B2D54"/><path d="M8 3.6 5 12.4M8 3.6l3 8.8" stroke="#FFC44D" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="8" cy="9.6" r="1.3" fill="#F6F2E2"/></svg>';

  /* 3. Números como los escribe Argilum (formatting.py y measurement.py) ------ */
  // Como el formato '.Nf' de Python: redondeo exacto y, en un empate exacto, al par.
  function fijo(x, d) {
    if (!isFinite(x)) return String(x);
    const negativo = x < 0 || Object.is(x, -0);
    const a = Math.abs(x);
    let s = a.toFixed(d);
    const largo = a.toFixed(Math.min(100, d + 30));
    const punto = largo.indexOf('.');
    const resto = largo.slice(punto + 1 + d);
    if (/^50*$/.test(resto)) {
      const truncado = largo.slice(0, d ? punto + 1 + d : punto);
      const ultimo = Number(truncado.charAt(truncado.length - 1));
      if (ultimo % 2 === 0) s = truncado;
    }
    return (negativo ? '-' : '') + s;
  }
  const redondea = (x, d) => Number(fijo(x, d));
  const coma = (s) => s.replace('.', ',');
  const entero = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  function tamano(bytes) {
    if (bytes >= 1073741824) return `${coma(fijo(bytes / 1073741824, 1))} GiB`;
    return `${entero(Number(fijo(bytes / 1048576, 0)))} MiB`;
  }
  // Como '{:.3g}' de Python, para valores muy pequeños.
  function tresCifras(v) {
    const [m, e] = v.toExponential(2).split('e');
    const exp = Number(e);
    if (exp < -4 || exp >= 3) {
      return `${m.replace(/\.?0+$/, '')}e${exp < 0 ? '-' : '+'}${String(Math.abs(exp)).padStart(2, '0')}`;
    }
    return v.toFixed(2 - exp).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  }
  function numero(v) {
    if (v !== 0 && (Math.abs(v) < 0.01 || Math.abs(v) >= 1e15)) return coma(tresCifras(v));
    let t = fijo(v, 3).replace(/0+$/, '').replace(/\.$/, '');
    if (t === '-0') t = '0';
    return coma(t);
  }
  const firmado = (v) => (v > 0 ? '+' : '') + numero(v);
  const segundos = (ms) => coma(fijo(ms / 1000, 1));

  // textwrap.fill de Python con las opciones de Argilum (ancho 88, sin partir palabras).
  function ajustar(texto, sangria = 2, ancho = 88) {
    const palabras = texto.split(/\s+/).filter(Boolean);
    const lineas = [];
    let linea = ' '.repeat(sangria);
    let vacia = true;
    for (const p of palabras) {
      if (vacia) {
        linea += p;
        vacia = false;
      } else if (linea.length + 1 + p.length <= ancho) {
        linea += ' ' + p;
      } else {
        lineas.push(linea);
        linea = ' '.repeat(sangria + 2) + p;
      }
    }
    if (!vacia) lineas.push(linea);
    return lineas.join('\n');
  }

  /* 4. Las cuentas de dos series de pasadas (measurement.py) ------------------ */
  const MIN_PASADAS = 3;
  function leerPasada(t) {
    if (t.indexOf(',') >= 0) return null;
    if (!/^[0-9.eE+-]+$/.test(t)) return null;
    if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t)) return null;
    const v = Number(t);
    return isFinite(v) && v > 0 ? v : null;
  }
  function leerSerie(texto) {
    const pasadas = [];
    for (const token of texto.replace(/;/g, ' ').split(/\s+/).filter(Boolean)) {
      let c = token;
      if ((token.match(/,/g) || []).length === 1 && token.indexOf('.') < 0) c = token.replace(',', '.');
      const v = leerPasada(c);
      if (v === null) return { error: token };
      pasadas.push(v);
    }
    return { pasadas };
  }
  function serie(runs) {
    const s = runs.slice().sort((a, b) => a - b);
    const n = s.length;
    return {
      runs,
      n,
      mediana: n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN,
      min: n ? s[0] : NaN,
      max: n ? s[n - 1] : NaN
    };
  }
  function medir(antes, despues, descartar) {
    const ini = descartar ? 1 : 0;
    const a = serie(antes.slice(ini));
    const d = serie(despues.slice(ini));
    let veredicto = 'distingue';
    if (a.n < MIN_PASADAS || d.n < MIN_PASADAS) veredicto = 'faltan';
    else if (d.min <= a.max && a.min <= d.max) veredicto = 'solapan';
    const dif = d.mediana - a.mediana;
    return { antes: a, despues: d, veredicto, descartada: !!descartar, dif, pct: a.mediana === 0 ? null : (100 * dif) / a.mediana };
  }
  const M = {
    intro: 'Escribe las pasadas que anotaste de una misma prueba (por ejemplo, la prueba de rendimiento de un juego), antes y después de cambiar una sola cosa. Argilum no mide nada: solo hace las cuentas.',
    hecho: 'Cuentas hechas con las pasadas que has tecleado: Argilum no ha medido ni cambiado nada.',
    condiciones: 'Aquí no se comparan los informes del antes y el después, así que Argilum no puede comprobar si en el equipo cambió algo más que lo que querías probar. Para saberlo, guarda un informe en JSON antes de cada serie y compáralos en Comparar, pestaña Informes.',
    notas: [
      'Argilum no ha medido nada: ha hecho las cuentas con los números que has tecleado.',
      'Con tan pocas pasadas esto es una comprobación de sentido común, no una estadística: dos series que se solapan pueden diferir de verdad, y al revés.',
      'Argilum dice cuánto ha cambiado el número y si se distingue, no por qué ha cambiado ni si el cambio es para bien: no sabe qué se ha medido.'
    ],
    primeraDescartada: 'Se ha descartado la primera pasada de cada serie.',
    primera: 'La primera pasada de una prueba suele salir distinta (aún se están cargando cosas). Si no la has descartado tú, la opción de descartar la primera pasada la deja fuera en las dos series.'
  };
  function veredictoMedida(m) {
    if (m.veredicto === 'faltan') {
      return { titulo: 'Faltan pasadas para comparar', detalle: `Hacen falta al menos ${MIN_PASADAS} en cada serie y hay ${m.antes.n} antes y ${m.despues.n} después.`, tono: 'aviso' };
    }
    if (m.veredicto === 'solapan') {
      return { titulo: 'No se distingue una diferencia', detalle: 'Las pasadas varían entre sí tanto como el cambio: los intervalos de las dos series se solapan.', tono: 'info' };
    }
    const d = firmado(m.dif);
    const titulo = m.pct === null ? `Se distingue una diferencia de ${d}` : `Se distingue una diferencia de ${d}, un ${firmado(redondea(m.pct, 1))} %`;
    return { titulo, detalle: `Entre las medianas: de ${numero(m.antes.mediana)} a ${numero(m.despues.mediana)}. Los intervalos de las dos series no se solapan.`, tono: 'info' };
  }
  function resumenSerie(s) {
    if (!s.n) return 'ninguna pasada';
    return `${s.n === 1 ? '1 pasada' : s.n + ' pasadas'} · mediana ${numero(s.mediana)} · de ${numero(s.min)} a ${numero(s.max)}`;
  }
  function informeMedidas(m) {
    const lineasSerie = (et, s) => {
      if (!s.n) return [ajustar(`${et}: ninguna pasada`)];
      return [
        ajustar(`${et}: ${s.runs.map(numero).join('; ')} (${s.n} ${s.n === 1 ? 'pasada' : 'pasadas'})`),
        ajustar(`mediana ${numero(s.mediana)}; de ${numero(s.min)} a ${numero(s.max)}`, 4)
      ];
    };
    let resultado;
    if (m.veredicto === 'faltan') {
      resultado = `No hay pasadas suficientes para comparar: hacen falta al menos ${MIN_PASADAS} en cada serie y hay ${m.antes.n} antes y ${m.despues.n} después.`;
    } else if (m.veredicto === 'solapan') {
      resultado = 'No se distingue una diferencia: las pasadas varían entre sí tanto como el cambio. Los intervalos de las dos series se solapan.';
    } else {
      const pct = m.pct === null ? '' : `; un ${firmado(redondea(m.pct, 1))} %`;
      resultado = `La diferencia medida es de ${firmado(m.dif)} (de ${numero(m.antes.mediana)} a ${numero(m.despues.mediana)} de mediana${pct}), mayor que la variación entre pasadas. Los intervalos de las dos series no se solapan.`;
    }
    return [
      'Argilum - comparación de dos series de medidas', '', 'MEDIDAS',
      ...lineasSerie('Antes', m.antes), ...lineasSerie('Después', m.despues), '',
      'RESULTADO', ajustar(resultado), '',
      'CONDICIONES', ajustar(`- ${M.condiciones}`), '',
      'NOTAS', ...M.notas.map((n) => ajustar(`- ${n}`)),
      ajustar(`- ${m.descartada ? M.primeraDescartada : M.primera}`)
    ].join('\n') + '\n';
  }
  function pasoBonito(rango) {
    const bruto = rango / 4;
    const p = Math.pow(10, Math.floor(Math.log10(bruto)));
    const f = bruto / p;
    return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
  }
  function graficoMedidas(m) {
    const todos = m.antes.runs.concat(m.despues.runs);
    if (!todos.length) return '';
    let lo = Math.min(...todos);
    let hi = Math.max(...todos);
    if (lo === hi) { lo -= 1; hi += 1; }
    const margen = (hi - lo) * 0.08;
    lo -= margen; hi += margen;
    // Coordenadas horizontales en %: el gráfico se estira con la ventana y la letra no encoge.
    const filas = { antes: 26, despues: 66 }, ejeY = 96, H = 118;
    const x = (v) => `${(((v - lo) / (hi - lo)) * 100).toFixed(2)}%`;
    const valoresEje = (paso) => {
      const v = [];
      for (let t = Math.ceil(lo / paso) * paso; t <= hi + 1e-9 && v.length < 20; t += paso) v.push(redondea(t, 6));
      return v;
    };
    let eje = valoresEje(pasoBonito(hi - lo));
    // Con números largos, menos marcas: si no, en el móvil se pisan.
    if (eje.length > 3 && eje.some((t) => numero(t).length > 5)) eje = valoresEje(pasoBonito((hi - lo) * 2));
    let marcas = '';
    for (const t of eje) {
      const tx = x(t);
      marcas += `<line class="eje" x1="${tx}" y1="${ejeY}" x2="${tx}" y2="${ejeY + 4}"/><text x="${tx}" y="${ejeY + 17}" text-anchor="middle">${esc(numero(t))}</text>`;
    }
    const fila = (s, y, cls) => {
      if (!s.n) return `<text x="0" y="${y + 4}">ninguna pasada</text>`;
      const repes = {};
      const puntos = s.runs.map((v) => {
        const k = v.toFixed(6);
        repes[k] = (repes[k] || 0) + 1;
        const dy = (repes[k] - 1) * 7;
        return `<circle class="punto-${cls}" cx="${x(v)}" cy="${(y - dy).toFixed(1)}" r="5"><title>${esc(numero(v))}</title></circle>`;
      }).join('');
      const xm = x(s.mediana);
      return `<line class="rango mediana-${cls}" x1="${x(s.min)}" y1="${y}" x2="${x(s.max)}" y2="${y}"/>${puntos}<line class="mediana-${cls}" x1="${xm}" y1="${y - 13}" x2="${xm}" y2="${y + 13}"/>`;
    };
    const etiqueta = `Las pasadas de antes van de ${numero(m.antes.min || 0)} a ${numero(m.antes.max || 0)}; las de después, de ${numero(m.despues.min || 0)} a ${numero(m.despues.max || 0)}.`;
    return `<figure class="ap-grafico" style="margin:0">
      <div class="ap-grafico-cuerpo">
        <div class="ap-grafico-filas" aria-hidden="true"><span style="top:${filas.antes}px">Antes</span><span style="top:${filas.despues}px">Después</span></div>
        <svg height="${H}" role="img" aria-label="${esc(etiqueta)}">
          <line class="eje" x1="0" y1="${ejeY}" x2="100%" y2="${ejeY}"/>${marcas}
          ${fila(m.antes, filas.antes, 'antes')}${fila(m.despues, filas.despues, 'despues')}
        </svg>
      </div>
      <figcaption class="ap-pequeno ap-grafico-pie">Las dos series · cada punto es una pasada; la raya, la mediana</figcaption>
      <div class="ap-leyenda" aria-hidden="true"><span><i style="background:var(--suave)"></i>Antes</span><span><i style="background:var(--acento)"></i>Después</span></div>
    </figure>`;
  }

  /* 5. Arreglos: catálogo e historial (compartido por toda la página) -------- */
  const ARREGLOS = {
    'a2:limpieza': { destino: 'Recomendaciones de limpieza', explorador: false, motivo: 'poco espacio libre',
      gana: 'Ver solo lo que Windows te propone liberar en la unidad de Windows (archivos temporales, archivos grandes o sin usar, programas que no usas) y elegir tú qué quitar.' },
    'a2:arranque': { destino: 'Aplicaciones de inicio', explorador: false, motivo: 'muchos programas arrancan con Windows',
      gana: 'Desactivar con su interruptor los programas que no necesitas al arrancar Windows. Se pueden volver a activar en el mismo sitio.' },
    'a2:aplicaciones': { destino: 'Aplicaciones instaladas', explorador: false, motivo: 'una carpeta de programa ocupa mucho',
      gana: 'Ver cuánto ocupa cada programa y desinstalar lo que no uses, con el desinstalador de Windows.' },
    'a2:descargas': { destino: 'la carpeta Descargas', explorador: true, motivo: 'la carpeta Descargas ocupa mucho',
      gana: 'Revisar lo descargado y quitar lo que ya no necesites.' },
    'a1:temporales': { a1: true, motivo: 'temporales antiguos' }
  };
  const A1 = { archivos: 120, porArchivo: 12.8 * 1048576, libre: '20,0 GiB', porque: 'Archivos temporales antiguos: 1,5 GiB' };
  const archivos = (n) => (n === 1 ? '1 archivo' : `${entero(n)} archivos`);
  const dondeA2 = (a) => (a.explorador ? 'en el Explorador de archivos' : 'en la Configuración de Windows');
  const TXT = {
    rechazado: 'Decidiste no tocarlo. Argilum no te lo volverá a proponer por su cuenta.',
    aplazado: 'Lo dejaste para más tarde (Ahora no). Vuelve a salir en el próximo análisis.',
    reconsiderado: 'Pediste que te lo vuelva a proponer.',
    deshacerA1: 'Lo que Argilum mandó a la papelera sigue allí hasta que la vacíes. Ábrela, ordena por «Fecha de eliminación» y restaura lo que quieras con el botón derecho, «Restaurar».',
    sinDeshacerA2: 'Abrir no cambia nada, así que no hay nada que deshacer.'
  };
  const tituloArreglo = (clave) => (ARREGLOS[clave].a1 ? 'Temporales antiguos a la papelera' : `Abrir ${ARREGLOS[clave].destino}`);

  const Historial = {
    entradas: [],
    rechazados: [],
    escuchas: new Set(),
    anotar(e) {
      e.cuando = new Date();
      e.id = this.entradas.length;
      this.entradas.push(e);
      this.avisar();
    },
    rechazar(clave) {
      if (!this.rechazados.includes(clave)) this.rechazados.push(clave);
      this.anotar({ clave, lineas: [TXT.rechazado] });
    },
    aplazar(clave) { this.anotar({ clave, lineas: [TXT.aplazado] }); },
    reconsiderar(clave) {
      this.rechazados = this.rechazados.filter((c) => c !== clave);
      this.anotar({ clave, lineas: [TXT.reconsiderado] });
    },
    vaciar() { this.entradas = []; this.rechazados = []; this.avisar(); },
    rechazado(clave) { return this.rechazados.includes(clave); },
    avisar() { this.escuchas.forEach((f) => f()); },
    texto() {
      const l = ['HISTORIAL DE ARREGLOS DE ARGILUM', '================================', '',
        'Sin nombres de archivos ni rutas. Argilum solo añade al historial: nunca borra ni cambia lo anotado.', '',
        'LO QUE HA PASADO (de lo más nuevo a lo más antiguo)', ''];
      if (!this.entradas.length) l.push('  (nada todavía)', '');
      this.entradas.slice().reverse().forEach((e) => {
        l.push(`${fechaHora(e.cuando)} · ${tituloArreglo(e.clave)}`, `  Por qué: ${ARREGLOS[e.clave].motivo}`);
        e.lineas.forEach((x) => l.push(`  ${x}`));
        if (e.donde) l.push(`  Dónde comprobarlo: ${e.donde}`);
        if (e.deshacer) l.push(`  Deshacer: ${e.deshacer}`);
        l.push('');
      });
      l.push('LO QUE DECIDISTE NO TOCAR', '');
      if (!this.rechazados.length) l.push('  Nada: Argilum te propondrá todos los arreglos que encuentre.');
      this.rechazados.forEach((c) => l.push(`  - ${tituloArreglo(c)} (por qué: ${ARREGLOS[c].motivo})`));
      return l.join('\n') + '\n';
    }
  };

  function htmlEntrada(e) {
    const a = ARREGLOS[e.clave];
    const hecho = !!e.donde;
    let botones = '';
    if (hecho) {
      botones = `<div class="ap-botones"><button type="button" class="ap-boton ap-boton--texto" data-accion="h-donde" data-id="${e.id}">Dónde comprobarlo</button>${a.a1 ? `<button type="button" class="ap-boton ap-boton--texto" data-accion="h-deshacer" data-id="${e.id}">Deshacer</button>` : ''}</div>`;
    }
    return `<div class="ap-fila ap-entrada-historial">
      <span class="ap-historial-cuando">${esc(fechaHora(e.cuando))}</span>
      <span class="ap-fila-titulo">${esc(tituloArreglo(e.clave))}</span>
      <span class="ap-suave">Por qué: ${esc(a.motivo)}</span>
      <div class="ap-historial-lineas">${e.lineas.map((x) => `<span>${esc(x)}</span>`).join('')}${hecho && !a.a1 ? `<span class="ap-suave">${esc(TXT.sinDeshacerA2)}</span>` : ''}</div>
      ${botones}
      <p class="ap-historial-ayuda" data-ayuda="${e.id}" hidden></p>
    </div>`;
  }
  function ayudaHistorial(raiz, id, que) {
    const e = Historial.entradas[Number(id)];
    const p = raiz.querySelector(`[data-ayuda="${id}"]`);
    if (!e || !p) return;
    const a = ARREGLOS[e.clave];
    if (que === 'h-donde') {
      p.textContent = a.a1
        ? `${e.donde} En tu equipo, este botón abre la papelera de Windows; en la web no se abre nada.`
        : `${e.donde} En tu equipo, este botón abre ${a.destino}, ${dondeA2(a)}; en la web no se abre nada.`;
    } else {
      p.textContent = `${e.deshacer} En tu equipo, este botón te lo explica y abre la papelera.`;
    }
    p.hidden = false;
  }

  /* 6. La ventana de permiso (A1 y A2) -------------------------------------- */
  function htmlFilasPermiso(filas) {
    return `<dl class="ap-dialogo-filas">${filas.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl>`;
  }
  function htmlPermiso(d, opciones) {
    const modal = opciones.modal;
    const idT = opciones.idTitulo;
    const rol = modal ? `role="dialog" aria-modal="true" aria-labelledby="${idT}"` : `role="group" aria-labelledby="${idT}"`;
    const clase = `ap-dialogo${modal ? '' : ' ap-dialogo--incrustado'}`;
    const nivel = modal ? 'h2' : 'h3';
    const titulo = (t, extra = '') => `<${nivel} class="ap-dialogo-titulo" id="${idT}" tabindex="-1"${extra}>${esc(t)}</${nivel}>`;
    const web = d.web ? `<p class="ap-dialogo-web" role="status">${esc(d.web)}</p>` : '<p class="ap-dialogo-web" role="status" hidden></p>';
    const a = ARREGLOS[d.clave];

    if (d.fase === 'preparando') {
      return `<div class="${clase}" ${rol}>${titulo('Preparando el arreglo')}
        <p class="ap-dialogo-porque">Mirando qué temporales antiguos hay en tu carpeta de temporales. Solo mira: no cambia nada.</p>
        <div class="ap-progreso" aria-hidden="true"></div></div>`;
    }
    if (d.fase === 'pregunta' && a.a1) {
      const total = tamano(A1.archivos * A1.porArchivo);
      return `<div class="${clase}" ${rol}>${titulo('Temporales antiguos a la papelera')}
        <p class="ap-dialogo-porque">Por qué: ${esc(d.porque)}</p>
        ${htmlFilasPermiso([
          ['Qué va a cambiar', `${archivos(A1.archivos)} de tu carpeta de temporales que llevan más de 7 días en el equipo sin modificarse pasan a la papelera de Windows. Los que estén en uso se saltan. Cuentan también los antiguos que hayas llevado allí hace poco. Argilum no cambia nada más. Si la papelera se llena, Windows puede quitar de ella lo más antiguo: restaura antes lo que quieras conservar.`],
          ['Qué se gana', `Los temporales antiguos bajan ${total}. El espacio libre del disco no cambia hasta que vacíes la papelera.`],
          ['Si se puede deshacer', 'Sí, mientras sigan en la papelera. Con el Sensor de almacenamiento encendido, Windows quita por su cuenta lo que lleva tiempo en ella (por defecto, 30 días).'],
          ['Permisos de administrador', 'No hacen falta.'],
          ['Punto de restauración', 'No hace falta: no toca Windows, solo tu carpeta de temporales.']
        ])}
        <p class="ap-dialogo-nota">Argilum no vacía la papelera: eso lo decides tú, cuando quieras. Puedes parar en cualquier momento; lo que ya esté en la papelera se queda allí y el resto, sin tocar.</p>
        <div class="ap-dialogo-botones">
          <button type="button" class="ap-boton ap-boton--principal" data-accion="p-confirmar">Mandar ${esc(total)} a la papelera</button>
          <button type="button" class="ap-boton" data-accion="p-no-tocar">No tocar nada</button>
          <button type="button" class="ap-boton" data-accion="p-ahora-no">Ahora no</button>
        </div></div>`;
    }
    if (d.fase === 'pregunta') {
      return `<div class="${clase}" ${rol}>${titulo(`Abrir ${a.destino}`)}
        <p class="ap-dialogo-porque">Por qué: ${esc(d.porque)}</p>
        ${htmlFilasPermiso([
          ['Qué va a cambiar', `Nada: se abre ${a.destino}, ${dondeA2(a)}. Lo que hagas allí lo decides tú, con las herramientas de Windows.`],
          ['Qué se gana', a.gana],
          ['Si se puede deshacer', 'Abrirlo no cambia nada, así que no hay nada que deshacer.'],
          ['Permisos de administrador', 'No hacen falta para abrirlo.'],
          ['Punto de restauración', 'No hace falta: abrir no cambia nada.']
        ])}
        <div class="ap-dialogo-botones">
          <button type="button" class="ap-boton ap-boton--principal" data-accion="p-confirmar">Abrir ${esc(a.destino)}</button>
          <button type="button" class="ap-boton" data-accion="p-no-tocar">No tocar nada</button>
          <button type="button" class="ap-boton" data-accion="p-ahora-no">Ahora no</button>
        </div>
        ${opciones.cola ? `<p class="ap-dialogo-nota">${esc(opciones.cola)}</p>` : ''}</div>`;
    }
    if (d.fase === 'abierto') {
      return `<div class="${clase}" ${rol}>
        <div class="ap-dialogo-resultado">${insignia('ok')}<div>${titulo(`Se ha abierto ${a.destino}`)}<p class="ap-suave">Argilum no ha cambiado nada.</p></div></div>
        <p class="ap-dialogo-web">Es una demostración: en la web no se abre nada. En tu equipo, Argilum abriría ${esc(a.destino)}, ${dondeA2(a)}.</p>
        <div class="ap-dialogo-botones"><button type="button" class="ap-boton ap-boton--principal" data-accion="p-seguir">Seguir</button></div></div>`;
    }
    if (d.fase === 'trabajando' || d.fase === 'parando') {
      const pct = (100 * d.hechos) / A1.archivos;
      return `<div class="${clase}" ${rol}>${titulo('Mandando los temporales antiguos a la papelera')}
        <div class="ap-progreso ap-progreso--medido" role="progressbar" aria-label="Archivos mandados a la papelera" aria-valuemin="0" aria-valuemax="${A1.archivos}" aria-valuenow="${d.hechos}"><span data-barra style="width:${pct.toFixed(1)}%"></span></div>
        <p class="ap-suave" data-cuenta style="margin-top:8px">${d.hechos ? `${entero(d.hechos)} de ${entero(A1.archivos)} archivos` : 'Empezando'}</p>
        ${d.fase === 'parando' ? '<p class="ap-dialogo-nota" role="status">Parando: termina con el archivo que estaba moviendo y no sigue.</p>' : ''}
        <div class="ap-dialogo-botones"><button type="button" class="ap-boton" data-accion="p-parar"${d.fase === 'parando' ? ' disabled' : ''}>Parar</button></div></div>`;
    }
    if (d.fase === 'hecho' || d.fase === 'parado') {
      const resto = (A1.archivos - d.hechos) * A1.porArchivo;
      const total = A1.archivos * A1.porArchivo;
      const parado = d.fase === 'parado';
      return `<div class="${clase}" ${rol}>
        <div class="ap-dialogo-resultado">${insignia(parado ? 'aviso' : 'ok')}<div>${titulo(`${parado ? 'Parado' : 'Hecho'}: ${archivos(d.hechos)} en la papelera`)}${parado ? '<p class="ap-suave">El resto sigue en su sitio, sin tocar.</p>' : ''}</div></div>
        <div class="ap-dialogo-lineas">
          <span>Los temporales antiguos han pasado de ${esc(tamano(total))} a ${esc(tamano(resto))}.</span>
          <span>El espacio libre sigue en ${esc(A1.libre)}: cambiará cuando vacíes la papelera.</span>
          <span>Si necesitas alguno, puedes restaurarlo desde la papelera.</span>
        </div>
        ${web}
        <div class="ap-dialogo-botones"><button type="button" class="ap-boton" data-accion="p-papelera">Abrir la papelera</button><button type="button" class="ap-boton ap-boton--principal" data-accion="p-seguir">Seguir</button></div></div>`;
    }
    return '';
  }
  function anotarA1(d) {
    const movido = d.hechos * A1.porArchivo;
    const total = A1.archivos * A1.porArchivo;
    const resto = (A1.archivos - d.hechos) * A1.porArchivo;
    const primera = d.fase === 'parado'
      ? `Parado: ${archivos(d.hechos)} (${tamano(movido)}) a la papelera; el resto, sin tocar.`
      : `Hecho: ${archivos(d.hechos)} (${tamano(movido)}) a la papelera.`;
    Historial.anotar({
      clave: 'a1:temporales',
      lineas: [primera, `Temporales antiguos: de ${tamano(total)} a ${tamano(resto)}.`, `Espacio libre: ${A1.libre} antes y ${A1.libre} después; cambia al vaciar la papelera.`],
      donde: 'En la papelera de Windows.',
      deshacer: TXT.deshacerA1
    });
  }
  // Mueve los archivos de mentira: unos 3,6 segundos para los 120.
  function trabajarA1(d, pintarCuenta, terminar) {
    const ms = 30;
    const inicio = performance.now();
    const paso = () => {
      if (d.cancelado) return;
      if (d.fase === 'parando') return;
      d.hechos = Math.min(A1.archivos, Math.floor((performance.now() - inicio) / ms));
      pintarCuenta();
      if (d.hechos >= A1.archivos) {
        d.fase = 'hecho';
        terminar();
        return;
      }
      requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
  function pararA1(d, terminar) {
    if (d.fase !== 'trabajando') return;
    d.fase = 'parando';
    terminar(false);
    setTimeout(() => {
      if (d.cancelado) return;
      d.hechos = Math.min(A1.archivos, d.hechos + 1);
      d.fase = d.hechos >= A1.archivos ? 'hecho' : 'parado';
      terminar(true);
    }, 450);
  }

  /* 7. Piezas comunes de las pantallas ------------------------------------- */
  function htmlInterruptor(accion, activo, nombre, ayuda, prefijo) {
    const idN = nuevoId(prefijo + '-n');
    const idA = nuevoId(prefijo + '-a');
    return `<button type="button" class="ap-opcion" role="switch" aria-checked="${activo}" aria-labelledby="${idN}" aria-describedby="${idA}" data-accion="${accion}">
      <span class="ap-interruptor" aria-hidden="true"></span>
      <span class="ap-opcion-textos"><span class="ap-opcion-nombre" id="${idN}">${esc(nombre)}</span><span class="ap-opcion-ayuda" id="${idA}">${esc(ayuda)}</span></span>
    </button>`;
  }
  const botonesInforme = (que) => `<button type="button" class="ap-boton" data-accion="copiar" data-que="${que}">${ico('copiar')}<span>Copiar</span></button><button type="button" class="ap-boton ap-boton--principal" data-accion="guardar" data-que="${que}">${ico('guardar')}<span>Guardar informe</span></button>`;
  function htmlVeredicto(titulo, sub, tono, botones) {
    return `<section class="ap-veredicto" aria-label="Resumen">${insignia(tono)}
      <div class="ap-veredicto-texto"><span class="ap-veredicto-titulo">${esc(titulo)}</span>${sub ? `<span class="ap-veredicto-sub">${esc(sub)}</span>` : ''}</div>
      ${botones ? `<div class="ap-botones ap-veredicto-botones">${botones}</div>` : ''}
      <p class="ap-estado" role="status" data-estado></p></section>`;
  }
  function htmlBloques(bloques) {
    return `<div class="ap-bloques">${bloques.map((b) => {
      let cuerpo = '';
      if (b.disks) {
        cuerpo = b.disks.map((d) => `<div class="ap-disco${d.warn ? ' ap-disco--aviso' : ''}"><span>${esc(d.label)}</span><span class="ap-barra${d.warn ? ' ap-barra--aviso' : ''}"><span style="width:${(d.fraction * 100).toFixed(1)}%"></span></span><span class="ap-disco-valor">${esc(d.value)}</span></div>`).join('');
      } else {
        cuerpo = `<span class="ap-bloque-valor">${esc(b.value)}</span>${typeof b.bar === 'number' ? `<span class="ap-barra"><span style="width:${(b.bar * 100).toFixed(1)}%"></span></span>` : ''}`;
      }
      const lineas = b.lines && b.lines.length ? `<span class="ap-bloque-lineas">${b.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</span>` : '';
      return `<div class="ap-bloque"><span class="ap-bloque-titulo">${esc(b.title)}</span>${cuerpo}${lineas}</div>`;
    }).join('')}</div>`;
  }
  function htmlHallazgo(f, i, abierto, op) {
    const id = `${op.prefijo}-h${i}`;
    const enlaces = [];
    if (op.enlaceEspacio && f.aboutSpace) enlaces.push(`<button type="button" class="ap-boton ap-boton--texto" data-accion="ver-espacio">Ver qué ocupa el disco</button>`);
    if (op.arreglos && f.fix) enlaces.push(`<button type="button" class="ap-boton ap-boton--texto" data-accion="ver-arreglo" data-clave="${esc(f.fix)}" data-porque="${esc(f.title)}">Ver el arreglo</button>`);
    return `<div class="ap-fila ap-hallazgo ap-hallazgo--${TONO[f.chip]}">
      <button type="button" class="ap-fila-boton" aria-expanded="${abierto}" aria-controls="${id}" data-accion="hallazgo" data-i="${i}">
        <span class="ap-chip tono-${TONO[f.chip]}">${esc(f.label)}</span>
        <span class="ap-fila-titulo">${esc(f.title)}</span>
        <span class="ap-confianza">${esc(f.confidence)}</span>${ico('derecha', 'ap-flecha')}
      </button>
      <div class="ap-plegable${abierto ? ' abierto' : ''}" id="${id}"${abierto ? '' : ' inert'}><div><div class="ap-detalle">
        <div class="ap-que-hacer"><span class="ap-etiqueta">Qué hacer</span><p>${esc(f.todo)}</p></div>
        <div class="ap-detalle-columnas"><div><span class="ap-etiqueta">Qué significa</span><p>${esc(f.meaning)}</p></div><div><span class="ap-etiqueta">Por qué importa</span><p>${esc(f.impact)}</p></div></div>
        <div class="ap-secundario"><span class="ap-etiqueta">Cómo comprobarlo</span><p>${esc(f.check)}</p><p class="ap-datos">Datos: ${esc(f.evidence.join('; '))}</p></div>
        ${enlaces.length ? `<div class="ap-botones">${enlaces.join('')}</div>` : ''}
      </div></div></div>
    </div>`;
  }
  function htmlInforme(que, visible, texto, prefijo) {
    const id = `${prefijo}-informe`;
    return `<div class="ap-seccion">
      <div><button type="button" class="ap-boton ap-boton--texto" aria-expanded="${visible}" aria-controls="${id}" data-accion="informe">${ico('derecha', 'ap-flecha')}<span data-texto>${visible ? 'Ocultar el informe completo' : 'Ver informe completo'}</span></button></div>
      <div class="ap-plegable${visible ? ' abierto' : ''}" id="${id}"${visible ? '' : ' inert'}><div>
        <div class="ap-informe">
          <div class="ap-informe-barra"><span class="ap-pequeno" role="status" data-nota-informe>Es el mismo texto que se copia y se guarda.</span><div class="ap-botones">${botonesInforme(que)}</div></div>
          <pre tabindex="0" aria-label="Informe completo">${escCrudo(texto)}</pre>
        </div>
      </div></div>
    </div>`;
  }
  // Abre o cierra una fila desplegable sin volver a pintar la pantalla.
  function desplegar(boton, abrir) {
    const panel = document.getElementById(boton.getAttribute('aria-controls'));
    boton.setAttribute('aria-expanded', String(abrir));
    if (!panel) return;
    panel.classList.toggle('abierto', abrir);
    if (abrir) panel.removeAttribute('inert');
    else panel.setAttribute('inert', '');
  }
  function htmlFilaSimple(f) {
    return `<div class="ap-fila ap-hallazgo ap-hallazgo--${TONO[f.chip]}"><div class="ap-fila-boton" style="cursor:default"><span class="ap-chip tono-${TONO[f.chip]}">${esc(f.label)}</span><span class="ap-fila-titulo">${esc(f.title)}</span><span class="ap-confianza">${esc(f.confidence)}</span></div></div>`;
  }
  const lista = (items) => `<ul class="ap-vinetas">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

  /* 8. Medidas: la misma pantalla en la ventana y en la calculadora suelta --- */
  const nuevasMedidas = () => ({ antes: '58,9 61,2 60,8 61,5', despues: '60,1 64,1 63,8 64,4', descartar: true, error: '', campo: '', m: null, informe: false });
  function htmlMedidas(st, p) {
    if (!st.m) {
      const campo = (k, et, sub) => `<div class="ap-campo">
        <label for="${p}-${k}">${et}<small>${sub}</small></label>
        <input id="${p}-${k}" class="ap-entrada" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="Por ejemplo: 58,9 61,2 60,8 61,5" value="${esc(st[k])}" data-campo="${k}" aria-describedby="${p}-ayuda ${p}-error-${k}"${st.campo === k ? ' aria-invalid="true"' : ''}>
        <span class="ap-error" id="${p}-error-${k}">${st.campo === k ? esc(st.error) : ''}</span></div>`;
      return `<p class="ap-sub">${esc(M.intro)}</p>
        <div class="ap-campos">${campo('antes', 'Antes', 'Pasadas antes del cambio')}${campo('despues', 'Después', 'Pasadas después del cambio')}</div>
        <p class="ap-pequeno" id="${p}-ayuda">Sepáralas con espacios; los decimales pueden llevar coma o punto. Hacen falta al menos 3 en cada serie, sin contar la que se descarta.</p>
        ${htmlInterruptor('descartar', st.descartar, 'Descartar la primera pasada de cada serie', 'La primera suele salir distinta, porque aún se están cargando cosas.', p)}
        <div class="ap-botones"><button type="button" class="ap-boton ap-boton--principal" data-accion="calcular">Calcular</button></div>`;
    }
    const m = st.m;
    const v = veredictoMedida(m);
    return `<div class="ap-cuando"><span>${esc(M.hecho)}</span><button type="button" class="ap-boton ap-boton--texto" data-accion="cambiar-pasadas">Cambiar las pasadas</button></div>
      ${htmlVeredicto(v.titulo, v.detalle, v.tono, botonesInforme('medidas'))}
      ${graficoMedidas(m)}
      <div class="ap-resumen-series"><span>Antes: ${esc(resumenSerie(m.antes))}</span><span>Después: ${esc(resumenSerie(m.despues))}</span></div>
      <div class="ap-seccion"><h3 class="ap-h3">Condiciones</h3>${lista([M.condiciones])}</div>
      <div class="ap-seccion"><h3 class="ap-h3">Notas</h3>${lista([...M.notas, m.descartada ? M.primeraDescartada : M.primera])}</div>
      ${htmlInforme('medidas', st.informe, informeMedidas(m), p)}`;
  }
  // Devuelve true si hay que volver a pintar.
  function accionMedidas(st, accion, raiz) {
    if (accion === 'descartar') {
      st.descartar = !st.descartar;
      const b = raiz.querySelector('[data-accion="descartar"]');
      if (b) b.setAttribute('aria-checked', String(st.descartar));
      return false;
    }
    if (accion === 'calcular') {
      const a = leerSerie(st.antes);
      const d = leerSerie(st.despues);
      const malo = a.error !== undefined ? ['antes', a.error] : d.error !== undefined ? ['despues', d.error] : null;
      if (malo) {
        const valor = malo[1].length > 20 ? malo[1].slice(0, 19) + '…' : malo[1];
        st.campo = malo[0];
        st.error = `En las pasadas de ${malo[0] === 'antes' ? 'antes' : 'después'}, «${valor}» no es un número mayor que cero. Sepáralas con espacios.`;
        return 'error';
      }
      st.campo = '';
      st.error = '';
      st.m = medir(a.pasadas, d.pasadas, st.descartar);
      return true;
    }
    if (accion === 'cambiar-pasadas') {
      st.m = null;
      st.informe = false;
      return true;
    }
    return false;
  }

  /* 9. La ventana -------------------------------------------------------- */
  const PAGINAS = [
    ['inicio', 'Inicio'], ['diagnostico', 'Diagnóstico'], ['espacio', 'Espacio'], ['juegos', 'Juegos'],
    ['comparar', 'Comparar'], ['historial', 'Historial'], ['ajustes', 'Ajustes']
  ];
  const T = {
    ocupado: 'Hay otro análisis en marcha. Cuando termine, podrás lanzar este.',
    cancelado: 'Análisis cancelado: sigue a la vista el resultado anterior.',
    canceladoPrimero: 'Análisis cancelado.',
    copiado: 'Informe copiado: puedes pegarlo donde quieras.',
    noCopiado: 'Desde esta página no se ha podido copiar: abre el informe completo y cópialo desde ahí.',
    guardado: 'Informe guardado.',
    guardadoMarco: 'Si no ves la descarga, es que esta vista no deja descargar archivos: usa Copiar.',
    noGuardado: 'Desde esta página no se ha podido guardar el archivo.'
  };
  const PARTES_EN_ORDEN = ['Windows', 'Archivos de programa', 'Archivos de programa (32 bits)', 'Datos de programas', 'Datos de tus aplicaciones',
    'Documentos', 'Descargas', 'Imágenes', 'Vídeos', 'Resto de tu carpeta de usuario', 'Otras carpetas de la unidad',
    'Archivo de paginación', 'Archivo de hibernación', 'Archivo de intercambio'];
  const NOMBRES_INFORME = { diag: 'diagnostico', juegos: 'juegos', espacio: 'espacio', comparar: 'comparacion', medidas: 'medidas' };

  function crearVentana(raiz) {
    const st = {
      pagina: 'inicio',
      plegadaElegida: null,
      ocultar: false,
      soloMirar: false,
      ocupado: null,
      cancelar: false,
      progreso: '',
      diag: null,
      espacio: null,
      abiertos: { diagnostico: 0, juegos: 0, espacio: 0 },
      parteAbierta: -1,
      informes: {},
      estadoPagina: {},
      comparar: { pestana: 'informes', antes: false, despues: false, hecho: false, informe: false },
      medidas: nuevasMedidas(),
      dialogo: null,
      nota: null
    };
    const P_ID = nuevoId('ap');

    raiz.innerHTML = `<div class="ap" data-plegada="no">
      <aside class="ap-lateral">
        <div class="ap-lateral-cabeza">
          <button type="button" class="ap-plegar" data-accion="plegar" aria-expanded="true" aria-label="Plegar la barra lateral">${ico('menu')}</button>
          ${LOGO}<span class="ap-nombre">Argilum</span>
        </div>
        <div class="ap-nav" role="tablist" aria-orientation="vertical" aria-label="Secciones de Argilum">
          ${PAGINAS.map(([k, n]) => `${k === 'ajustes' ? '<span class="ap-nav-hueco" aria-hidden="true"></span>' : ''}<button type="button" class="ap-nav-boton" role="tab" id="${P_ID}-tab-${k}" aria-controls="${P_ID}-panel" aria-selected="${k === 'inicio'}" tabindex="${k === 'inicio' ? 0 : -1}" data-pagina="${k}" data-nombre="${n}">${ico(k)}<span class="ap-nav-texto">${n}</span></button>`).join('')}
          <span class="ap-marca" aria-hidden="true"></span>
        </div>
      </aside>
      <div class="ap-contenido">
        <div class="ap-cabecera" aria-hidden="true"><div class="ap-controles">
          <span class="ap-control"><svg viewBox="0 0 10 10"><path d="M0 5h10"/></svg></span>
          <span class="ap-control"><svg viewBox="0 0 10 10"><rect x="0.5" y="0.5" width="9" height="9"/></svg></span>
          <span class="ap-control"><svg viewBox="0 0 10 10"><path d="M0 0l10 10M10 0 0 10"/></svg></span>
        </div></div>
        <div class="ap-scroll" role="tabpanel" id="${P_ID}-panel" aria-labelledby="${P_ID}-tab-inicio" tabindex="-1"><div class="ap-pagina"></div></div>
      </div>
      <div class="ap-aviso-nombre" hidden></div>
      <p class="oculto-visual" aria-live="polite" data-anuncio></p>
    </div>`;

    const ap = raiz.querySelector('.ap');
    const lateral = ap.querySelector('.ap-lateral');
    const contenido = ap.querySelector('.ap-contenido');
    const nav = ap.querySelector('.ap-nav');
    const marca = ap.querySelector('.ap-marca');
    const scroll = ap.querySelector('.ap-scroll');
    const pagina = ap.querySelector('.ap-pagina');
    const avisoNombre = ap.querySelector('.ap-aviso-nombre');
    const anuncio = ap.querySelector('[data-anuncio]');
    const tabs = Array.from(nav.querySelectorAll('[role="tab"]'));

    const anunciar = (t) => { anuncio.textContent = ''; setTimeout(() => { anuncio.textContent = t; }, 60); };
    const estrecha = () => raiz.getBoundingClientRect().width < 760;
    const plegada = () => (st.plegadaElegida === null ? estrecha() : st.plegadaElegida);

    function aplicarPlegado() {
      const p = plegada();
      ap.dataset.plegada = p ? 'si' : 'no';
      const b = ap.querySelector('.ap-plegar');
      b.setAttribute('aria-expanded', String(!p));
      b.setAttribute('aria-label', p ? 'Desplegar la barra lateral' : 'Plegar la barra lateral');
      avisoNombre.hidden = true;
    }

    // La raya dorada: se desliza estirándose por el camino, como en la ventana.
    let yMarca = null;
    function moverMarca(animar) {
      const tab = tabs.find((t) => t.dataset.pagina === st.pagina);
      if (!tab) return;
      const y = tab.offsetTop + (tab.offsetHeight - 16) / 2;
      if (animar && yMarca !== null && yMarca !== y && marca.animate) {
        const alto = Math.abs(y - yMarca) + 16;
        marca.animate([
          { top: `${yMarca}px`, height: '16px' },
          { top: `${Math.min(y, yMarca)}px`, height: `${alto * 0.6}px`, offset: 0.45 },
          { top: `${y}px`, height: '16px' }
        ], { duration: 250, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' });
      }
      marca.style.top = `${y}px`;
      yMarca = y;
    }

    function ir(nueva, opciones = {}) {
      const cambia = nueva !== st.pagina;
      if (cambia) delete st.estadoPagina[st.pagina]; // lo que se dijo en una pantalla no espera a la vuelta
      st.pagina = nueva;
      tabs.forEach((t) => {
        const sel = t.dataset.pagina === nueva;
        t.setAttribute('aria-selected', String(sel));
        t.tabIndex = sel ? 0 : -1;
      });
      scroll.setAttribute('aria-labelledby', `${P_ID}-tab-${nueva}`);
      if (estrecha() && !plegada()) { st.plegadaElegida = null; aplicarPlegado(); }
      moverMarca(true);
      pintar({ entra: cambia, enfocar: opciones.enfocar });
      if (cambia) scroll.scrollTop = 0;
      colocarNota();
    }

    function pintar(op = {}) {
      const html = {
        inicio: pagInicio, diagnostico: pagDiagnostico, espacio: pagEspacio, juegos: pagJuegos,
        comparar: pagComparar, historial: pagHistorial, ajustes: pagAjustes
      }[st.pagina]();
      pagina.innerHTML = html;
      if (op.entra) {
        pagina.classList.remove('ap-entra');
        void pagina.offsetWidth;
        pagina.classList.add('ap-entra');
      }
      const est = st.estadoPagina[st.pagina];
      if (est) {
        const lugar = pagina.querySelector('[data-estado]');
        if (lugar) lugar.textContent = est;
      }
      colocarRaya(false);
      if (op.enfocar) {
        const h = pagina.querySelector('.ap-titulo');
        if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
      }
    }

    function decirEnPagina(t, pag = st.pagina) {
      st.estadoPagina[pag] = t;
      if (pag === st.pagina) {
        const lugar = pagina.querySelector('[data-estado]');
        if (lugar) lugar.textContent = t;
      }
      anunciar(t);
    }

    /* Pantallas */
    const cabeza = (titulo, sub) => `<div class="ap-cabeza"><h2 class="ap-titulo">${esc(titulo)}</h2>${sub ? `<p class="ap-sub">${esc(sub)}</p>` : ''}</div>`;
    const lineaCuando = (r) => `<div class="ap-cuando"><span>${esc(cuandoResultado(r.cuando))} · tardó ${esc(r.segundos)} segundos · Argilum no ha cambiado nada en tu equipo</span><button type="button" class="ap-boton ap-boton--texto" data-accion="otra-vez">Analizar otra vez</button></div>`;
    const empezar = (texto, que) => `<div class="ap-botones"><button type="button" class="ap-boton ap-boton--principal" data-accion="empezar" data-que="${que}">${esc(texto)}</button></div><p class="ap-estado" role="status" data-estado></p>`;
    function analizando(texto, conCancelar) {
      return `<div class="ap-analizando" aria-busy="true">
        <div class="ap-analizando-fila"><span class="ap-suave">${esc(st.cancelar ? 'Cancelando el análisis' : texto)}</span>${conCancelar ? `<button type="button" class="ap-boton" data-accion="cancelar"${st.cancelar ? ' disabled' : ''}>Cancelar</button>` : ''}</div>
        <div class="ap-progreso" role="progressbar" aria-label="Analizando"></div>
        ${conCancelar ? `<span class="ap-pequeno" data-progreso>${esc(st.progreso ? `Midiendo: ${st.progreso}` : '')}</span>` : ''}
      </div>`;
    }
    function informeConHora(texto, r) {
      const arranque = new Date(r.cuando.getTime() - 14 * 3600e3 - 50 * 60e3); // encendido unas horas antes, como en el informe original
      return conMeses(texto, r.cuando)
        .replace(/^Generado: .*$/m, `Generado: ${utc(r.cuando)} | duración: ${r.segundos} s`)
        .replace(/^(  Último arranque completo: )\S+ \S+ UTC/m, `$1${utc(arranque)}`);
    }

    function pagInicio() {
      const accion = (que, icono, nombre, frase, tiempo, principal) => `<button type="button" class="ap-accion${principal ? ' ap-accion--principal' : ''}" data-accion="accion-inicio" data-que="${que}">
        <span class="ap-accion-icono">${ico(icono)}</span>
        <span class="ap-accion-textos"><span class="ap-accion-nombre">${esc(nombre)}</span><span class="ap-accion-frase">${esc(frase)}</span></span>
        <span class="ap-accion-tiempo">${esc(tiempo)}</span>${ico('derecha', 'ap-accion-flecha')}</button>`;
      return `${cabeza('Revisa tu PC', 'Revisar no cambia nada en tu equipo y Argilum no usa internet. Si te propone un arreglo, antes te pide permiso.')}
        <div class="ap-acciones">
          ${accion('diagnostico', 'diagnostico', 'Revisar mi PC', 'Memoria, discos, procesador, tarjeta gráfica y programas que arrancan con Windows.', 'Unos segundos', true)}
          ${accion('espacio', 'espacio', 'Ver qué ocupa el disco', 'Qué carpetas llenan la unidad de Windows.', 'Hasta un minuto')}
          ${accion('juegos', 'juegos', 'Revisión para juegos', 'Lo que puede influir en los juegos y lo que Argilum no puede saber.', 'Unos segundos')}
        </div>
        ${htmlInterruptor('ocultar', st.ocultar, 'Ocultar nombres de programas', 'Actívalo si vas a enviar el informe a alguien: no aparecerán los nombres de tus programas ni procesos.', P_ID)}`;
    }

    function pagDiagnostico() {
      const intro = 'Revisa la memoria, los discos, el procesador, la tarjeta gráfica y los programas que arrancan con Windows. Tarda unos segundos y no cambia nada en tu equipo.';
      if (st.ocupado === 'diag') return cabeza('Diagnóstico', intro) + analizando('Analizando tu equipo. Tarda unos segundos; Argilum solo lee información.', false);
      if (!st.diag) return cabeza('Diagnóstico', intro) + empezar('Revisar mi PC', 'diag');
      const r = st.diag;
      const ab = st.abiertos.diagnostico;
      return `${cabeza('Diagnóstico')}${lineaCuando(r)}
        ${htmlVeredicto(E.diag.verdict.title, E.diag.verdict.subtitle, E.diag.verdict.tone, botonesInforme('diag'))}
        <section class="ap-seccion" aria-label="Tu equipo de un vistazo"><h3 class="ap-h3">Tu equipo de un vistazo</h3>${htmlBloques(E.diag.tiles)}</section>
        <section class="ap-seccion" aria-label="Hallazgos"><h3 class="ap-h3">Hallazgos <small>de más a menos importante</small></h3>
          <div class="ap-lista">${E.diag.findings.map((f, i) => htmlHallazgo(f, i, i === ab, { prefijo: `${P_ID}-d`, enlaceEspacio: true, arreglos: !st.soloMirar })).join('')}</div></section>
        ${htmlInforme('diag', !!st.informes.diag, informeConHora(r.oculto ? E.reports.diagHidden : E.reports.diag, r), `${P_ID}-d`)}`;
    }

    function pagJuegos() {
      const intro = 'Lo que puede influir en los juegos y lo que Argilum no puede saber. Es el mismo diagnóstico, ordenado para quien juega: tarda unos segundos y no cambia nada.';
      if (st.ocupado === 'diag') return cabeza('Juegos', intro) + analizando('Analizando tu equipo. Tarda unos segundos; Argilum solo lee información.', false);
      if (!st.diag) return cabeza('Juegos', intro) + empezar('Revisar para juegos', 'juegos');
      const r = st.diag;
      const g = E.games;
      const ab = st.abiertos.juegos;
      const iconoTono = { ok: 'ok', info: 'info', warn: 'aviso', crit: 'aviso' };
      return `${cabeza('Juegos')}${lineaCuando(r)}
        ${htmlVeredicto(g.verdict.title, g.verdict.subtitle, g.verdict.tone, botonesInforme('juegos'))}
        <section class="ap-seccion" aria-label="Lo que importa para jugar"><h3 class="ap-h3">Lo que importa para jugar</h3>${htmlBloques(g.tiles)}</section>
        <section class="ap-seccion" aria-label="Lo que se ha comprobado"><h3 class="ap-h3">Lo que se ha comprobado</h3>
          <div class="ap-lista">${g.checks.map((c) => `<div class="ap-fila ap-comprobado${c.tone === 'warn' || c.tone === 'crit' ? ' ap-comprobado--aviso' : ''}">${ico(iconoTono[c.tone] || 'info', `ap-icono-${TONO[c.tone]}`)}<span>${esc(c.label)}</span><span class="ap-comprobado-estado">${esc(c.status)}</span></div>`).join('')}</div></section>
        <section class="ap-seccion" aria-label="Hallazgos"><h3 class="ap-h3">Hallazgos que pueden influir en los juegos</h3>
          <div class="ap-lista">${E.diag.findings.map((f, i) => htmlHallazgo(f, i, i === ab, { prefijo: `${P_ID}-j`, enlaceEspacio: true, arreglos: !st.soloMirar })).join('')}</div></section>
        <section class="ap-seccion" aria-label="Lo que Argilum no puede saber"><h3 class="ap-h3">Lo que Argilum no puede saber</h3>${lista(g.unknown)}</section>
        ${htmlInforme('juegos', !!st.informes.juegos, informeConHora(E.reports.games, r), `${P_ID}-j`)}`;
    }

    function pagEspacio() {
      const intro = 'Mide qué carpetas llenan la unidad de Windows. Puede tardar hasta un minuto y no cambia nada en tu equipo.';
      if (st.ocupado === 'espacio') return cabeza('Espacio', intro) + analizando('Midiendo qué ocupa la unidad de Windows. Argilum solo lee información; puedes cancelar cuando quieras.', true);
      if (!st.espacio) return cabeza('Espacio', intro) + empezar('Ver qué ocupa el disco', 'espacio');
      const r = st.espacio;
      const S = E.space;
      const hallazgos = r.oculto ? S.findingsHidden : S.findings;
      const ab = st.abiertos.espacio;
      const filas = S.parts.map((p, i) => {
        const carpetas = r.oculto ? p.foldersHidden : p.folders;
        const ancho = ((p.gib / S.usedGib) * 100).toFixed(1);
        const nombre = `<span class="ap-parte-nombre"><span>${esc(p.label)}</span>${p.note ? `<span class="ap-parte-nota">${esc(p.note)}</span>` : ''}</span>`;
        const cifras = `<span class="ap-barra"><span style="width:${ancho}%"></span></span><span class="ap-parte-cifra">${esc(p.size)}</span><span class="ap-parte-cuota">${esc(p.share)}</span>`;
        if (!carpetas.length) return `<div class="ap-fila"><div class="ap-fila-estatica ap-parte">${nombre}${cifras}<span class="ap-parte-sin"></span></div></div>`;
        const id = `${P_ID}-p${i}`;
        const abierto = st.parteAbierta === i;
        return `<div class="ap-fila">
          <button type="button" class="ap-fila-boton ap-parte" aria-expanded="${abierto}" aria-controls="${id}" data-accion="parte" data-i="${i}">${nombre}${cifras}${ico('derecha', 'ap-flecha')}</button>
          <div class="ap-plegable${abierto ? ' abierto' : ''}" id="${id}"${abierto ? '' : ' inert'}><div><div class="ap-carpetas" role="list" aria-label="Carpetas que más ocupan">
            ${carpetas.map((c) => `<div class="ap-carpeta" role="listitem"><span>${esc(c.name)}</span><span class="ap-barra"><span style="width:${((c.gib / p.gib) * 100).toFixed(1)}%"></span></span><span class="ap-parte-cifra">${esc(c.size)}</span><span class="ap-parte-cuota">${esc(Math.round((c.gib / p.gib) * 100))} %</span></div>`).join('')}
          </div></div></div></div>`;
      }).join('');
      return `${cabeza('Espacio')}${lineaCuando(r)}
        ${htmlVeredicto(S.verdict.title, r.oculto ? S.subtitleHidden : S.subtitle, S.verdict.tone, botonesInforme('espacio'))}
        <div class="ap-unidad"><span class="ap-barra ap-barra--aviso" role="img" aria-label="${esc(`${S.used}; ${S.free}`)}"><span style="width:${(S.usedFraction * 100).toFixed(1)}%"></span></span>
          <div class="ap-unidad-cifras"><span>${esc(S.used)}</span><span class="libre">${esc(S.free)}</span></div></div>
        <section class="ap-seccion" aria-label="Qué ocupa el espacio"><h3 class="ap-h3">Qué ocupa el espacio <small>· de mayor a menor</small></h3><div class="ap-lista">${filas}</div></section>
        <section class="ap-seccion" aria-label="Hallazgos sobre el espacio"><h3 class="ap-h3">Hallazgos sobre el espacio</h3>
          <div class="ap-lista">${hallazgos.map((f, i) => htmlHallazgo(f, i, i === ab, { prefijo: `${P_ID}-e`, enlaceEspacio: false, arreglos: !st.soloMirar })).join('')}</div></section>
        <section class="ap-seccion" aria-label="No medido"><h3 class="ap-h3">No medido</h3>${lista(S.notMeasured)}</section>
        <section class="ap-seccion" aria-label="Notas"><h3 class="ap-h3">Notas</h3>${lista([...S.notes, r.oculto ? S.noteNamesHidden : S.noteNames])}</section>
        ${htmlInforme('espacio', !!st.informes.espacio, informeConHora(r.oculto ? E.reports.spaceHidden : E.reports.space, r), `${P_ID}-e`)}`;
    }

    function pagComparar() {
      const c = st.comparar;
      const pest = (k, n) => `<button type="button" class="ap-pestana" role="tab" id="${P_ID}-pc-${k}" aria-controls="${P_ID}-pc-panel" aria-selected="${c.pestana === k}" tabindex="${c.pestana === k ? 0 : -1}" data-accion="pestana" data-pestana="${k}">${n}</button>`;
      let cuerpo = '';
      if (c.pestana === 'medidas') {
        cuerpo = htmlMedidas(st.medidas, `${P_ID}-m`);
      } else if (!c.hecho) {
        const fila = (k, et, sub, nombre) => `<div class="ap-fila ap-archivo"><span><strong style="font-weight:600">${et}</strong><br><span class="ap-pequeno">${sub}</span></span>
          <span class="ap-archivo-nombre${c[k] ? ' elegido' : ''}">${c[k] ? esc(nombre) : 'Ningún archivo elegido'}</span>
          <button type="button" class="ap-boton" data-accion="elegir" data-cual="${k}">${ico('documento')}<span>Elegir archivo…</span></button></div>`;
        cuerpo = `<p class="ap-sub">Compara dos diagnósticos guardados en JSON: qué ha cambiado en el equipo y qué hallazgos ya no aparecen, son nuevos o siguen. Solo lee los dos archivos.</p>
          <div class="ap-lista">${fila('antes', 'Antes', 'El informe más antiguo', 'ejemplo-antes.json')}${fila('despues', 'Después', 'El informe más reciente', 'ejemplo-despues.json')}</div>
          <p class="ap-pequeno">Para tener un informe en JSON, haz un diagnóstico, pulsa Guardar informe y elige el tipo JSON. Aquí, «Elegir archivo…» toma uno de los dos informes del equipo de ejemplo.</p>
          <div class="ap-botones"><button type="button" class="ap-boton ap-boton--principal" data-accion="comparar"${c.antes && c.despues ? '' : ' disabled title="Primero elige los dos informes"'}>Comparar</button></div>
          <p class="ap-estado" role="status" data-estado></p>`;
      } else {
        const C = E.compare;
        const antes = new Date(C.beforeUtc);
        const despues = new Date(C.afterUtc);
        cuerpo = `<div class="ap-cuando"><span>Antes: ${esc(fechaHora(antes))} · Después: ${esc(fechaHora(despues))}</span><button type="button" class="ap-boton ap-boton--texto" data-accion="otros-informes">Elegir otros informes</button></div>
          ${htmlVeredicto(C.verdict.title, C.verdict.subtitle, C.verdict.tone, botonesInforme('comparar'))}
          <section class="ap-seccion"><h3 class="ap-h3">Cambios en el equipo <small>· lo que no cambia solo</small></h3>${lista(C.changes)}</section>
          <section class="ap-seccion"><h3 class="ap-h3">Estado en cada momento <small>· varía de un rato a otro</small></h3>${lista(C.momentary)}</section>
          <section class="ap-seccion"><h3 class="ap-h3">Hallazgos</h3>
            ${C.groups.map((gr) => `<div class="ap-seccion"><span class="ap-etiqueta">${esc(gr.title)} (${gr.findings.length})</span>${gr.findings.length ? `<div class="ap-lista">${gr.findings.map(htmlFilaSimple).join('')}</div>` : '<p class="ap-suave">Ninguno.</p>'}</div>`).join('')}
          </section>
          <section class="ap-seccion"><h3 class="ap-h3">Notas</h3>${lista(C.notes)}</section>
          ${htmlInforme('comparar', c.informe, E.reports.compare, `${P_ID}-c`)}`;
      }
      return `${cabeza('Comparar')}
        <div class="ap-pestanas" role="tablist" aria-label="Qué comparar">${pest('informes', 'Informes')}${pest('medidas', 'Medidas')}<span class="ap-pestanas-raya" aria-hidden="true"></span></div>
        <div class="ap-seccion" role="tabpanel" id="${P_ID}-pc-panel" aria-labelledby="${P_ID}-pc-${c.pestana}" style="gap:18px">${cuerpo}</div>`;
    }

    function pagHistorial() {
      const rech = Historial.rechazados;
      const entradas = Historial.entradas.slice().reverse();
      return `${cabeza('Historial', 'Todo lo que Argilum ha hecho con tu permiso, lo que dejaste para más tarde y lo que decidiste no tocar. Se guarda en tu equipo, sin nombres de archivos ni rutas.')}
        <div class="ap-botones"><button type="button" class="ap-boton" data-accion="guardar-historial">${ico('guardar')}<span>Guardar el historial</span></button></div>
        <p class="ap-estado" role="status" data-estado></p>
        <section class="ap-seccion"><h3 class="ap-h3">Lo que decidiste no tocar</h3>
          ${rech.length ? `<p class="ap-pequeno">Argilum no te los propone por su cuenta. Si cambias de idea, pulsa «Proponérmelo otra vez».</p>
            <div class="ap-lista">${rech.map((k) => `<div class="ap-fila ap-no-tocar"><span><span style="font-weight:600">${esc(tituloArreglo(k))}</span><br><span class="ap-pequeno">Por qué: ${esc(ARREGLOS[k].motivo)}</span></span><button type="button" class="ap-boton" data-accion="reconsiderar" data-clave="${esc(k)}">Proponérmelo otra vez</button></div>`).join('')}</div>`
            : '<p class="ap-suave">Nada: Argilum te propondrá todos los arreglos que encuentre.</p>'}
        </section>
        <section class="ap-seccion"><h3 class="ap-h3">Lo que ha pasado</h3>
          ${entradas.length ? `<div class="ap-lista">${entradas.map(htmlEntrada).join('')}</div>`
            : '<p class="ap-vacio">Todavía no hay nada. Cuando respondas a un arreglo (hacerlo, no tocarlo o dejarlo para más tarde), aparecerá aquí.</p>'}
        </section>`;
    }

    function pagAjustes() {
      const tema = (window.ArgilumWeb && window.ArgilumWeb.tema()) || 'auto';
      const radio = (v, n, d) => `<button type="button" class="ap-radio" role="radio" aria-checked="${tema === v}" tabindex="${tema === v ? 0 : -1}" data-accion="tema" data-valor="${v}"><span class="ap-radio-punto" aria-hidden="true"></span><span class="ap-opcion-textos"><span class="ap-opcion-nombre">${n}</span><span class="ap-opcion-ayuda">${d}</span></span></button>`;
      return `${cabeza('Ajustes')}
        <section class="ap-seccion"><h3 class="ap-h3" id="${P_ID}-tema">Tema</h3>
          <div class="ap-radios" role="radiogroup" aria-labelledby="${P_ID}-tema">
            ${radio('auto', 'Automático', 'El mismo que tenga Windows.')}${radio('claro', 'Claro', 'Fondo claro, como la mayoría de programas.')}${radio('oscuro', 'Oscuro', 'Fondo oscuro, más descansado de noche.')}
          </div>
          <p class="ap-pequeno">Se aplica al momento y se recuerda la próxima vez que abras Argilum. En esta web, cambia también la página y lo recuerda este navegador.</p>
        </section>
        <section class="ap-seccion"><h3 class="ap-h3">Solo mirar</h3>
          ${htmlInterruptor('solo-mirar', st.soloMirar, 'Solo mirar', 'Actívalo si prefieres que Argilum no te proponga arreglos: después de cada análisis no saldrá la ventana de permiso y los hallazgos no tendrán el botón «Ver el arreglo». Revisar sigue igual.', P_ID)}
        </section>
        <section class="ap-seccion"><h3 class="ap-h3">Acerca de Argilum</h3>
          <dl class="ap-acerca"><dt>Versión</dt><dd>0.1.0</dd><dt>Qué hace</dt><dd>Revisa tu equipo sin usar internet y solo arregla algo con tu permiso</dd><dt>Qué guarda</dt><dd>Tus ajustes (el tema y Solo mirar) y el historial de arreglos, en tu carpeta de datos locales</dd></dl>
        </section>`;
    }

    function colocarRaya() {
      const raya = pagina.querySelector('.ap-pestanas-raya');
      const sel = pagina.querySelector('.ap-pestana[aria-selected="true"]');
      if (!raya || !sel) return;
      raya.style.width = `${sel.offsetWidth - 24}px`;
      raya.style.transform = `translateX(${sel.offsetLeft + 12}px)`;
    }

    // «Hay otro análisis en marcha» deja de ser verdad en cuanto ese análisis acaba.
    function quitarOcupado() {
      Object.keys(st.estadoPagina).forEach((k) => { if (st.estadoPagina[k] === T.ocupado) delete st.estadoPagina[k]; });
      const lugar = pagina.querySelector('[data-estado]');
      if (lugar && lugar.textContent === T.ocupado) lugar.textContent = '';
    }

    /* Análisis de mentira, con los tiempos de verdad aproximados */
    async function analizar(que) {
      if (st.ocupado) {
        decirEnPagina(T.ocupado);
        return;
      }
      quitarNota();
      st.ocupado = que;
      st.cancelar = false;
      st.progreso = '';
      delete st.estadoPagina[st.pagina];
      const oculto = st.ocultar;
      const inicio = performance.now();
      // El botón pulsado desaparece al pintar: el foco pasa al título, para que el teclado siga dentro de la ventana.
      pintar({ enfocar: pagina.contains(document.activeElement) });
      anunciar(que === 'espacio' ? 'Midiendo qué ocupa la unidad de Windows.' : 'Analizando tu equipo.');
      if (que === 'diag') {
        await espera(2600);
      } else {
        for (const parte of PARTES_EN_ORDEN) {
          if (st.cancelar) break;
          st.progreso = parte;
          const lugar = pagina.querySelector('[data-progreso]');
          if (lugar && st.pagina === 'espacio') lugar.textContent = `Midiendo: ${parte}`;
          await espera(parte === 'Datos de tus aplicaciones' || parte === 'Windows' ? 820 : 300);
        }
      }
      if (st.cancelar) {
        st.ocupado = null;
        st.cancelar = false;
        quitarOcupado();
        const dicho = st.espacio ? T.cancelado : T.canceladoPrimero;
        st.estadoPagina.espacio = dicho;
        if (st.pagina === 'espacio') pintar({ enfocar: pagina.contains(document.activeElement) || document.activeElement === document.body });
        anunciar(dicho);
        return;
      }
      const r = { cuando: new Date(), segundos: segundos(performance.now() - inicio), oculto };
      if (que === 'diag') {
        st.diag = r;
        st.abiertos.diagnostico = 0;
        st.abiertos.juegos = 0;
        st.informes.diag = false;
        st.informes.juegos = false;
      } else {
        st.espacio = r;
        st.abiertos.espacio = 0;
        st.parteAbierta = -1;
        st.informes.espacio = false;
      }
      st.ocupado = null;
      quitarOcupado();
      const visible = (que === 'diag' && (st.pagina === 'diagnostico' || st.pagina === 'juegos')) || (que === 'espacio' && st.pagina === 'espacio');
      if (visible) {
        const foco = document.activeElement;
        pintar({ entra: true, enfocar: !foco || foco === document.body || !ap.contains(foco) ? false : true });
      }
      const v = que === 'diag' ? E.diag.verdict.title : E.space.verdict.title;
      anunciar(`${que === 'diag' ? 'Diagnóstico terminado' : 'Análisis de espacio terminado'}: ${v}.`);
      if (!st.soloMirar) avisarArreglos(que, que === 'diag' ? E.diag.findings : (oculto ? E.space.findingsHidden : E.space.findings));
    }

    /* La cadena de arreglos: uno detrás de otro, empezando por el más importante. */
    function pendientes(hallazgos) {
      const vistos = new Set();
      const cola = [];
      hallazgos.forEach((f) => {
        if (!f.fix || vistos.has(f.fix) || !ARREGLOS[f.fix]) return;
        vistos.add(f.fix);
        if (Historial.rechazado(f.fix)) return;
        cola.push({ clave: f.fix, porque: f.title });
      });
      return cola;
    }
    /* En el programa, la ventana de permiso sale sola al acabar el análisis. En la web, tapaba el
       resultado antes de poder leerlo: aquí lo dice una nota al pie y se abre al pulsarla. */
    function avisarArreglos(que, hallazgos) {
      quitarNota();
      const cola = pendientes(hallazgos);
      if (!cola.length) return;
      st.nota = { que, cola };
      const nota = document.createElement('div');
      nota.className = 'ap-nota-web';
      nota.dataset.nota = '';
      nota.innerHTML = `<p>En tu equipo, ahora Argilum te propondría ${cola.length === 1 ? 'un arreglo' : `${cola.length} arreglos, uno a uno`}, y no haría nada sin tu permiso.</p>
        <button type="button" class="ap-boton" data-accion="ver-permiso">Ver cómo te lo pide</button>`;
      contenido.appendChild(nota);
      colocarNota();
    }
    // Solo acompaña al resultado del que habla.
    function colocarNota() {
      const nota = ap.querySelector('[data-nota]');
      if (nota) nota.hidden = !(st.nota.que === 'espacio' ? st.pagina === 'espacio' : st.pagina === 'diagnostico' || st.pagina === 'juegos');
    }
    function quitarNota() {
      const nota = ap.querySelector('[data-nota]');
      if (nota) nota.remove();
      st.nota = null;
    }
    let focoAntes = null;
    function abrirDialogo(cola, pulsado) {
      focoAntes = document.activeElement;
      // Si se está usando otra parte de la página, la ventana de permiso sale sin quitarle el foco.
      const enOtraParte = !pulsado && focoAntes && focoAntes !== document.body && !ap.contains(focoAntes);
      st.dialogo = { cola, i: 0, fase: 'pregunta', clave: cola[0].clave, porque: cola[0].porque };
      const capa = document.createElement('div');
      capa.className = 'ap-capa';
      capa.dataset.capa = '';
      ap.appendChild(capa);
      lateral.inert = true;
      contenido.inert = true;
      pintarDialogo(!enOtraParte);
    }
    function pintarDialogo(enfocar) {
      const capa = ap.querySelector('[data-capa]');
      const d = st.dialogo;
      if (!capa || !d) return;
      const quedan = d.cola.length - d.i - 1;
      capa.innerHTML = htmlPermiso(d, {
        modal: true,
        idTitulo: `${P_ID}-dlg`,
        cola: d.cola.length > 1 ? (quedan > 0 ? `Arreglo ${d.i + 1} de ${d.cola.length}. Después de este, Argilum te propone ${quedan === 1 ? 'otro' : `otros ${quedan}`}.` : `Arreglo ${d.i + 1} de ${d.cola.length}.`) : ''
      });
      if (enfocar) {
        const t = capa.querySelector('.ap-dialogo-titulo');
        if (t) t.focus({ preventScroll: true });
      }
    }
    function cerrarDialogo() {
      const capa = ap.querySelector('[data-capa]');
      if (capa) capa.remove();
      st.dialogo = null;
      lateral.inert = false;
      contenido.inert = false;
      if (st.pagina === 'historial') pintar();
      if (focoAntes && document.contains(focoAntes) && ap.contains(focoAntes)) focoAntes.focus({ preventScroll: true });
      else { const h = pagina.querySelector('.ap-titulo'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    }
    function siguiente() {
      const d = st.dialogo;
      d.i += 1;
      if (d.i >= d.cola.length) { cerrarDialogo(); return; }
      d.clave = d.cola[d.i].clave;
      d.porque = d.cola[d.i].porque;
      d.fase = 'pregunta';
      pintarDialogo(true);
    }
    function accionDialogo(accion) {
      const d = st.dialogo;
      if (!d) return;
      if (accion === 'p-confirmar') {
        Historial.anotar({ clave: d.clave, lineas: [`Se abrió ${ARREGLOS[d.clave].destino}. Argilum no cambió nada.`], donde: `En ${ARREGLOS[d.clave].destino}.`, deshacer: TXT.sinDeshacerA2 });
        d.fase = 'abierto';
        pintarDialogo(true);
      } else if (accion === 'p-no-tocar') {
        Historial.rechazar(d.clave);
        siguiente();
      } else if (accion === 'p-ahora-no') {
        Historial.aplazar(d.clave);
        cerrarDialogo();
      } else if (accion === 'p-seguir') {
        siguiente();
      }
    }

    /* Al abrir una fila se cierra la que estuviera abierta. Si esa queda por encima, todo lo de
       abajo sube: mientras se mueve, lo pulsado se mantiene en su sitio, bajo el dedo o el ratón. */
    function sujetar(boton) {
      const antes = boton.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
      const fin = performance.now() + 400;
      let soltar = false;
      const suelta = () => { soltar = true; };
      ['wheel', 'touchmove', 'keydown'].forEach((t) => scroll.addEventListener(t, suelta, { once: true, passive: true }));
      const paso = () => {
        if (soltar || !boton.isConnected) return;
        const ahora = boton.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
        if (Math.abs(ahora - antes) > 0.5) scroll.scrollTop += ahora - antes;
        if (performance.now() < fin) requestAnimationFrame(paso);
        else ['wheel', 'touchmove', 'keydown'].forEach((t) => scroll.removeEventListener(t, suelta));
      };
      requestAnimationFrame(paso);
    }

    /* Clics */
    ap.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-accion], [data-pagina]');
      if (!b || !ap.contains(b)) {
        if (estrecha() && !plegada() && !ev.target.closest('.ap-lateral')) { st.plegadaElegida = null; aplicarPlegado(); }
        return;
      }
      if (b.matches('[role="tab"][data-pagina]')) { ir(b.dataset.pagina); return; }
      const a = b.dataset.accion;
      if (estrecha() && !plegada() && !b.closest('.ap-lateral')) { st.plegadaElegida = null; aplicarPlegado(); }
      if (a && a.startsWith('p-')) { accionDialogo(a); return; }
      switch (a) {
        case 'plegar':
          st.plegadaElegida = !plegada();
          aplicarPlegado();
          break;
        case 'accion-inicio': {
          const destino = b.dataset.que;
          const que = destino === 'espacio' ? 'espacio' : 'diag';
          ir(destino, { enfocar: true });
          if (st.ocupado && st.ocupado !== que) decirEnPagina(T.ocupado, destino);
          else if (!st.ocupado) analizar(que);
          break;
        }
        case 'empezar':
          analizar(b.dataset.que === 'espacio' ? 'espacio' : 'diag');
          break;
        case 'otra-vez':
          analizar(st.pagina === 'espacio' ? 'espacio' : 'diag');
          break;
        case 'cancelar':
          st.cancelar = true;
          b.disabled = true;
          { const t = b.parentElement.querySelector('.ap-suave'); if (t) t.textContent = 'Cancelando el análisis'; }
          break;
        case 'ocultar':
          st.ocultar = !st.ocultar;
          b.setAttribute('aria-checked', String(st.ocultar));
          break;
        case 'solo-mirar':
          st.soloMirar = !st.soloMirar;
          if (st.soloMirar) quitarNota();
          b.setAttribute('aria-checked', String(st.soloMirar));
          break;
        case 'hallazgo': {
          const i = Number(b.dataset.i);
          const clave = st.pagina;
          const abrir = b.getAttribute('aria-expanded') !== 'true';
          if (abrir) sujetar(b);
          pagina.querySelectorAll('[data-accion="hallazgo"][aria-expanded="true"]').forEach((o) => { if (o !== b) desplegar(o, false); });
          desplegar(b, abrir);
          st.abiertos[clave] = abrir ? i : -1;
          break;
        }
        case 'parte': {
          const i = Number(b.dataset.i);
          const abrir = b.getAttribute('aria-expanded') !== 'true';
          if (abrir) sujetar(b);
          pagina.querySelectorAll('[data-accion="parte"][aria-expanded="true"]').forEach((o) => { if (o !== b) desplegar(o, false); });
          desplegar(b, abrir);
          st.parteAbierta = abrir ? i : -1;
          break;
        }
        case 'informe': {
          const abrir = b.getAttribute('aria-expanded') !== 'true';
          desplegar(b, abrir);
          b.querySelector('[data-texto]').textContent = abrir ? 'Ocultar el informe completo' : 'Ver informe completo';
          const k = st.pagina === 'diagnostico' ? 'diag' : st.pagina;
          if (st.pagina === 'comparar') {
            if (st.comparar.pestana === 'medidas') st.medidas.informe = abrir;
            else st.comparar.informe = abrir;
          } else st.informes[k] = abrir;
          break;
        }
        case 'copiar':
        case 'guardar': {
          const texto = textoInforme(b.dataset.que);
          const nota = b.closest('.ap-informe-barra') ? b.closest('.ap-informe-barra').querySelector('[data-nota-informe]') : null;
          const lugar = nota || b.closest('.ap-veredicto')?.querySelector('[data-estado]');
          if (a === 'copiar') {
            copiarTexto(texto).then((ok) => { if (lugar) lugar.textContent = ok ? T.copiado : T.noCopiado; });
          } else {
            const ok = descargarTexto(`argilum-ejemplo-${NOMBRES_INFORME[b.dataset.que]}.txt`, texto);
            if (lugar) lugar.textContent = ok ? (EN_MARCO ? T.guardadoMarco : T.guardado) : T.noGuardado;
          }
          break;
        }
        case 'ver-espacio':
          ir('espacio', { enfocar: true });
          if (!st.ocupado) analizar('espacio');
          else if (st.ocupado !== 'espacio') decirEnPagina(T.ocupado, 'espacio');
          break;
        case 'ver-permiso': {
          const cola = st.nota.cola.filter((x) => !Historial.rechazado(x.clave));
          quitarNota();
          if (cola.length) abrirDialogo(cola, true);
          break;
        }
        case 'ver-arreglo':
          abrirDialogo([{ clave: b.dataset.clave, porque: b.dataset.porque }], true);
          break;
        case 'pestana':
          if (st.comparar.pestana !== b.dataset.pestana) {
            st.comparar.pestana = b.dataset.pestana;
            pintar();
            const nueva = pagina.querySelector(`.ap-pestana[data-pestana="${b.dataset.pestana}"]`);
            if (nueva) nueva.focus({ preventScroll: true });
            const panel = pagina.querySelector('[role="tabpanel"]');
            if (panel) panel.classList.add('ap-entra');
          }
          break;
        case 'elegir':
          st.comparar[b.dataset.cual] = true;
          pintar();
          { const otro = pagina.querySelector(st.comparar.antes && st.comparar.despues ? '[data-accion="comparar"]' : `[data-accion="elegir"][data-cual="${b.dataset.cual === 'antes' ? 'despues' : 'antes'}"]`); if (otro) otro.focus({ preventScroll: true }); }
          break;
        case 'comparar':
          st.comparar.hecho = true;
          st.comparar.informe = false;
          pintar({ entra: true, enfocar: true });
          anunciar(`Comparación hecha: ${E.compare.verdict.title}.`);
          break;
        case 'otros-informes':
          st.comparar = { pestana: 'informes', antes: false, despues: false, hecho: false, informe: false };
          pintar({ enfocar: true });
          break;
        case 'tema':
          if (window.ArgilumWeb) window.ArgilumWeb.ponerTema(b.dataset.valor);
          break;
        case 'reconsiderar':
          Historial.reconsiderar(b.dataset.clave);
          break;
        case 'guardar-historial': {
          const ok = descargarTexto('argilum-ejemplo-historial.txt', Historial.texto());
          decirEnPagina(ok ? (EN_MARCO ? T.guardadoMarco : 'Historial guardado.') : T.noGuardado);
          break;
        }
        case 'h-donde':
        case 'h-deshacer':
          ayudaHistorial(pagina, b.dataset.id, a);
          break;
        default: {
          const r = accionMedidas(st.medidas, a, pagina);
          if (r) {
            pintar({ entra: r === true, enfocar: r === true });
            if (r === 'error') {
              const campo = pagina.querySelector('[aria-invalid="true"]');
              if (campo) campo.focus();
            } else if (st.medidas.m) {
              anunciar(veredictoMedida(st.medidas.m).titulo);
            }
          }
        }
      }
    });

    function textoInforme(que) {
      if (que === 'diag') return informeConHora(st.diag.oculto ? E.reports.diagHidden : E.reports.diag, st.diag);
      if (que === 'juegos') return informeConHora(E.reports.games, st.diag);
      if (que === 'espacio') return informeConHora(st.espacio.oculto ? E.reports.spaceHidden : E.reports.space, st.espacio);
      if (que === 'comparar') return E.reports.compare;
      return informeMedidas(st.medidas.m);
    }

    ap.addEventListener('input', (ev) => {
      const c = ev.target.dataset.campo;
      if (c) st.medidas[c] = ev.target.value;
    });

    /* Teclado */
    function cerrarConEscape(ev) {
      ev.preventDefault();
      if (st.dialogo.fase === 'pregunta') accionDialogo('p-ahora-no');
      else if (st.dialogo.fase === 'abierto') siguiente();
    }
    // Con el permiso abierto y el foco en ningún sitio (tras pulsar en el fondo), Escape también lo cierra.
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && st.dialogo && document.activeElement === document.body) cerrarConEscape(ev);
    });
    ap.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && st.dialogo) { cerrarConEscape(ev); return; }
      if (ev.key === 'Tab' && st.dialogo) {
        // Mientras se pide permiso, el tabulador da la vuelta dentro de la ventana de permiso.
        const botones = Array.from(ap.querySelectorAll('[data-capa] button:not([disabled])'));
        const i = botones.indexOf(document.activeElement);
        if (botones.length && (ev.shiftKey ? i <= 0 : i === botones.length - 1)) {
          ev.preventDefault();
          botones[ev.shiftKey ? botones.length - 1 : 0].focus();
        }
        return;
      }
      if (ev.key === 'Escape' && estrecha() && !plegada()) { st.plegadaElegida = null; aplicarPlegado(); ap.querySelector('.ap-plegar').focus(); return; }
      if (ev.key === 'Enter' && ev.target.dataset && ev.target.dataset.campo) {
        ev.preventDefault();
        const b = pagina.querySelector('[data-accion="calcular"]');
        if (b) b.click();
        return;
      }
      const grupo = ev.target.closest('[role="tablist"], [role="radiogroup"]');
      if (!grupo) return;
      const vertical = grupo.getAttribute('aria-orientation') === 'vertical' || grupo.getAttribute('role') === 'radiogroup';
      const items = Array.from(grupo.querySelectorAll('[role="tab"], [role="radio"]'));
      const i = items.indexOf(ev.target);
      if (i < 0) return;
      const atras = vertical ? 'ArrowUp' : 'ArrowLeft';
      const alante = vertical ? 'ArrowDown' : 'ArrowRight';
      let j = -1;
      if (ev.key === alante || (grupo.getAttribute('role') === 'radiogroup' && ev.key === 'ArrowRight')) j = (i + 1) % items.length;
      else if (ev.key === atras || (grupo.getAttribute('role') === 'radiogroup' && ev.key === 'ArrowLeft')) j = (i - 1 + items.length) % items.length;
      else if (ev.key === 'Home') j = 0;
      else if (ev.key === 'End') j = items.length - 1;
      if (j < 0) return;
      ev.preventDefault();
      items[j].click();
      const destino = grupo === nav ? tabs[j] : grupo.querySelectorAll('[role="tab"], [role="radio"]')[j];
      if (destino) destino.focus();
    });

    /* Nombre de la sección al pasar el ratón con la barra plegada */
    const mostrarNombre = (t) => {
      if (!plegada() || !t.dataset.nombre) return;
      avisoNombre.textContent = t.dataset.nombre;
      avisoNombre.style.top = `${t.getBoundingClientRect().top - ap.getBoundingClientRect().top + 9}px`;
      avisoNombre.hidden = false;
    };
    tabs.forEach((t) => {
      t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') mostrarNombre(t); });
      t.addEventListener('focus', () => { if (t.matches(':focus-visible')) mostrarNombre(t); });
      t.addEventListener('pointerleave', () => { avisoNombre.hidden = true; });
      t.addEventListener('pointerdown', () => { avisoNombre.hidden = true; }); // al pulsar ya se ve la sección: el nombre no debe taparla
      t.addEventListener('blur', () => { avisoNombre.hidden = true; });
    });

    /* Tamaño de la ventana y tema */
    if (window.ResizeObserver) {
      let anterior = null;
      new ResizeObserver(() => {
        const e = estrecha();
        if (e !== anterior) { st.plegadaElegida = null; anterior = e; }
        aplicarPlegado();
        moverMarca(false);
        colocarRaya();
      }).observe(raiz);
    }
    document.addEventListener('argilum:tema', () => { if (st.pagina === 'ajustes') { const f = document.activeElement; const v = f && f.dataset ? f.dataset.valor : null; pintar(); if (v) { const b = pagina.querySelector(`[data-valor="${v}"]`); if (b) b.focus({ preventScroll: true }); } } });
    Historial.escuchas.add(() => { if (st.pagina === 'historial' && !st.dialogo) pintar(); });

    aplicarPlegado();
    pintar();
    requestAnimationFrame(() => moverMarca(false));

    // Para los enlaces de la página que abren una sección concreta.
    return {
      abrir(paginaNueva, analisis) {
        ir(paginaNueva);
        if (analisis && !st.ocupado) {
          if (paginaNueva === 'espacio' && !st.espacio) analizar('espacio');
          if ((paginaNueva === 'diagnostico' || paginaNueva === 'juegos') && !st.diag) analizar('diag');
        }
      }
    };
  }

  /* 10. Demostración del arreglo de temporales ----------------------------- */
  function crearDemoPermiso(raiz) {
    const idT = nuevoId('a1');
    let d = null;
    let mensaje = '';
    // Lo que termina solo no se lleva el foco si ya se está en otra parte de la página.
    const aqui = () => { const f = document.activeElement; return !f || f === document.body || raiz.contains(f); };
    function pintar(enfocar) {
      if (!d) {
        raiz.innerHTML = `<div class="ap-lista"><div class="ap-fila ap-hallazgo ap-hallazgo--info"><div class="ap-fila-boton" style="cursor:default;flex-wrap:wrap">
            <span class="ap-chip tono-info">INFORMACIÓN</span><span class="ap-fila-titulo">${esc(A1.porque)}</span><span class="ap-confianza">Confianza alta</span></div>
            <div style="padding:0 16px 14px;display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between">
              <span class="ap-pequeno">Datos: Temporales del usuario: 1,5 GiB en 120 archivos con más de 7 días</span>
              <button type="button" class="ap-boton" data-accion="ver">Ver el arreglo</button></div></div></div>
          <p class="ap-pequeno" role="status" style="margin-top:10px">${esc(mensaje)}</p>`;
        if (enfocar) raiz.querySelector('[data-accion="ver"]').focus({ preventScroll: true });
        return;
      }
      raiz.innerHTML = htmlPermiso(d, { modal: false, idTitulo: idT });
      if (enfocar) {
        const t = raiz.querySelector('.ap-dialogo-titulo');
        if (t) t.focus({ preventScroll: true });
      }
    }
    function pintarCuenta() {
      const barra = raiz.querySelector('[data-barra]');
      const cuenta = raiz.querySelector('[data-cuenta]');
      const pb = raiz.querySelector('[role="progressbar"]');
      if (barra) barra.style.width = `${((100 * d.hechos) / A1.archivos).toFixed(1)}%`;
      if (cuenta) cuenta.textContent = d.hechos ? `${entero(d.hechos)} de ${entero(A1.archivos)} archivos` : 'Empezando';
      if (pb) pb.setAttribute('aria-valuenow', String(d.hechos));
    }
    raiz.addEventListener('click', async (ev) => {
      const b = ev.target.closest('[data-accion]');
      if (!b) return;
      const a = b.dataset.accion;
      if (a === 'ver') {
        mensaje = '';
        d = { clave: 'a1:temporales', porque: A1.porque, fase: 'preparando', hechos: 0 };
        const actual = d;
        pintar(true);
        await espera(1400);
        if (d !== actual || actual.cancelado) return;
        d.fase = 'pregunta';
        pintar(aqui());
      } else if (a === 'p-confirmar') {
        d.fase = 'trabajando';
        pintar(false);
        raiz.querySelector('[data-accion="p-parar"]').focus({ preventScroll: true });
        const actual = d;
        trabajarA1(actual, pintarCuenta, () => { if (d === actual) { anotarA1(actual); pintar(aqui()); } });
      } else if (a === 'p-parar') {
        const actual = d;
        pararA1(actual, (fin) => {
          if (d !== actual) return;
          if (fin) { anotarA1(actual); pintar(aqui()); } else { pintar(false); }
        });
      } else if (a === 'p-no-tocar') {
        Historial.rechazar('a1:temporales');
        d = null;
        mensaje = 'No se ha tocado nada, y Argilum no te lo volverá a proponer por su cuenta. Queda anotado en el historial.';
        pintar(true);
      } else if (a === 'p-ahora-no') {
        Historial.aplazar('a1:temporales');
        d = null;
        mensaje = 'Lo dejas para más tarde: volvería a salir en el próximo análisis. Queda anotado en el historial.';
        pintar(true);
      } else if (a === 'p-papelera') {
        const p = raiz.querySelector('.ap-dialogo-web');
        if (p) { p.textContent = 'Es una demostración: en la web no se abre nada. En tu equipo, este botón abre la papelera de Windows, donde están los archivos.'; p.hidden = false; }
      } else if (a === 'p-seguir') {
        d = null;
        mensaje = '';
        pintar(true);
      }
    });
    raiz.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && d && d.fase === 'pregunta') {
        ev.preventDefault();
        raiz.querySelector('[data-accion="p-ahora-no"]').click();
      }
    });
    const reiniciar = document.querySelector('[data-reiniciar-permiso]');
    if (reiniciar) reiniciar.addEventListener('click', () => { if (d) d.cancelado = true; d = null; mensaje = ''; Historial.vaciar(); pintar(true); });
    pintar(false);
  }

  function crearMiniHistorial(raiz) {
    function pintar() {
      const ult = Historial.entradas.slice(-3).reverse();
      raiz.innerHTML = ult.length
        ? `<div class="ap-lista">${ult.map(htmlEntrada).join('')}</div>`
        : '<p class="ap-vacio">Todavía no hay nada. Cuando respondas a un arreglo (hacerlo, no tocarlo o dejarlo para más tarde), aparecerá aquí.</p>';
    }
    raiz.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-accion]');
      if (b && (b.dataset.accion === 'h-donde' || b.dataset.accion === 'h-deshacer')) ayudaHistorial(raiz, b.dataset.id, b.dataset.accion);
    });
    Historial.escuchas.add(pintar);
    pintar();
  }

  /* 11. Demostración de «Ocultar nombres de programas» -------------------- */
  function extracto(texto, desde, lineas) {
    const l = texto.split('\n');
    const i = l.findIndex((x) => x.startsWith(desde));
    return i < 0 ? [] : l.slice(i, i + lineas);
  }
  function crearDemoOcultar(raiz) {
    const R = E.reports;
    const parte = (diag, espacio) => [
      'PROCESOS',
      ...extracto(diag, '  Más memoria (conjunto de trabajo):', 4),
      '',
      'PROGRAMAS DE INICIO',
      ...(() => { const l = diag.split('\n'); const i = l.findIndex((x) => x.startsWith('  Para todos los usuarios (3):')); const r = [l[i]]; if (l[i + 1] && l[i + 1].startsWith('    ')) r.push(l[i + 1]); return r; })(),
      '',
      'DETALLE DE LAS PARTES GRANDES',
      ...extracto(espacio, '  Datos de tus aplicaciones (99,9 GiB)', 5)
    ].join('\n');
    // En el móvil, la lista de programas de inicio baja a otra línea; las columnas de cifras no se parten.
    const pintado = (t) => escCrudo(t).replace(/^( +Para todos los usuarios.*(?:\n {4}.*)*)\n/m, (_, l) => `<span class="ap-informe-larga">${l.replace(/\n +/g, ' ')}</span>`);
    const visible = parte(R.diag, R.space);
    const oculto = parte(R.diagHidden, R.spaceHidden);
    let activo = false;
    const idN = nuevoId('oc');
    raiz.innerHTML = `${htmlInterruptor('ocultar', false, 'Ocultar nombres de programas', 'Actívalo si vas a enviar el informe a alguien: no aparecerán los nombres de tus programas ni procesos.', idN)}
      <div class="ap-informe" style="margin-top:12px"><div class="ap-informe-barra"><span class="ap-pequeno" data-leyenda aria-live="polite">Trozos del informe del equipo de ejemplo, con los nombres a la vista.</span></div><pre tabindex="0" aria-label="Trozos del informe" data-pre>${pintado(visible)}</pre></div>`;
    const pre = raiz.querySelector('[data-pre]');
    const ley = raiz.querySelector('[data-leyenda]');
    raiz.querySelector('[data-accion="ocultar"]').addEventListener('click', (ev) => {
      activo = !activo;
      ev.currentTarget.setAttribute('aria-checked', String(activo));
      pre.innerHTML = pintado(activo ? oculto : visible);
      ley.textContent = activo
        ? 'Los mismos trozos con el interruptor activado: los nombres se sustituyen y las cifras se mantienen.'
        : 'Trozos del informe del equipo de ejemplo, con los nombres a la vista.';
    });
  }

  /* 12. Calculadora suelta (la pestaña Medidas, fuera de la ventana) ------- */
  function crearCalculadora(raiz) {
    const st = nuevasMedidas();
    const p = nuevoId('calc');
    const anuncio = document.createElement('p');
    anuncio.className = 'oculto-visual';
    anuncio.setAttribute('aria-live', 'polite');
    function pintar(enfocar) {
      raiz.innerHTML = `<div class="ap-seccion" style="gap:16px">${htmlMedidas(st, p)}</div>`;
      raiz.appendChild(anuncio);
      if (enfocar === 'error') {
        const c = raiz.querySelector('[aria-invalid="true"]');
        if (c) c.focus();
      } else if (enfocar) {
        const v = raiz.querySelector('.ap-veredicto-titulo, [data-accion="calcular"]');
        if (v) { v.tabIndex = -1; v.focus({ preventScroll: true }); }
      }
    }
    raiz.addEventListener('input', (ev) => { const c = ev.target.dataset.campo; if (c) st[c] = ev.target.value; });
    raiz.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' && ev.target.dataset.campo) { ev.preventDefault(); raiz.querySelector('[data-accion="calcular"]').click(); }
    });
    raiz.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-accion]');
      if (!b) return;
      const a = b.dataset.accion;
      if (a === 'informe') {
        const abrir = b.getAttribute('aria-expanded') !== 'true';
        desplegar(b, abrir);
        b.querySelector('[data-texto]').textContent = abrir ? 'Ocultar el informe completo' : 'Ver informe completo';
        st.informe = abrir;
        return;
      }
      if (a === 'copiar' || a === 'guardar') {
        const texto = informeMedidas(st.m);
        const nota = b.closest('.ap-informe-barra') ? b.closest('.ap-informe-barra').querySelector('[data-nota-informe]') : b.closest('.ap-veredicto').querySelector('[data-estado]');
        if (a === 'copiar') copiarTexto(texto).then((ok) => { nota.textContent = ok ? T.copiado : T.noCopiado; });
        else nota.textContent = descargarTexto('argilum-ejemplo-medidas.txt', texto) ? (EN_MARCO ? T.guardadoMarco : T.guardado) : T.noGuardado;
        return;
      }
      const r = accionMedidas(st, a, raiz);
      if (r) {
        pintar(r === 'error' ? 'error' : a === 'cambiar-pasadas' ? false : true);
        if (a === 'cambiar-pasadas') { const c = raiz.querySelector('[data-campo="antes"]'); if (c) c.focus(); }
        if (r === true && st.m) anuncio.textContent = veredictoMedida(st.m).titulo;
      }
    });
    pintar(false);
  }

  /* 14. Arranque ----------------------------------------------------------- */
  function arrancar() {
    let ventana = null;
    const v = document.querySelector('[data-ventana]');
    if (v) ventana = crearVentana(v);
    document.querySelectorAll('[data-demo-permiso]').forEach(crearDemoPermiso);
    document.querySelectorAll('[data-mini-historial]').forEach(crearMiniHistorial);
    document.querySelectorAll('[data-demo-ocultar]').forEach(crearDemoOcultar);
    document.querySelectorAll('[data-calculadora]').forEach(crearCalculadora);
    // Enlaces "Verlo en la ventana": abren esa sección y suben hasta la ventana.
    document.addEventListener('click', (ev) => {
      const a = ev.target.closest('[data-abrir-ventana]');
      if (!a || !ventana || !v) return;
      ev.preventDefault();
      const [pag, analisis] = a.dataset.abrirVentana.split(':');
      v.closest('.ventana-figura').scrollIntoView({ behavior: 'smooth', block: 'start' });
      ventana.abrir(pag, analisis === 'analizar');
      const tab = v.querySelector(`[role="tab"][data-pagina="${pag}"]`);
      if (tab) setTimeout(() => tab.focus({ preventScroll: true }), 450);
    });
    // Enlaces desde otras páginas (index.html#ventana-espacio): abren esa sección y la analizan.
    const DESDE_FUERA = { 'ventana-diagnostico': 'diagnostico', 'ventana-espacio': 'espacio', 'ventana-juegos': 'juegos' };
    const abrirDesdeEnlace = () => {
      let ancla = '';
      try { ancla = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* dirección mal escrita, como «#%» */ }
      const pag = DESDE_FUERA[ancla];
      if (!pag || !ventana || !v) return;
      v.closest('.ventana-figura').scrollIntoView({ block: 'start' });
      ventana.abrir(pag, true);
    };
    abrirDesdeEnlace();
    window.addEventListener('hashchange', abrirDesdeEnlace);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
