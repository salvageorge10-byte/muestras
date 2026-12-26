/* Hamburguesería · efectos propios: header, burger de la entrada, carta, reseñas y el smash */
(() => {
  const { reduceMotion, finePointer, $, $$ } = window.MK;

  // Header: transparente sobre la entrada, con fondo cuando bajás
  const nav = $('.nav');
  const pintarNav = () => nav.classList.toggle('is-solido', window.scrollY > 40);
  pintarNav();
  window.addEventListener('scroll', pintarNav, { passive: true });

  // Menú del celular
  const boton = $('.nav__menu');
  const menu = $('#menu-movil');
  const abrir = (si) => {
    boton.setAttribute('aria-expanded', si);
    boton.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
    menu.hidden = !si;
    document.body.style.overflow = si ? 'hidden' : '';
  };
  boton.addEventListener('click', () => abrir(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => abrir(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) abrir(false); });

  // ¿Está abierto ahora? (horario de datos.js, hora de Argentina)
  const abierto = $('.hero__abierto');
  const H = window.NEGOCIO.horario;
  if (abierto && H.abre) {
    const ar = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
    const min = ar.getHours() * 60 + ar.getMinutes();
    const aMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
    const si = H.dias.includes(ar.getDay()) && min >= aMin(H.abre) && min <= aMin(H.cierra);
    abierto.classList.toggle('is-abierto', si);
    abierto.lastChild.textContent = si ? `Abierto ahora, hasta las ${H.cierra === '23:59' ? '00:00' : H.cierra}` : (H.dias.includes(ar.getDay()) && min < aMin(H.abre) ? `Hoy abrimos a las ${H.abre}` : H.texto);
  }

  // Burger de la entrada: cae sobre la marca, queda flotando y sigue un poco al mouse
  const burger = $('.hero__burger');
  if (burger && !reduceMotion) {
    gsap.timeline({ delay: 0.35 })
      .from(burger, { y: -120, scale: 0.82, rotation: -8, opacity: 0, duration: 1.1, ease: 'back.out(1.6)' })
      .add(() => gsap.to(burger, { y: -12, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
  }

  // Entrada sin parpadeo: el CSS esconde estos elementos hasta que sus animaciones ya están armadas
  $$('.hero [data-intro], .hero__marca, .hero__burger').forEach((el) => { el.style.visibility = 'visible'; });

  // Carta: el apartado en pantalla se marca en la barra
  const apartados = $$('.apartados a');
  apartados.forEach((a) => {
    const destino = $(a.getAttribute('href'));
    ScrollTrigger.create({
      trigger: destino, start: 'top 45%', end: 'bottom 45%',
      onToggle: (self) => {
        if (!self.isActive) return;
        apartados.forEach((b) => b.classList.toggle('is-activo', b === a));
        const barra = a.parentElement;
        barra.scrollTo({ left: a.offsetLeft - (barra.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
      },
    });
  });

})();
