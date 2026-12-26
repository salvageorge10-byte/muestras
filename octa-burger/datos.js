/* DATOS DEL NEGOCIO: acá se cambian precios, textos y WhatsApp. */
window.NEGOCIO = {
  nombre: "Octa Burger",
  apellido: "",
  completo: "Octa Burger",
  queVende: "hamburguesas y hamburpizzas en Posadas",
  logo: "img/logo.webp",
  instagram: "octaburger",
  wsp: "5493764578558",
  telefono: "3764 57-8558",
  direccion: "Posadas, Misiones",
  barrio: "",
  mapa: "https://www.google.com/maps/search/?api=1&query=Octa+Burger+Posadas%2C+Misiones",
  horario: {"texto": "Todos los días, 19:30 a 01:30 hs"},
  conPrecios: true,
  colores: {"fondo": "#14120E", "fondo2": "#14120E", "acento": "#FFC91F", "boton": "#FFC91F", "botonHover": "#D1A519", "amarillo": "#FFC91F", "neon": "#FFC91F", "claro": "#FFFFFF"},
  hero: {"foto": "img/hero.webp", "w": 1440, "h": 1051, "nombre": "Hamburguesa", "detalle": ""},
  carta: {"titulo": "La carta", "bajada": "Promos publicadas entre noviembre y diciembre.", "pie": "¿Querés algo que no está acá? Pedilo por WhatsApp."},
  retiro: "el local, te pasamos la dirección por WhatsApp",
  categorias: {"hamburguesas-con-papas": {"nombre": "Hamburguesas con papas", "variante": "Tamaño", "datos": []}, "hamburpizzas": {"nombre": "Hamburpizzas", "variante": "Tamaño", "datos": []}},
  productos: [
    {"id": "2-doble-todo-gratinadas", "nombre": "2 doble todo gratinadas", "cat": "hamburguesas-con-papas", "desc": "Con queso gratinado y aceitunas.", "foto": "img/2-doble-todo-gratinadas.webp", "panel": "#14120E", "corta": "Con queso gratinado y aceitunas", "precio": 13500},
    {"id": "2-completas", "nombre": "2 completas", "cat": "hamburguesas-con-papas", "desc": "Con lechuga y papas.", "foto": "img/2-completas.webp", "panel": "#14120E", "corta": "Con lechuga y papas", "precio": 9600},
    {"id": "2-completas-gratinadas", "nombre": "2 completas gratinadas", "cat": "hamburguesas-con-papas", "desc": "Con papas.", "foto": "img/2-completas-gratinadas.webp", "panel": "#14120E", "corta": "Con papas", "precio": 10800},
    {"id": "2-super-lomos-gratinados", "nombre": "2 súper lomos gratinados", "cat": "hamburguesas-con-papas", "desc": "Con papas.", "foto": "img/2-super-lomos-gratinados.webp", "panel": "#14120E", "corta": "Con papas", "precio": 32000},
    {"id": "hamburpizza-completa", "nombre": "Hamburpizza completa", "cat": "hamburpizzas", "desc": "Jamón, morrón, huevo y papas.", "foto": "img/hamburpizza-completa.webp", "panel": "#14120E", "corta": "Jamón, morrón, huevo y papas", "precio": 24900},
    {"id": "media-hamburpizza-de-bacon", "nombre": "Media hamburpizza de bacon", "cat": "hamburpizzas", "desc": "Con papas.", "foto": "img/media-hamburpizza-de-bacon.webp", "panel": "#14120E", "corta": "Con papas", "precio": 17500},
    {"id": "mitad-carne-mitad-choclo", "nombre": "Mitad carne, mitad choclo", "cat": "hamburpizzas", "desc": "Con nuggets.", "foto": "img/mitad-carne-mitad-choclo.webp", "panel": "#14120E", "corta": "Con nuggets", "precio": 16500},
    {"id": "pizza-mixta-y-6-empanadas", "nombre": "Pizza mixta y 6 empanadas", "cat": "hamburpizzas", "desc": "De pepperoni y salame, con empanadas de carne.", "foto": "img/pizza-mixta-y-6-empanadas.webp", "panel": "#14120E", "corta": "De pepperoni y salame, con empanadas de carne", "precio": 18000},
  ],
};

/* ---- Ayudas (no hace falta tocarlas) ---- */
(() => {
  const N = window.NEGOCIO;
  N.productos.forEach((p) => { if (p.precios) p.precio = Math.min(...Object.values(p.precios)); });
  N.buscar = (id) => N.productos.find((p) => p.id === id);
  N.varianteDe = (p) => (p.precios ? { nombre: N.categorias[p.cat].variante || 'Tamaño', opciones: Object.keys(p.precios) } : p.variante || null);
  N.precioDe = (p, v) => (p.precios ? p.precios[v] || p.precio : p.precio || 0);
  N.precio = (n) => (n ? '$' + Number(n).toLocaleString('es-AR') : '');
  const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  N.card = (p) => {
    const chica = p.foto.replace('.webp', '-sm.webp');
    const clase = ['card', p.recorte && 'card--recorte', p.plato && 'card--plato', p.ancha && 'card--ancha', p.hoy && 'card--hoy'].filter(Boolean).join(' ');
    return `<li class="${clase}">
      <figure${p.panel ? ` style="--panel:${p.panel}"` : ''}><img src="${chica}" srcset="${chica} 560w, ${p.foto} 1000w" sizes="(max-width: 760px) 46vw, 30vw" alt="${esc(p.nombre)}" loading="lazy" decoding="async">${p.tag ? `<span class="card__tag">${esc(p.tag)}</span>` : ''}</figure>
      <h4><a class="card__link" href="producto.html?id=${p.id}">${esc(p.nombre)}</a></h4><p>${esc(p.corta || p.desc)}</p>
      <div class="card__compra"><b>${p.precio ? `${p.precios && Object.keys(p.precios).length > 1 ? '<small>Desde</small> ' : ''}${N.precio(p.precio)}` : 'Consultar'}</b>
      <button class="card__add" type="button" data-agregar="${p.id}" aria-label="Agregar ${esc(p.nombre)} al carrito">Agregar<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div></li>`;
  };
  N.wa = (texto, num) => `https://wa.me/${num || N.wsp}${texto ? '?text=' + encodeURIComponent(texto) : ''}`;
})();
