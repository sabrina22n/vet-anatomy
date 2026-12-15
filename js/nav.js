/* =========================================================
   Navegación entre temas (pestañas).

   Los temas salen del propio menú: cada <a class="tab" href="#id">
   muestra el panel <div class="panel" id="p-id">. Para añadir un
   tema nuevo basta con añadir su enlace y su panel en index.html.

   - Recuerda el último tema abierto (localStorage).
   - Un enlace a una sección interna (#huesos) abre su tema y baja hasta ella.
   - Añade al final de cada tema los botones Anterior / Siguiente.
   - Flechas ← → / Inicio / Fin para moverse por el menú con teclado.
   - Emite el evento "tema" en document al cambiar de pestaña.
   ========================================================= */
{
  const nav = document.querySelector('.tabs'),
        list = nav.querySelector('.tabs__list'),
        header = document.querySelector('.top'),
        KEY = 'anatomia:tema',
        SITE = 'Anatomía veterinaria';

  const temas = [...nav.querySelectorAll('.tab')].map((link, i) => {
    const id = link.hash.slice(1);
    return {
      id, link, n: i + 1,
      name: link.querySelector('.tab__long').textContent,
      panel: document.getElementById('p-' + id),
    };
  });

  /* ---------- Anterior / Siguiente al final de cada tema ---------- */
  const pagerLink = (t, dir) => t
    ? `<a class="pager__link pager__link--${dir}" href="#${t.id}">
         <small>${dir === 'prev' ? '← Tema anterior' : 'Tema siguiente →'}</small>
         <span>${t.n}. ${t.name}</span></a>`
    : '<span></span>';
  temas.forEach((t, i) => {
    t.panel.insertAdjacentHTML('beforeend',
      `<nav class="pager" aria-label="Cambiar de tema"><div class="wrap pager__in">
        ${pagerLink(temas[i - 1], 'prev')}
        <span class="pager__pos">Tema ${t.n} de ${temas.length}</span>
        ${pagerLink(temas[i + 1], 'next')}
      </div></nav>`);
    const h2 = t.panel.querySelector('h2');
    if (h2) h2.tabIndex = -1;   /* para poder llevar el foco al título al cambiar de tema */
  });

  /* ---------- Sombra lateral cuando el menú se desplaza (móvil) ---------- */
  const fades = () => {
    const max = list.scrollWidth - list.clientWidth;
    nav.classList.toggle('tabs--more-left', list.scrollLeft > 4);
    nav.classList.toggle('tabs--more-right', max - list.scrollLeft > 4);
  };
  list.addEventListener('scroll', fades, { passive: true });
  addEventListener('resize', fades);

  /* ---------- Mostrar un tema ---------- */
  const find = hash => {
    const t = temas.find(t => t.id === hash);
    if (t) return { t };
    const el = hash ? document.getElementById(hash) : null,
          panel = el?.closest('.panel');
    const owner = panel && temas.find(t => t.panel === panel);
    return owner ? { t: owner, el } : null;
  };

  const show = (t, { scroll = false, focus = false, target = null } = {}) => {
    temas.forEach(x => {
      x.panel.hidden = x !== t;
      if (x === t) x.link.setAttribute('aria-current', 'page');
      else x.link.removeAttribute('aria-current');
    });
    document.title = `${t.name} · ${SITE}`;
    try { localStorage.setItem(KEY, t.id); } catch { /* modo privado */ }

    /* centra la pestaña activa si el menú se desplaza en horizontal */
    if (list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: t.link.offsetLeft - (list.clientWidth - t.link.offsetWidth) / 2 });
    }
    fades();

    if (target) target.scrollIntoView({ behavior: 'instant' });
    else if (scroll && scrollY > header.offsetHeight) scrollTo({ top: header.offsetHeight, behavior: 'instant' });
    if (focus) t.panel.querySelector('h2')?.focus({ preventScroll: true });

    document.dispatchEvent(new CustomEvent('tema', { detail: t.id }));
  };

  addEventListener('hashchange', () => {
    const r = find(location.hash.slice(1));
    if (r) show(r.t, { scroll: !r.el, focus: !r.el, target: r.el });
  });

  /* ---------- Teclado dentro del menú ---------- */
  list.addEventListener('keydown', e => {
    const i = temas.findIndex(t => t.link === document.activeElement);
    if (i < 0) return;
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: temas.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    temas[(to + temas.length) % temas.length].link.focus();
  });

  /* ---------- Inicio: tema de la URL, el último abierto o el primero ---------- */
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* modo privado */ }
  const start = find(location.hash.slice(1)) || find(saved) || { t: temas[0] };
  show(start.t, { target: start.el });
}
