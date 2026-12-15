/* =========================================================
   Modo repaso: tapa las palabras clave (<b> dentro de .cz)
   de la pestaña visible. Se destapan una a una al tocarlas.
   Para que un bloque participe, basta con darle la clase .cz.
   ========================================================= */
{
  const cb = document.getElementById('rc'),
        cnt = document.getElementById('rccnt'),
        re = document.getElementById('rcre');

  const panel = () => document.querySelector('.panel:not([hidden])');
  const keys = () => [...panel().querySelectorAll('.cz b')];

  const count = () => {
    const all = keys(), seen = all.filter(b => b.classList.contains('peek')).length;
    cnt.textContent = cb.checked ? `Destapadas ${seen} de ${all.length}` : 'Tapa las palabras clave';
    re.hidden = !cb.checked;
  };

  const set = on => {
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('recall'));
    document.querySelectorAll('.cz b').forEach(b => { b.classList.remove('peek'); b.removeAttribute('tabindex'); });
    panel().classList.toggle('recall', on);
    if (on) keys().forEach(b => b.setAttribute('tabindex', '0'));
    count();
  };

  const peek = b => {
    if (!b.closest('.panel.recall')) return;
    b.classList.add('peek');
    b.removeAttribute('tabindex');
    count();
  };

  cb.addEventListener('change', () => set(cb.checked));
  re.addEventListener('click', () => set(true));
  document.addEventListener('tema', () => set(cb.checked));   /* lo emite js/nav.js al cambiar de pestaña */
  document.addEventListener('click', e => { const b = e.target.closest('.cz b'); if (b) peek(b); });
  document.addEventListener('keydown', e => {
    const b = e.target.closest('.cz b');
    if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); peek(b); }
  });
  count();
}
