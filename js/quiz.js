/* =========================================================
   Test de opción múltiple, reutilizable en cualquier tema.

   En el HTML basta con:
     <div class="wrap quiz" data-quiz="esqueleto"><h2>Ponte a prueba</h2></div>
   y en js/temas/esqueleto.js:
     Anatomia.preguntas.esqueleto = [[pregunta, [opciones], índiceCorrecto, explicación], ...];

   Cada ronda:
   - las preguntas salen en orden aleatorio y las opciones se barajan
     (las que empiezan por "Ninguna" o "Todas" se quedan al final);
   - si fallas una, vuelve a salir unas preguntas más tarde hasta que la aciertes;
   - al final puedes repetir todo o solo las que fallaste.
   ========================================================= */
{
  const shuffle = a => {
    a = a.slice();
    for (let k = a.length - 1; k > 0; k--) {
      const r = Math.floor(Math.random() * (k + 1));
      [a[k], a[r]] = [a[r], a[k]];
    }
    return a;
  };
  const pinned = t => /^(ninguna|todas|ambas)\b/i.test(String(t).replace(/<[^>]*>/g, '').trim());
  const GAP = 3; // cuántas preguntas después vuelve a salir una fallada
  const AUTO_MS = 900; // tras un acierto, cuánto se ve el verde antes de pasar sola

  const build = root => {
    const Q = Anatomia.preguntas[root.dataset.quiz];
    if (!Q || !Q.length) return;

    root.insertAdjacentHTML('beforeend',
      '<div class="mute qcount" aria-live="polite"></div>' +
      '<div class="qbar" aria-hidden="true"><i class="qfill"></i></div>' +
      '<div class="qbody"></div>');
    const qz = root.querySelector('.qbody'),
          qc = root.querySelector('.qcount'),
          qf = root.querySelector('.qfill');

    let queue = [], round = [], solved = 0, score = 0, cur = null, answered = false;
    const missed = new Set();

    // Baraja las opciones de una pregunta y devuelve [{t, ok}]
    const optsFor = qi => {
      const [, opts, ok] = Q[qi];
      const all = opts.map((t, j) => ({ t, ok: j === ok }));
      return [...shuffle(all.filter(o => !pinned(o.t))), ...all.filter(o => pinned(o.t))];
    };

    const start = ids => {
      round = shuffle(ids);
      queue = round.slice();
      solved = 0; score = 0; missed.clear();
      render();
    };

    const status = () => {
      qc.textContent = `Quedan ${queue.length} · resueltas ${solved} de ${round.length} · aciertos a la primera: ${score}`;
    };

    const render = () => {
      answered = false;
      qf.style.width = (solved / round.length * 100) + '%';
      if (!queue.length) {
        qc.textContent = 'Terminado';
        const n = round.length;
        qz.innerHTML = `<p class="qp">Has acertado ${score} de ${n} a la primera</p>
          <p>${score === n ? 'Perfecto, lo tienes dominado.' : `Fallaste ${missed.size}: ya te han vuelto a salir hasta acertarlas. Repásalas otra vez para afianzarlas.`}</p>
          ${missed.size ? '<button class="qbtn" type="button" data-act="missed">Repetir solo las falladas</button> ' : ''}
          <button class="qbtn" type="button" data-act="again">Nueva ronda con todas</button>`;
        return;
      }
      cur = { qi: queue[0], opts: optsFor(queue[0]) };
      status();
      qz.innerHTML = (missed.has(cur.qi) ? '<p class="mute" style="margin:0 0 6px">Otra vez esta, que la fallaste antes:</p>' : '') +
        `<p class="qp">${Q[cur.qi][0]}</p>` +
        cur.opts.map((o, j) => `<button class="opt" type="button" data-j="${j}">${o.t}</button>`).join('') +
        '<div class="after"></div>';
    };

    const goNext = () => { render(); qz.querySelector('.qp')?.scrollIntoView({ block: 'nearest' }); };

    qz.addEventListener('click', e => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'again') { start(Q.map((_, k) => k)); return; }
      if (act === 'missed') { start([...missed]); return; }
      if (act === 'next') { goNext(); return; }

      const b = e.target.closest('.opt');
      if (!b || answered) return;
      answered = true;
      const j = +b.dataset.j, ok = cur.opts[j].ok, qi = cur.qi;

      queue.shift();
      if (ok) {
        solved++;
        if (!missed.has(qi)) score++;
      } else {
        missed.add(qi);
        queue.splice(Math.min(GAP, queue.length), 0, qi);
      }

      qz.querySelectorAll('.opt').forEach(o => {
        const k = +o.dataset.j;
        if (cur.opts[k].ok) o.classList.add('ok');
        else if (k === j) o.classList.add('bad');
      });
      qf.style.width = (solved / round.length * 100) + '%';
      status();

      // Acierto: se ve el verde un momento y pasa sola a la siguiente.
      if (ok) {
        qz.querySelector('.after').innerHTML = '<div class="exp"><b>¡Correcto!</b></div>';
        setTimeout(goNext, AUTO_MS);
        return;
      }
      // Fallo: se queda la explicación y hay que pulsar "Siguiente".
      qz.querySelector('.after').innerHTML =
        `<div class="exp"><b>No es esa. Te la vuelvo a preguntar en un rato.</b> ${Q[qi][3]}</div>
         <button class="qbtn" type="button" data-act="next">${queue.length ? 'Siguiente' : 'Ver resultado'}</button>`;
      qz.querySelector('[data-act=next]').focus({ preventScroll: true });
    });

    start(Q.map((_, k) => k));
  };

  document.querySelectorAll('[data-quiz]').forEach(build);
}
