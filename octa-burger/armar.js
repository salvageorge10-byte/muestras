/* Arma la página con los datos de datos.js. Corre antes que las animaciones (motion-kit, main). */
(() => {
  const N = window.NEGOCIO;
  const C = N.colores;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const chica = (f) => f.replace(/\.webp$/, '-sm.webp');
  const flecha = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>';
  const mas = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  // Colores: variables del CSS y fondos de cada sección
  const raiz = document.documentElement.style;
  [['--noche', C.fondo], ['--noche-2', C.fondo2], ['--naranja', C.acento], ['--naranja-texto', C.boton], ['--naranja-btn', C.boton],
    ['--naranja-hover', C.botonHover], ['--amarillo', C.amarillo], ['--rosa', C.neon], ['--rosa-texto', C.boton], ['--blanco', C.claro]]
    .forEach(([k, v]) => v && raiz.setProperty(k, v));
  $('meta[name="theme-color"]').content = C.fondo;

  // Textos simples: data-n="clave" o "clave.subclave"
  const extra = { direccionCompleta: [N.direccion, N.barrio].filter(Boolean).join(', '), horario: N.horario.texto };
  const valor = (k) => (k in extra ? extra[k] : k.split('.').reduce((o, p) => (o == null ? o : o[p]), N));
  $$('[data-n]').forEach((el) => {
    const v = valor(el.dataset.n);
    if (el.tagName === 'IMG') el.src = v; else el.textContent = v ?? '';
  });
  $$('[data-n-href]').forEach((el) => { el.href = valor(el.dataset.nHref); });

  // WhatsApp
  const msj = { pedido: `Hola, ${N.nombre}. Quiero hacer un pedido.`, consulta: `Hola, ${N.nombre}. Quería hacerles una consulta sobre la carta.` };
  $$('[data-wa]').forEach((a) => { a.href = N.wa(msj[a.dataset.wa] || ''); });

  // Título y descripción
  const nombreLargo = N.completo;
  document.title = `${nombreLargo}, ${N.queVende}`;
  const desc = `${N.queVende}. ${[N.direccion, N.barrio].filter(Boolean).join(', ')}. ${N.conPrecios ? 'Mirá la carta con precios' : 'Mirá la carta'} y pedí por WhatsApp.`;
  $('meta[name="description"]').content = desc;
  $('meta[property="og:title"]').content = `${nombreLargo} · ${N.frase}`;
  $('meta[property="og:description"]').content = desc;
  $('link[rel="icon"]').href = N.logo;
  $('.nav__marca').setAttribute('aria-label', `${nombreLargo}, inicio`);
  $('.pie__datos img').alt = `Logo de ${nombreLargo}`;
  $('.wsp').setAttribute('aria-label', `Escribir a ${N.nombre} por WhatsApp`);
  const ig = $('.pie__ig');
  if (N.instagram) { ig.href = `https://www.instagram.com/${N.instagram}/`; ig.textContent = '@' + N.instagram; } else ig.remove();
  if (!N.frase2) $$('[data-n="frase2"]').forEach((e) => e.remove());

  // Portada
  const h = $('.hero__burger');
  h.src = N.hero.foto; h.srcset = `${chica(N.hero.foto)} 560w, ${N.hero.foto} ${N.hero.w}w`; h.sizes = '(max-width: 760px) 100vw, 50vw';
  h.width = N.hero.w; h.height = N.hero.h; h.alt = `${N.hero.nombre} de ${N.nombre}`;

  // Cinta con los nombres de la carta (dos vueltas para el loop)
  const nombres = N.productos.filter((p) => p.cat === Object.keys(N.categorias)[0]).map((p) => `<span>${esc(p.nombre)}</span>`).join('');
  if ($('.cinta')) $('.cinta .mk-marquee-inner').innerHTML = nombres + nombres;

  // Carta: cada categoría en cards con foto (la card se arma en datos.js, N.card)
  const cats = Object.entries(N.categorias).map(([id, c]) => ({ id, ...c, items: N.productos.filter((p) => p.cat === id) }));
  const enCarta = cats.filter((c) => !c.aparte);
  $('.apartados').innerHTML = enCarta.map((c, i) => `<a href="#c-${c.id}"${i ? '' : ' class="is-activo"'}>${esc(c.nombre)}</a>`).join('');
  $('.carta__apartados').innerHTML = enCarta.map((c) => `
    <div class="apartado apartado--${c.forma || 'simple'}" id="c-${c.id}" style="--cols:${c.cols || 3}">
      <div class="apartado__cabeza"><h3>${esc(c.nombre)}</h3>${c.bajada ? `<p>${esc(c.bajada)}</p>` : ''}</div>
      <ul class="cards f${c.items.length}">${c.items.map(N.card).join('')}</ul>
    </div>`).join('');
  // Categorías que viven en su propia sección (promos, especiales)
  $$('[data-filas]').forEach((ul) => { ul.innerHTML = N.productos.filter((p) => p.cat === ul.dataset.filas).map(N.card).join(''); });
  // Especiales por día: se marca la de hoy
  const dias = $('[data-dias]');
  if (dias) {
    const hoy = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })).getDay();
    dias.innerHTML = N.productos.filter((p) => p.dia !== undefined).map((p) => N.card(p.dia === hoy ? { ...p, tag: `${p.tag}, hoy`, hoy: true } : p)).join('');
  }

  // Datos estructurados para Google
  const ld = { '@context': 'https://schema.org', '@type': 'Restaurant', name: nombreLargo, servesCuisine: 'Hamburguesas', telephone: '+' + N.wsp,
    address: { '@type': 'PostalAddress', streetAddress: N.direccion, addressLocality: N.barrio, addressCountry: 'AR' } };
  if (N.instagram) ld.sameAs = [`https://www.instagram.com/${N.instagram}/`];
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
})();
