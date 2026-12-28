/* =========================================================
   Motor de lámina interactiva, reutilizable en cualquier tema:
   Explorar / ¿Dónde está? / ¿Qué es?

   Anatomia.lamina(id, S, intro, orden)
     id     contenedor .uglam (ver el HTML de #ug-l-uri o #nv-l-sis)
     intro  texto de la ficha antes de tocar nada
     orden  opcional: en qué orden se dibujan (lo último queda encima)
   S[n] = [nombre, color, tipo, [x,y] número, [x,y,anclaje] etiqueta, descripción, truco, formas]
   formas: ['f', d] relleno · ['t', d, grosor] tubo · 4.º elemento opcional: otro color
   ========================================================= */
{
const { shuffle } = Anatomia;
Anatomia.lamina = (id, S, intro, order) => {
  const root = document.getElementById(id);
  const svg = root.querySelector('svg'), dyn = svg.querySelector('.ugdyn'),
        info = root.querySelector('.info'), list = root.querySelector('.uglist'),
        seg = root.querySelector('.seg'), lblBox = root.querySelector('.uglbl'), lblWrap = lblBox.closest('label');
  const N = Object.keys(S).map(Number), T = N.length;
  const col = (v, f) => `--c:var(--${f[3] || v[1]})`;
  dyn.innerHTML =
    (order || N).map(n => { const v = S[n]; return `<g class="ugst" data-n="${n}" style="--c:var(--${v[1]})">${
      v[7].map(f => f[0] === 't' ? `<path class="h t" d="${f[1]}" style="stroke-width:${f[2] + 12}px"/>` : `<path class="h" d="${f[1]}"/>`).join('')}${
      v[7].map(f => f[0] === 't' ? `<path class="m t" d="${f[1]}" style="stroke-width:${f[2]}px;${col(v, f)}"/>` : `<path class="m" d="${f[1]}" style="${col(v, f)}"/>`).join('')}</g>`; }).join('') +
    N.map(n => { const v = S[n], [x, y] = v[3], [lx, ly, a] = v[4];
      return `<g class="ugl" data-n="${n}"><line x1="${x}" y1="${y}" x2="${a === 'start' ? lx - 4 : a === 'end' ? lx + 4 : lx}" y2="${ly - 5}"/><text x="${lx}" y="${ly}" text-anchor="${a}">${v[0]}</text></g>`; }).join('') +
    N.map(n => { const v = S[n], [x, y] = v[3];
      return `<g class="ugnum" data-n="${n}" style="--c:var(--${v[1]})" tabindex="0" role="button" aria-label="Número ${n}"><circle cx="${x}" cy="${y}" r="17" fill="transparent"/><circle class="v" cx="${x}" cy="${y}" r="12"/><text x="${x}" y="${y + .5}">${n}</text></g>`; }).join('');

  let mode = 'explore', sel = null, deck = [], cur = null, score = 0, tries = 0, locked = false;
  const seen = new Set();
  const els = n => svg.querySelectorAll(`.ugst[data-n="${n}"],.ugnum[data-n="${n}"]`);
  const clear = () => svg.querySelectorAll('.ugst,.ugnum').forEach(g => g.classList.remove('on', 'ok', 'bad'));
  const mark = (n, c) => els(n).forEach(g => g.classList.add(c));
  const labels = hot => svg.querySelectorAll('.ugl').forEach(l => {
    const h = hot.includes(+l.dataset.n);
    l.classList.toggle('show', h || (mode === 'explore' && lblBox.checked));
    l.classList.toggle('hot', h);
  });
  const chip = n => `<span class="zc"><i style="background:var(--${S[n][1]})"></i><span style="color:var(--${S[n][1]})">${S[n][2]}</span></span>`;
  const renderList = () => {
    list.hidden = mode !== 'explore';
    list.innerHTML = `<div class="grp"><h3>Las ${T} estructuras</h3><div class="chips">${N.map(n =>
      `<button type="button" data-n="${n}" style="--c:var(--${S[n][1]})" class="${n === sel ? 'on' : ''} ${seen.has(n) && n !== sel ? 'done' : ''}"><span class="k">${n}</span>${S[n][0]}</button>`).join('')}</div></div>`;
  };
  const explore = n => {
    sel = n; seen.add(n); clear(); mark(n, 'on'); labels([n]); const v = S[n];
    info.innerHTML = `<div class="rg">${chip(n)}</div><b class="n">${n}. ${v[0]}</b><p>${v[5]}</p><p class="tip"><b>Truco:</b> ${v[6]}</p><div class="row"><button type="button" class="nx sec" data-act="prev">← Anterior</button><button type="button" class="nx" data-act="fwd">Siguiente →</button></div>`;
    renderList();
  };
  const start = () => {
    sel = null; clear(); labels([]);
    info.innerHTML = `<b class="n">Toca una estructura</b><p>${intro}</p><p class="tip">Has visto ${seen.size} de ${T}.</p>`;
    renderList();
  };
  const head = () => `<div class="score">Aciertos: ${score} de ${tries} · quedan ${deck.length + (cur ? 1 : 0)}</div>`;
  const newRound = () => { deck = shuffle(N); score = 0; tries = 0; cur = null; next(); };
  const next = () => {
    locked = false; clear(); labels([]);
    if (!deck.length) {
      cur = null;
      info.innerHTML = `<span class="big">Ronda terminada</span><p>Has acertado ${score} de ${tries} intentos${score === tries ? '. ¡Perfecto!' : '. Los fallados han vuelto a salir al final.'}</p><button type="button" class="nx" data-act="again">Otra ronda</button>`;
      return;
    }
    cur = deck.shift();
    if (mode === 'where') info.innerHTML = head() + `<p style="margin:0">Toca en la lámina:</p><span class="big">${S[cur][0]}</span><p class="tip" style="font-size:14px">${chip(cur)}</p>`;
    else {
      mark(cur, 'on');
      const opts = shuffle([cur, ...shuffle(N.filter(n => n !== cur)).slice(0, 3)]);
      info.innerHTML = head() + `<p style="margin:0">¿Qué estructura está marcada en naranja?</p><div class="opts">${opts.map(n => `<button type="button" data-o="${n}">${S[n][0]}</button>`).join('')}</div>`;
    }
  };
  const answer = n => {
    if (locked || !cur) return;
    locked = true; tries++;
    const good = n === cur;
    if (good) score++; else deck.push(cur);
    clear(); mark(cur, 'ok'); if (!good) mark(n, 'bad'); labels(good ? [cur] : [cur, n]);
    info.querySelectorAll('.opts button').forEach(b => { b.disabled = true; if (+b.dataset.o === cur) b.classList.add('ok'); else if (+b.dataset.o === n) b.classList.add('bad'); });
    const sc = info.querySelector('.score'); if (sc) sc.textContent = `Aciertos: ${score} de ${tries} · quedan ${deck.length}`;
    info.insertAdjacentHTML('beforeend', `<p style="margin-top:10px"><b>${good ? '¡Correcto!' : `No: eso es ${S[n][0].toLowerCase()}.`}</b> ${good ? S[cur][6] : `La respuesta era <b>${S[cur][0]}</b> (en verde). ${S[cur][6]}`}</p><button type="button" class="nx" data-act="next">Siguiente</button>`);
    info.querySelector('[data-act=next]').focus({ preventScroll: true });
  };
  const setMode = m => {
    mode = m;
    seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m));
    lblWrap.hidden = m !== 'explore';
    if (m === 'explore') sel ? explore(sel) : start(); else { renderList(); newRound(); }
  };
  const pick = n => { if (mode === 'explore') explore(n); else if (mode === 'where') answer(n); };
  svg.addEventListener('click', e => { const g = e.target.closest('[data-n]'); if (g && !g.classList.contains('ugl')) pick(+g.dataset.n); });
  svg.addEventListener('keydown', e => { const g = e.target.closest('.ugnum'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(+g.dataset.n); } });
  list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) explore(+b.dataset.n); });
  info.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o) answer(+b.dataset.o);
    else if (b.dataset.act === 'next') next();
    else if (b.dataset.act === 'again') newRound();
    else if (b.dataset.act === 'prev' || b.dataset.act === 'fwd') explore(((sel || 1) - 1 + (b.dataset.act === 'fwd' ? 1 : T - 1)) % T + 1);
  });
  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  lblBox.addEventListener('change', () => labels(sel ? [sel] : []));
  root.querySelector('.ugcol')?.addEventListener('change', e => svg.classList.toggle('nocol', !e.target.checked));
  setMode('explore');
};
}
