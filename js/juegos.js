/* =========================================================
   Juegos reutilizables en cualquier tema.

   Anatomia.ordena(pre, P): tocar las piezas en orden.
     P = { camino: { q: pregunta, items: [[nombre, color], …] }, … }
     En el HTML: #<pre>oseg (botones data-p), #<pre>seq, #<pre>pool, #<pre>ostat

   Anatomia.clasifica(id, C, items): ¿a qué grupo pertenece?
     C = { clave: [nombre, color], … }   items = [[texto, clave, explicación], …]
     En el HTML: <div class="clasif" id="…"></div>
     Lo fallado vuelve a salir al final.
   ========================================================= */
{
const { shuffle } = Anatomia;

Anatomia.ordena = (pre, P) => {
  const $ = s => document.getElementById(pre + s);
  const seq = $('seq'), pool = $('pool'), st = $('ostat'), seg = $('oseg');
  let k = Object.keys(P)[0], pos = 0, errs = 0;
  const reset = () => {
    const S = P[k].items; pos = 0; errs = 0;
    seq.innerHTML = S.map(() => '<li>?</li>').join('');
    pool.innerHTML = shuffle(S.map((_, i) => i)).map(i => `<button type="button" data-i="${i}">${S[i][0]}</button>`).join('');
    st.textContent = P[k].q;
  };
  seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    k = b.dataset.p; seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); reset();
  });
  pool.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'again') { reset(); return; }
    const S = P[k].items, i = +b.dataset.i;
    if (i === pos) {
      const li = seq.children[pos];
      li.textContent = S[i][0]; li.classList.add('f'); li.style.setProperty('--c', `var(--${S[i][1]})`);
      b.remove(); pos++;
      pool.querySelectorAll('.bad').forEach(x => x.classList.remove('bad'));
      st.textContent = `Bien: ${pos} de ${S.length}. ¿Qué viene después?`;
      if (pos === S.length) {
        st.textContent = errs ? `¡Completo! Con ${errs} fallo${errs > 1 ? 's' : ''}. Repite hasta hacerlo sin fallos.` : '¡Perfecto, sin ningún fallo!';
        pool.innerHTML = '<button type="button" data-a="again">Otra vez</button>';
      }
    } else {
      errs++; b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad');
      st.textContent = `No va ahí. Fallos: ${errs}.`;
    }
  });
  reset();
};

Anatomia.clasifica = (id, C, items) => {
  const root = document.getElementById(id);
  let deck = [], cur = null, ok = 0, tries = 0, locked = false;
  const label = k => `<strong style="color:var(--${C[k][1]})">${C[k][0]}</strong>`;
  const stat = () => `Aciertos: ${ok} de ${tries} · quedan ${deck.length + (locked ? 0 : 1)}`;
  const start = () => { deck = shuffle(items); ok = 0; tries = 0; next(); };
  const next = () => {
    locked = false;
    cur = deck.shift();
    if (!cur) {
      root.innerHTML = `<p class="clasif__q">${ok === tries ? '¡Perfecto, sin ningún fallo!' : `Terminado: ${ok} de ${tries} intentos`}</p><button type="button" class="qbtn" data-act="again">Otra ronda</button>`;
      return;
    }
    root.innerHTML = `<p class="mute clasif__s">${stat()}</p><p class="clasif__q">${cur[0]}</p>
      <div class="clasif__o">${Object.keys(C).map(k => `<button type="button" data-k="${k}" style="--c:var(--${C[k][1]})">${C[k][0]}</button>`).join('')}</div>
      <div class="clasif__r" aria-live="polite"></div>`;
  };
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act) { b.dataset.act === 'again' ? start() : next(); return; }
    if (locked) return;
    locked = true; tries++;
    const good = b.dataset.k === cur[1];
    if (good) ok++; else deck.push(cur);
    root.querySelectorAll('[data-k]').forEach(x => {
      x.disabled = true;
      x.classList.add(x.dataset.k === cur[1] ? 'ok' : x === b ? 'bad' : 'off');
    });
    root.querySelector('.clasif__s').textContent = stat();
    root.querySelector('.clasif__r').innerHTML = `<p>${good ? '¡Correcto!' : 'No:'} ${label(cur[1])}. ${cur[2]}</p><button type="button" class="qbtn" data-act="next">Siguiente</button>`;
    root.querySelector('[data-act]').focus({ preventScroll: true });
  });
  start();
};
}
