/* =========================================================
   Test de opción múltiple, reutilizable en cualquier tema.

   En el HTML basta con:
     <div class="wrap quiz" data-quiz="esqueleto"><h2>Ponte a prueba</h2></div>
   y en js/temas/esqueleto.js:
     Anatomia.preguntas.esqueleto = [[pregunta, [opciones], índiceCorrecto, explicación], ...];
   ========================================================= */
{
  const build = root => {
    const Q = Anatomia.preguntas[root.dataset.quiz];
    if (!Q) return;

    root.insertAdjacentHTML('beforeend',
      '<div class="mute qcount" aria-live="polite"></div>' +
      '<div class="qbar" aria-hidden="true"><i class="qfill"></i></div>' +
      '<div class="qbody"></div>');
    const qz = root.querySelector('.qbody'),
          qc = root.querySelector('.qcount'),
          qf = root.querySelector('.qfill');
    let i = 0, score = 0, answered = false;

    const status = () => { qc.textContent = `Pregunta ${i + 1} de ${Q.length} · aciertos: ${score}`; };

    const render = () => {
      answered = false;
      qf.style.width = (i / Q.length * 100) + '%';
      if (i >= Q.length) {
        qc.textContent = 'Terminado';
        qz.innerHTML = `<p class="qp">Has acertado ${score} de ${Q.length}</p>
          <p>${score === Q.length ? 'Perfecto, lo tienes dominado.' : 'Repasa las que fallaste y vuelve a intentarlo.'}</p>
          <button class="qbtn" type="button" data-act="again">Repetir el test</button>`;
        return;
      }
      const [q, opts] = Q[i];
      status();
      qz.innerHTML = `<p class="qp">${q}</p>` +
        opts.map((o, j) => `<button class="opt" type="button" data-j="${j}">${o}</button>`).join('') +
        '<div class="after"></div>';
    };

    qz.addEventListener('click', e => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'again') { i = 0; score = 0; render(); return; }
      if (act === 'next') { i++; render(); qz.querySelector('.qp')?.scrollIntoView({ block: 'nearest' }); return; }

      const b = e.target.closest('.opt');
      if (!b || answered) return;
      answered = true;
      const [, , ok, why] = Q[i], j = +b.dataset.j;
      if (j === ok) score++;
      qz.querySelectorAll('.opt').forEach(o => {
        const k = +o.dataset.j;
        if (k === ok) o.classList.add('ok');
        else if (k === j) o.classList.add('bad');
      });
      qz.querySelector('.after').innerHTML =
        `<div class="exp"><b>${j === ok ? 'Correcto.' : 'No es esa.'}</b> ${why}</div>
         <button class="qbtn" type="button" data-act="next">${i === Q.length - 1 ? 'Ver resultado' : 'Siguiente'}</button>`;
      qz.querySelector('[data-act=next]').focus({ preventScroll: true });
      status();
    });

    render();
  };

  document.querySelectorAll('[data-quiz]').forEach(build);
}
