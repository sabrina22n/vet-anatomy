/* =========================================================
   8. Sistema urogenital
   - lamina(): motor de las 4 láminas (urinario, riñón, macho, hembra)
     con Explorar / ¿Dónde está? / ¿Qué es?
   - Ordena los caminos (orina, espermatozoide, hembra)
   - Ciclo estral: tarjetas que iluminan la gráfica de hormonas
   - Gestación semana a semana: Gata / Perra / Las dos
   ========================================================= */
{
const { shuffle } = Anatomia;
const E = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
/* alubia: d = 1 si el hilio mira a la derecha, -1 si mira a la izquierda */
const bean = (cx, cy, w, h, d) => `M${cx} ${cy - h}C${cx - w * 1.35 * d} ${cy - h} ${cx - w * 1.35 * d} ${cy + h} ${cx} ${cy + h}C${cx + w * .85 * d} ${cy + h} ${cx + w * .95 * d} ${cy + h * .42} ${cx + w * .5 * d} ${cy + h * .2}Q${cx + w * .28 * d} ${cy} ${cx + w * .5 * d} ${cy - h * .2}C${cx + w * .95 * d} ${cy - h * .42} ${cx + w * .85 * d} ${cy - h} ${cx} ${cy - h}Z`;

/* ---------- Motor de lámina ----------
   S[n] = [nombre, color, tipo, [x,y] número, [x,y,anclaje] etiqueta, descripción, truco, formas]
   formas: ['f', d] relleno · ['t', d, grosor] tubo · 4.º elemento opcional: otro color */
const lamina = (id, S, intro, order) => {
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

/* ---------- 1. Sistema urinario (vista ventral) ---------- */
lamina('ug-l-uri', {
  1: ["Riñón derecho", "rin", "Órgano urinario · forma la orina", [124, 118], [62, 196, 'middle'],
    "Glándula de consistencia firme con forma de alubia (en perros y gatos). Está contra el techo del abdomen, a un lado de la columna vertebral, en la zona lumbar. Filtra la sangre y forma la orina.",
    "En esta vista ventral (desde abajo) la derecha del animal queda a tu izquierda. Fíjate: el derecho está un poco más craneal.",
    [['f', bean(124, 118, 34, 48, 1)]]],
  2: ["Riñón izquierdo", "rin", "Órgano urinario · forma la orina", [296, 160], [328, 92, 'middle'],
    "El otro riñón, al otro lado de la columna. Los dos mantienen el medio interno: filtran el plasma, reabsorben lo útil y concentran y eliminan los desechos.",
    "Dos riñones, uno a cada lado de la columna, en la zona lumbar.",
    [['f', bean(296, 160, 34, 48, -1)]]],
  3: ["Uréteres", "ure", "Conducto · lleva la orina", [168, 256], [104, 300, 'middle'],
    "Dos conductos, uno por riñón, que llevan la orina desde los riñones hasta la vejiga. Desembocan en ella para que se almacene antes de eliminarla.",
    "URÉTER: hay dos y llegan a la vejiga. URETRA: una sola, la que sale a la calle.",
    [['t', "M142 136 Q160 240 196 330", 5], ['t', "M278 178 Q258 252 226 330", 5]]],
  4: ["Vejiga urinaria", "vej", "Órgano · guarda la orina", [211, 356], [292, 372, 'start'],
    "Órgano de almacenaje distensible. En los carnívoros permanece dentro del abdomen. Llena, toma forma de pera; su cuello queda fijo en la pelvis por la continuidad con la uretra.",
    "Un globo que se llena: cuando se agranda tiene forma de pera.",
    [['f', "M211 318 C248 318 254 358 238 378 Q228 392 219 400 L203 400 Q194 392 184 378 C168 358 174 318 211 318 Z"]]],
  5: ["Uretra", "utr", "Conducto · saca la orina", [211, 425], [262, 430, 'start'],
    "Conducto que comunica la vejiga con el exterior y permite expulsar la orina. En los machos también transporta el semen. Su estructura y longitud varían según la especie y el sexo.",
    "Uretra, con A de afuera: saca la orina al exterior.",
    [['t', "M211 400 L211 446", 7]]],
  6: ["Meato urinario", "mea", "Orificio de salida", [178, 452], [146, 456, 'end'],
    "El orificio por el que la uretra termina en el exterior. En las hembras suele abrirse en la zona vulvar; en los machos, en la punta del pene.",
    "Meato = la puerta de salida de la orina.",
    [['f', E(211, 452, 6, 6)]]],
  7: ["Aorta", "art", "Arteria · trae la sangre", [222, 44], [262, 30, 'start'],
    "La gran arteria que baja junto a la columna. Lleva sangre a los riñones por las arterias renales.",
    "Roja = arteria. Va un poco a la izquierda del animal (a tu derecha en esta vista).",
    [['t', "M222 20 L222 284", 9], ['t', "M222 284 Q246 300 292 314", 5], ['t', "M222 284 Q204 298 166 306", 5]]],
  8: ["Vena cava caudal", "ven", "Vena · se lleva la sangre", [198, 80], [156, 30, 'end'],
    "La gran vena que devuelve al corazón la sangre de la mitad caudal del cuerpo, también la sangre ya filtrada que sale de los riñones.",
    "Azul = vena. Va a la derecha del animal (a tu izquierda en esta vista).",
    [['t', "M198 20 L198 284", 11], ['t', "M198 284 Q178 296 130 304", 6], ['t', "M198 284 Q214 300 256 312", 6]]],
  9: ["Arterias y venas renales", "art", "Vasos del riñón", [250, 150], [318, 236, 'middle'],
    "Cada riñón recibe una arteria renal (de la aorta) que trae la sangre para filtrar y devuelve la sangre limpia por una vena renal (a la vena cava). Entran y salen por el hilio, la muesca de la alubia.",
    "Por el hilio del riñón entran la arteria y salen la vena y el uréter.",
    [['t', "M222 110 L144 110", 4], ['t', "M198 126 L144 126", 5, 'ven'], ['t', "M222 150 L278 150", 4], ['t', "M198 166 L278 166", 5, 'ven']]],
}, 'Es la vista desde abajo (ventral), como la figura 9-1 de tus apuntes. La orina se forma en los <b>riñones</b> y baja por los <b>uréteres</b> hasta la <b>vejiga</b>; sale por la <b>uretra</b>.', [8, 7, 9, 3, 1, 2, 4, 5, 6]);

/* ---------- 2. El riñón por dentro (corte) ---------- */
{
  const C = [205, 180], rad = d => d * Math.PI / 180;
  const at = (deg, r) => [C[0] + r * Math.cos(rad(deg)), C[1] + r * Math.sin(rad(deg))];
  const ANG = [118, 149, 180, 211, 242];
  const pyr = ANG.map(a => { const [bx, by] = at(a, 102), [ax, ay] = at(a, 56), px = -Math.sin(rad(a)) * 18, py = Math.cos(rad(a)) * 18;
    return ['f', `M${(bx + px).toFixed(1)} ${(by + py).toFixed(1)}L${(bx - px).toFixed(1)} ${(by - py).toFixed(1)}L${ax.toFixed(1)} ${ay.toFixed(1)}Z`]; });
  const cal = ANG.map(a => { const [x, y] = at(a, 47); return ['f', E(+x.toFixed(1), +y.toFixed(1), 9, 9)]; });
  lamina('ug-l-rin', {
    1: ["Cápsula renal", "cap", "Envoltura", [69, 77], [16, 22, 'start'],
      "La envoltura fina que recubre todo el riñón por fuera.",
      "Cápsula = la funda que lo envuelve, como la piel de una alubia.",
      [['t', bean(160, 180, 120, 150, 1), 5]]],
    2: ["Corteza", "cor", "Capa externa", [56, 200], [20, 332, 'start'],
      "La capa externa del riñón, justo debajo de la cápsula.",
      "Corteza = la parte de fuera, como la corteza de un árbol.",
      [['f', bean(160, 180, 120, 150, 1)]]],
    3: ["Médula", "med", "Capa interna", [118, 220], [150, 352, 'middle'],
      "La capa interna, más oscura, debajo de la corteza. Está formada por las pirámides renales.",
      "Médula = lo de dentro, como la médula de un hueso.",
      [['f', bean(170, 180, 84, 110, 1)]]],
    4: ["Pirámide renal", "pir", "Dentro de la médula", [184, 268], [226, 346, 'start'],
      "Las zonas en forma de triángulo (cono) de la médula. Su punta mira hacia el centro del riñón y vierte la orina en un cáliz.",
      "Pirámides con la punta hacia dentro: gotean la orina en los cálices.",
      pyr],
    5: ["Cálices", "cal", "Recogen la orina", [162, 150], [232, 40, 'start'],
      "Pequeñas copas que recogen la orina que sale de la punta de cada pirámide y la pasan a la pelvis renal.",
      "Cáliz = copa: recoge lo que gotea la pirámide.",
      cal],
    6: ["Pelvis renal", "pel", "Embudo hacia el uréter", [214, 186], [262, 236, 'start'],
      "El embudo central donde se junta la orina de todos los cálices. Se estrecha y continúa con el uréter.",
      "Pirámide → cáliz → pelvis → uréter: de gota a río.",
      [['f', "M178 148 Q202 134 224 156 L246 178 L240 198 Q206 228 178 214 Q164 182 178 148 Z"]]],
    7: ["Uréter", "ure", "Sale por el hilio", [302, 300], [330, 252, 'start'],
      "Sale de la pelvis renal por el hilio y lleva la orina a la vejiga.",
      "El mismo color amarillo que en la lámina del sistema urinario.",
      [['t', "M238 192 Q300 205 302 262 L302 352", 12]]],
    8: ["Arteria renal", "art", "Trae la sangre", [340, 112], [396, 90, 'end'],
      "Viene de la aorta y trae al riñón la sangre que va a filtrar.",
      "Roja: entra sangre sucia para limpiar.",
      [['t', "M400 110 Q300 114 236 158", 9]]],
    9: ["Vena renal", "ven", "Se lleva la sangre", [346, 150], [396, 186, 'end'],
      "Se lleva la sangre ya filtrada hacia la vena cava caudal.",
      "Azul: sale sangre limpia.",
      [['t', "M400 150 Q312 148 244 172", 11]]],
  }, 'Corte del riñón, como la imagen de tus apuntes. Va de fuera adentro: <b>cápsula</b>, <b>corteza</b> y <b>médula</b> con sus <b>pirámides</b>; la orina pasa a los <b>cálices</b>, a la <b>pelvis renal</b> y al <b>uréter</b>.', [2, 3, 4, 5, 8, 9, 6, 7, 1]);
}

/* ---------- 3. Aparato reproductor del macho (perro, de perfil) ---------- */
lamina('ug-l-mac', {
  1: ["Riñón", "rin", "Órgano urinario", [80, 74], [80, 126, 'middle'],
    "El riñón derecho (n.º 1 de la Figura 5-1). Forma la orina.",
    "Machos y hembras comparten la parte urinaria; en el macho la uretra sirve para las dos cosas.",
    [['f', E(80, 74, 30, 19)]]],
  2: ["Uréter", "ure", "Lleva la orina", [177, 90], [150, 52, 'middle'],
    "Lleva la orina del riñón a la vejiga.",
    "URÉTER llega a la vejiga; URETRA sale a la calle.",
    [['t', "M104 78 Q186 84 232 114", 4]]],
  3: ["Vejiga", "vej", "Guarda la orina", [226, 150], [270, 56, 'middle'],
    "Guarda la orina. Su cuello continúa con la uretra.",
    "Un globo en forma de pera, con el cuello hacia la pelvis.",
    [['f', "M190 150 Q192 112 234 112 Q268 116 284 142 L300 150 L284 160 Q264 186 232 186 Q192 186 190 150 Z"]]],
  4: ["Próstata", "pro", "Glándula sexual", [320, 152], [344, 110, 'middle'],
    "Glándula que rodea la uretra justo detrás del cuello de la vejiga (n.º 9 de la Figura 5-1). Allí desembocan los conductos deferentes.",
    "Está pegada a la vejiga, abrazando la uretra.",
    [['f', E(320, 152, 18, 15)]]],
  5: ["Uretra", "utr", "Orina y semen", [410, 196], [462, 150, 'middle'],
    "En el macho lleva la orina y también el semen durante la reproducción. Pasa por la pelvis, se curva y recorre el pene hasta su punta (meato urinario).",
    "En el macho, la uretra es un camino compartido: orina y semen.",
    [['t', "M300 150 L372 156 Q412 160 410 200 Q406 226 372 232", 5]]],
  6: ["Testículo", "tes", "Gónada · produce", [410, 302], [474, 338, 'middle'],
    "Gónada masculina: produce los espermatozoides y hormonas sexuales como la testosterona. Está en el escroto, fuera del abdomen, para tener la temperatura adecuada.",
    "TEDU, todos en dirección a la uretra: Testículo, Epidídimo, Deferente, Uretra.",
    [['f', E(410, 296, 20, 16)]]],
  7: ["Epidídimo", "epi", "Madura y almacena", [409, 270], [478, 244, 'middle'],
    "Conducto enrollado sobre el testículo, donde los espermatozoides maduran y se almacenan. Tiene cabeza, cuerpo y cola. Desde allí pasan al conducto deferente.",
    "Epi = encima: va encima del testículo.",
    [['t', "M390 282 Q408 262 430 276 Q440 294 424 306", 6]]],
  8: ["Conducto deferente", "def", "Transporta", [178, 150], [96, 214, 'middle'],
    "Tubo que lleva los espermatozoides desde el epidídimo hasta la uretra. Participa en la eyaculación.",
    "Deferente = el que lleva (de-ferre, llevar).",
    [['t', "M392 282 C350 252 290 226 240 208 Q176 196 178 140 Q182 98 236 96 Q292 98 314 138", 3.5]]],
  9: ["Escroto", "esc", "Protege y enfría", [442, 296], [488, 300, 'middle'],
    "Bolsa de piel entre los muslos que contiene los testículos. Los protege y los mantiene más fríos que el cuerpo para favorecer la espermatogénesis. En el gato es más compacto y menos colgante.",
    "El escroto es la nevera de los espermatozoides.",
    [['t', E(410, 296, 32, 27), 4]]],
  10: ["Pene", "pen", "Órgano copulador", [340, 238], [346, 292, 'middle'],
    "Órgano copulador. También forma parte del sistema urinario porque lo recorre la uretra.",
    "Perro: hueso peneano y bulbo del glande. Gato: espículas.",
    [['t', "M372 232 Q300 244 190 258", 13]]],
  11: ["Hueso peneano", "hue", "Solo en el perro", [232, 254], [206, 302, 'middle'],
    "Hueso dentro del pene del perro (n.º 14 de la Figura 5-1).",
    "El perro tiene un hueso en el pene; el gato no.",
    [['t', "M284 247 L206 257", 5]]],
  12: ["Bulbo del glande", "bul", "Se hincha en la cópula", [300, 246], [314, 204, 'middle'],
    "Zona del glande que se llena de sangre y crece mucho en la cópula: macho y hembra quedan unidos varios minutos para que el semen se mantenga dentro. Es natural: no hay que separarlos a la fuerza.",
    "El bulbo hace de tapón: por eso los perros se quedan pegados.",
    [['f', E(300, 245, 20, 12)]]],
  13: ["Prepucio", "pre", "Funda del pene", [180, 262], [106, 300, 'middle'],
    "Pliegue de piel que envuelve y protege el pene. Dentro queda la cavidad prepucial.",
    "Prepucio = la funda.",
    [['t', "M300 250 Q230 258 168 264", 26]]],
}, 'Perro de perfil, mirando a la izquierda, como la Figura 5-1 de tus apuntes. Sigue el camino de los espermatozoides: <b>testículo → epidídimo → conducto deferente → uretra</b>.', [13, 1, 2, 3, 8, 4, 5, 10, 11, 12, 9, 6, 7]);

/* ---------- 4. Aparato reproductor de la hembra (vista dorsal) ---------- */
lamina('ug-l-hem', {
  1: ["Ovarios", "ova", "Gónada · produce", [70, 52], [70, 18, 'middle'],
    "Gónadas femeninas: producen los óvulos y hormonas sexuales (estrógenos y progesterona). Son elipsoidales, sólidos e irregulares en la superficie por los folículos y cuerpos lúteos. Están en la parte dorsal del abdomen, cerca de la punta de los cuernos.",
    "Ovario = de ovum, huevo: aquí se hacen los óvulos.",
    [['f', E(70, 52, 19, 14)], ['f', E(350, 52, 19, 14)]]],
  2: ["Trompas uterinas", "tro", "Conducen", [112, 66], [150, 40, 'start'],
    "Llevan los óvulos desde los ovarios hasta el útero. También conducen el esperma en su ascenso hasta la fecundación. (También se llaman salpinx.)",
    "Una trompa = un tubo: el óvulo baja y el esperma sube.",
    [['t', "M88 58 Q112 38 104 66 Q96 88 114 94", 4], ['t', "M332 58 Q308 38 316 66 Q324 88 306 94", 4]]],
  3: ["Cuernos uterinos", "cue", "Útero bicorne", [140, 180], [86, 220, 'middle'],
    "Los dos brazos largos del útero. En la perra y la gata el útero es bicorne: los embriones se implantan a lo largo de los cuernos.",
    "Bicorne = dos cuernos, como una Y.",
    [['t', "M114 94 Q118 200 198 262", 18], ['t', "M306 94 Q302 200 222 262", 18]]],
  4: ["Cuerpo del útero", "cut", "Aloja la gestación", [210, 282], [276, 270, 'start'],
    "Órgano muscular donde se desarrolla el embrión y se produce la gestación. Su forma y tamaño varían según la especie.",
    "Los cuernos se juntan en el cuerpo: el tronco de la Y.",
    [['t', "M210 252 L210 300", 40]]],
  5: ["Cérvix", "cer", "Cuello del útero", [210, 310], [276, 312, 'start'],
    "El cuello del útero, con el canal cervical. Separa el útero de la vagina. En la piometra abierta está algo dilatado; en la cerrada, cerrado.",
    "Cérvix = cuello: la puerta del útero.",
    [['t', "M210 302 L210 318", 30]]],
  6: ["Vagina", "vag", "Conducto", [210, 350], [276, 350, 'start'],
    "Conducto que conecta el útero con el exterior. Permite la copulación y la salida en el parto.",
    "Tres V de dentro a fuera: Vagina, Vestíbulo, Vulva.",
    [['t', "M210 318 L210 384", 24]]],
  7: ["Orificio uretral", "utr", "Aquí sale la uretra", [150, 344], [100, 320, 'middle'],
    "El orificio externo de la uretra, que trae la orina desde la vejiga. Marca el inicio del vestíbulo.",
    "Desde aquí hacia fuera, orina y aparato reproductor comparten camino.",
    [['t', "M140 300 Q176 362 204 388", 5]]],
  8: ["Vestíbulo", "ves", "Reproductor y urinario", [210, 400], [276, 400, 'start'],
    "Va desde el orificio uretral hasta la vulva. Combina funciones reproductoras y urinarias.",
    "Vestíbulo = la entrada de la casa, que usan dos inquilinos.",
    [['t', "M210 386 L210 412", 30]]],
  9: ["Vulva", "vul", "Parte externa", [168, 428], [120, 436, 'end'],
    "La parte externa del aparato reproductor, visible desde fuera. Protege la entrada de la vagina. Tiene el clítoris en su fosa.",
    "La única parte que se ve desde fuera.",
    [['f', "M210 410 Q236 414 234 430 Q228 446 210 448 Q192 446 186 430 Q184 414 210 410 Z"]]],
}, 'Vista dorsal, como el esquema en Y de tus apuntes. De dentro a fuera: <b>ovario → trompa → cuerno → cuerpo → cérvix → vagina → vestíbulo → vulva</b>.');

/* ---------- Ordena los caminos ---------- */
{
  const P = {
    orina: { q: '¿Dónde se forma la orina?', items: [["Riñón", "rin"], ["Uréter", "ure"], ["Vejiga", "vej"], ["Uretra", "utr"], ["Meato urinario", "mea"]] },
    esperma: { q: '¿Dónde se producen los espermatozoides?', items: [["Testículo", "tes"], ["Epidídimo", "epi"], ["Conducto deferente", "def"], ["Uretra", "utr"], ["Pene", "pen"]] },
    hembra: { q: '¿Dónde se produce el óvulo?', items: [["Ovario", "ova"], ["Trompa uterina", "tro"], ["Cuerno uterino", "cue"], ["Cuerpo del útero", "cut"], ["Cérvix", "cer"], ["Vagina", "vag"], ["Vestíbulo", "ves"], ["Vulva", "vul"]] },
  };
  const seq = document.getElementById('ugseq'), pool = document.getElementById('ugpool'), st = document.getElementById('ugostat'), seg = document.getElementById('ugoseg');
  let k = 'orina', pos = 0, errs = 0;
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
}

/* ---------- Ciclo estral: la tarjeta ilumina su fase en la gráfica ---------- */
{
  const cards = document.getElementById('ugfases'), chart = document.getElementById('ughorm');
  const hi = f => {
    chart.classList.toggle('pick', !!f);
    chart.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x.dataset.f === f));
    cards.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
  };
  cards.addEventListener('click', e => { const b = e.target.closest('button'); if (b) hi(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.f); });
  chart.addEventListener('click', e => { const g = e.target.closest('[data-f]'); if (g) hi(g.classList.contains('on') ? null : g.dataset.f); });
}

/* ---------- Gestación semana a semana ---------- */
{
  /* [semana, días gata, texto gata, días perra, texto perra] */
  const W = [
    [0, '', '', 'Monta',
      'La monta dura <b>15–25 minutos</b> como máximo. Se quedan <b>pegados</b> (el bulbo del glande) hasta la última eyaculación. El semen <b>espera a la ovulación</b> para fecundar los óvulos.'],
    [1, '0–7', 'Unos <b>5–6 días</b> tras la fecundación, los embriones <b>llegan al útero</b>.',
      '0–7', 'Los óvulos fecundados empiezan a <b>dividirse</b>. <b>Ningún síntoma</b> todavía.'],
    [2, '8–14', 'Día 8: se llaman <b>blastocistos</b>. Circulan entre los dos cuernos y se <b>reparten por igual</b>. Puede seguir con señales de celo. Días <b>12–13</b>: se <b>implantan</b> en los cuernos.',
      '8–14', 'Las células siguen dividiéndose. <b>Sin cambios notables</b>, como mucho leves cambios de comportamiento.'],
    [3, '15–21', 'Los <b>corazones</b> de los embriones empiezan a <b>latir</b>.',
      '15–21', 'Se <b>implantan</b> en el útero: abultamientos de <b>0,8–1 cm</b>. Ya se puede hacer un <b>análisis de sangre</b> para ver la salud de la madre.'],
    [4, '22–28', 'Algunas tienen <b>náuseas</b> (cambios hormonales). Desde el día <b>28</b> ya son <b>fetos</b>. Suben la <b>prolactina</b> y la <b>relaxina</b> (ablanda la pelvis; un <b>test</b> la mide para confirmar la gestación). Empiezan los <b>cambios físicos</b>: vientre abultado y pezones más grandes y <b>rosas</b>.',
      '22–28', 'Embriones de <b>2–3 cm</b>, ya con <b>columna vertebral</b>. Se empieza a <b>notar la panza</b> y se puede hacer la <b>palpación</b>. Mamas más grandes y descargas vaginales.'],
    [5, '29–35', 'Hacia el día 33 miden <b>4–5 cm</b> y pesan <b>4–7 g</b>. Las mamas pueden crecer y cambiar de color, por la <b>progesterona</b>.',
      '29–35', 'Miden unos <b>5 cm</b> y crecen mucho más rápido. Cuidar la <b>alimentación</b> y hacer la <b>primera ecografía</b>. Hacia el día <b>35</b> el útero gira y se repliega: puede tener <b>vómitos</b>.'],
    [6, '36–42', 'Hacia el día 42 miden unos <b>8 cm</b> y pueden pesar <b>66 g</b>.',
      '36–42', 'Los huesos se <b>calcifican</b>: la <b>radiografía</b> ya puede contar los cachorros, y se oyen al <b>auscultar</b>. Miden <b>6–7 cm</b>. Toca preparar el <b>nido</b> y pasar a <b>pienso de cachorros</b>.'],
    [7, '43–49', 'El abdomen crece <b>claramente</b>, aunque con sobrepeso o mucho pelo puede pasar desapercibido.',
      '43–49', 'Ya tienen el <b>tamaño del parto</b>. Las mamas tienen <b>leche</b> y puede comer menos. Es la <b>mejor semana para la radiografía</b>.'],
    [8, '50–56', 'Hacia el día 51 miden <b>10 cm</b> y pesan unos <b>80 g</b>.',
      '50–57', 'Pasa más tiempo en el <b>nido</b>. Los <b>movimientos fetales</b> se notan al tacto y la <b>leche</b> empieza a salir sola. Si no se estresa, un <b>baño</b> (o champú en seco) para un parto higiénico.'],
    [9, '57–63', 'Puede llegar el <b>parto</b> (no es raro hasta los 64–67 días). Nacen con <b>10–15 cm</b> y <b>85–105 g</b>. Deja de comer, está inquieta, se esconde y le <b>baja la temperatura</b>.',
      '58–65', 'Cachorros <b>listos para nacer</b>. Se esconde en el nido; puede tener <b>contracciones</b>, orina involuntaria, secreciones, <b>temblores</b> y vómitos. Ten a mano el teléfono de <b>urgencias 24 h</b>.'],
  ];
  const out = document.getElementById('ugweeks'), seg = document.getElementById('ugwseg');
  out.innerHTML = W.map(([n, dg, tg, dp, tp]) => `<div class="ugwk${n ? '' : ' z'}">
    <div class="wn">${n ? `<strong class="nb">${n}.ª</strong><small>semana</small>` : '<strong class="nb">0</strong><small>monta</small>'}</div>
    <div class="g">${tg ? `<span class="d">Gata · días ${dg}</span><p>${tg}</p>` : ''}</div>
    <div class="p"><span class="d">Perra · ${n ? 'días ' + dp : dp}</span><p>${tp}</p></div></div>`).join('');
  seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    out.dataset.v = b.dataset.v;
  });
}
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.urogenital = [
["¿Cuál es el camino de la orina?", ["Riñón, uretra, vejiga, uréter", "Riñón, uréter, vejiga, uretra", "Vejiga, riñón, uréter, uretra", "Riñón, vejiga, uréter, uretra"], 1, "Filtra, lleva, guarda y saca: riñón → uréter → vejiga → uretra → meato urinario."],
["¿Qué conductos llevan la orina del riñón a la vejiga?", ["La uretra", "Los uréteres", "Los conductos deferentes", "Las trompas uterinas"], 1, "URÉTER: hay dos y llegan a la vejiga. URETRA: una sola, saca la orina afuera."],
["¿Cuál es la finalidad principal de los riñones?", ["Almacenar la orina", "Producir bilis", "Mantener el medio interno filtrando el plasma", "Producir testosterona"], 2, "Filtran el plasma, reabsorben lo útil y concentran y eliminan los desechos."],
["¿Qué forma tienen los riñones del perro y el gato?", ["De pera", "De alubia", "De Y", "Lobulados como el pulmón"], 1, "Forma de alubia. La que tiene forma de pera al llenarse es la vejiga."],
["¿Dónde están los riñones?", ["En la pelvis", "Contra el techo del abdomen, a cada lado de la columna, en la zona lumbar", "Junto al diafragma, en el tórax", "En la parte ventral del abdomen"], 1, "Contra el techo abdominal, uno a cada lado de la columna, en la zona lumbar."],
["¿Qué forma toma la vejiga cuando se llena?", ["De alubia", "De pera", "De Y", "Redonda y fija en el tórax"], 1, "Se agranda en forma de pera; su cuello queda fijo en la pelvis por la continuidad con la uretra."],
["¿Cómo se llama el orificio por el que la uretra sale al exterior?", ["Hilio", "Cérvix", "Meato urinario", "Píloro"], 2, "Meato urinario: en la hembra en la zona vulvar, en el macho en la punta del pene."],
["En el corte del riñón, ¿qué orden sigue la orina?", ["Pelvis → cálices → pirámide → uréter", "Pirámide → cáliz → pelvis renal → uréter", "Uréter → pelvis → cáliz → pirámide", "Cápsula → corteza → uréter"], 1, "De gota a río: pirámide → cáliz → pelvis renal → uréter."],
["¿Qué transporta la uretra del macho además de la orina?", ["Sangre", "Semen", "Bilis", "Nada más"], 1, "En los machos también transporta el semen durante la reproducción."],
["¿Dónde maduran y se almacenan los espermatozoides?", ["En el testículo", "En el epidídimo", "En la próstata", "En la vejiga"], 1, "Se producen en el testículo, maduran y se almacenan en el epidídimo y salen por el conducto deferente."],
["¿Por qué los testículos están en el escroto, fuera del abdomen?", ["Para que crezcan más", "Para mantener una temperatura más baja, adecuada para producir espermatozoides", "Para producir orina", "Porque no caben"], 1, "El escroto los protege y los mantiene más fríos que el cuerpo para favorecer la espermatogénesis."],
["¿Qué tubo lleva los espermatozoides del epidídimo a la uretra?", ["El uréter", "La trompa uterina", "El conducto deferente", "El prepucio"], 2, "TEDU: Testículo, Epidídimo, Deferente, Uretra."],
["¿Qué estructuras tiene el pene del perro y no el del gato?", ["Espículas", "Hueso peneano y bulbo del glande", "Meato urinario", "Uretra"], 1, "Perro: hueso peneano y bulbo del glande. Gato: espículas."],
["¿Por qué el perro y la perra se quedan unidos tras la cópula?", ["Por un espasmo de la vagina", "Porque el bulbo del glande se llena de sangre y crece mucho", "Porque el macho tiene espículas", "Es una enfermedad"], 1, "El bulbo hace de tapón varios minutos para que el semen se quede dentro. Es natural: no hay que separarlos a la fuerza."],
["¿Para qué sirven las espículas del pene del gato?", ["Para orinar", "Para estimular la ovulación de la gata", "Para fijar el pene", "No tienen función"], 1, "Son espinas queratinizadas que dependen de la testosterona y estimulan la ovulación: la gata tiene ovulación inducida."],
["¿Qué órgano lleva los óvulos del ovario al útero?", ["El uréter", "La trompa uterina", "El cérvix", "El vestíbulo"], 1, "La trompa uterina; también conduce el esperma en su ascenso hasta la fecundación."],
["¿Qué parte combina funciones reproductoras y urinarias en la hembra?", ["El ovario", "El cuerno uterino", "El vestíbulo de la vagina", "El cérvix"], 2, "El vestíbulo va del orificio uretral a la vulva: por ahí pasan la orina y el aparato reproductor."],
["¿Cuál es el orden de las fases del ciclo estral de la perra?", ["Estro, proestro, anestro, diestro", "Proestro, estro, diestro, anestro", "Anestro, estro, proestro, diestro", "Proestro, diestro, estro, anestro"], 1, "PROestro = antes; ESTRO = el celo de verdad; DIestro = después; ANestro = sin celo."],
["¿En qué fase la perra sangra y atrae a los machos, pero no acepta la monta?", ["Estro", "Diestro", "Proestro", "Anestro"], 2, "Proestro (9–11 días): sangrado vaginal, vulva grande, atrae pero no acepta."],
["¿En qué fase la perra acepta la monta y ovula?", ["Proestro", "Estro", "Diestro", "Anestro"], 1, "Estro (5–9 días): acepta la monta y tiene lugar la ovulación."],
["¿Qué fabrica el cuerpo lúteo?", ["Estrógenos", "Progesterona", "Testosterona", "Leche"], 1, "El cuerpo lúteo (cuerpo amarillo) fabrica progesterona, la hormona que mantiene la gestación."],
["¿Por qué son tan frecuentes las pseudogestaciones en la perra?", ["Porque ovula dos veces", "Porque el cuerpo lúteo dura unos 2 meses esté preñada o no", "Porque no tiene progesterona", "Por estrés"], 1, "En el diestro el cuerpo lúteo sigue activo, preñada o no: su cuerpo 'cree' que está gestante."],
["¿Qué indica en la perra la bajada de temperatura antes del parto?", ["Que tiene una infección", "Que el parto llegará en unas 24 horas", "Que ha terminado de parir", "Que está en celo"], 1, "Antes del parto hay luteólisis: cae la progesterona y baja la temperatura (1–2 °C). El parto llega en unas 24 h."],
["Las gatas son…", ["Monoéstricas, con un celo al año", "Poliéstricas estacionales: su celo depende de las estaciones y las horas de luz", "De ovulación espontánea", "Fértiles desde las 6 semanas"], 1, "Poliéstricas estacionales, aunque las domésticas pueden tener celo casi todo el año."],
["¿Cuándo suele aparecer el primer celo de la gata?", ["A las 6–9 semanas", "Entre los 6 y 9 meses", "A los 2 años", "A los 3 meses"], 1, "Entre los 6 y 9 meses; siempre antes del primer año."],
["¿Cómo es la ovulación de la gata y de la perra?", ["Las dos espontánea", "Gata inducida por el apareamiento; perra espontánea", "Gata espontánea; perra inducida", "Las dos inducida"], 1, "La gata ovula por la cópula (espículas); la perra ovula sola, sin cópula."],
["¿Cuánto dura la gestación de la gata?", ["Unos 30 días", "Unos dos meses: 58–67 días", "Cuatro meses", "Seis meses"], 1, "Unos dos meses (58–67 días). Si supera los 70 días, al veterinario."],
["¿Cuánto dura de media la gestación de la perra?", ["Unos 45 días", "Unos 65 días", "Unos 90 días", "Unos 120 días"], 1, "Unos 65 días (entre 58 y 68, a veces hasta 70)."],
["En la gata, ¿desde qué día se habla de fetos?", ["Desde el día 8", "Desde el día 28", "Desde el día 51", "Desde el parto"], 1, "Día 8: blastocistos; días 12–13: se implantan; día 28: ya son fetos."],
["¿Qué hormona ablanda la pelvis y sirve para un test de gestación?", ["Progesterona", "Prolactina", "Relaxina", "Testosterona"], 2, "La relaxina ablanda los tejidos de la pelvis para el parto; en sangre confirma la gestación (perra: desde los 30–35 días)."],
["¿Qué prueba es la más recomendada para confirmar la gestación de la perra y contar cachorros vivos?", ["Palpación", "Análisis de orina", "Ecografía", "Auscultación"], 2, "La ecografía (desde los 25–35 días) dice el número de cachorros y que están vivos."],
["¿Desde cuándo se puede hacer una radiografía para contar los cachorros de la perra?", ["Desde el día 10", "Desde los 45 días (mejor en la 7.ª semana)", "Solo después del parto", "Desde el día 25"], 1, "Hace falta que los huesos estén calcificados: desde los 45 días, mejor en el último tercio."],
["¿Cómo debe cambiar la alimentación de la perra gestante?", ["Doble ración desde el primer día", "Igual hasta la 5.ª–6.ª semana; desde los 36–42 días, pienso de cachorros y +5 % cada semana", "Ayuno la última semana", "Solo comida casera"], 1, "Al principio igual (evitar el sobrepeso); desde los 36–42 días, pienso puppy aumentando un 5 % por semana."],
["¿Cuánto debe aumentar la comida de la gata gestante?", ["Nada", "Un 5 %", "Un 25–35 %, sobre todo desde la mitad de la gestación", "Un 100 %"], 2, "Dieta equilibrada aumentando un 25–35 %. En la lactancia, más calorías, proteínas y calcio."],
["¿Cuál de estos NO es un signo de parto inminente en la gata?", ["Expulsión del tapón mucoso blanquecino o amarillento", "Temperatura por debajo de 39 °C", "Ayuno", "Pedir más comida de lo normal"], 3, "Signos: cambios de comportamiento, ayuno, avisos, contracciones, tapón mucoso y temperatura inferior a 39 °C."],
["¿Cuánto tiempo pasa entre cachorro y cachorro?", ["Gata 15–30 min; perra 30 min–2 h", "Gata 2 h; perra 15 min", "Siempre 5 minutos", "Un día entre cada uno"], 0, "El parto de la gata es más rápido; el de la perra, más largo."],
["En el parto, si la madre no corta el cordón umbilical…", ["Se tira del cachorro", "Se ata en dos puntos, separados del vientre, y se corta con tijera desinfectada", "Se deja sin cortar", "Se corta pegado al vientre sin atar"], 1, "Atar (hilo) en dos puntos del cordón y cortar con tijera desinfectada; luego yodo."],
["Un cachorro está atascado en el canal del parto. ¿Qué se hace?", ["Tirar con fuerza", "Nunca tirar: girarlo en el sentido de las agujas del reloj", "Esperar un día", "Empujarlo hacia dentro"], 1, "Nunca tiraremos de él: se gira en el sentido de las agujas del reloj y se llama al veterinario."],
["¿Qué es el calostro?", ["La placenta", "La primera leche, cargada de nutrientes y anticuerpos", "Una hormona", "El tapón mucoso"], 1, "Se produce los días después del parto y protege a las crías."],
["¿Cuándo empiezan los gatitos a abrir los ojos?", ["Al nacer", "A partir de la primera semana o semana y media", "A los 2 meses", "A las 10 semanas"], 1, "Abren los ojos a la semana o semana y media; a las 10 semanas ya ven perfectamente. Destete hacia las 3 semanas."],
["¿Cuántos pares de mamas suelen tener la perra y la gata?", ["Perra 4, gata 5", "Perra 5 (10 mamas), gata 4 (8 mamas)", "Las dos 5", "Perra 6, gata 3"], 1, "PERRA tiene 5 letras: 5 pares. GATA tiene 4 letras: 4 pares."],
["¿Cuándo empiezan a desarrollarse las mamas de la hembra?", ["Al nacer", "Al inicio del primer celo, por los estrógenos y la progesterona", "Solo en la gestación", "A los 6 años"], 1, "Las hormonas ováricas estimulan el tejido glandular y lo preparan para la lactancia."],
["¿Qué diferencia la insuficiencia renal aguda de la crónica?", ["La aguda aparece en horas o días; la crónica en meses o años", "La aguda solo afecta a gatos", "La crónica se cura con fluidos", "No hay diferencia"], 0, "IRA: rápida, horas o días. IRC: lenta, meses o años, más común en gatos mayores."],
["¿Qué parámetros sanguíneos suben en la insuficiencia renal?", ["Glucosa y colesterol", "Urea, creatinina y fósforo", "Hemoglobina y hierro", "Bilirrubina"], 1, "Urea, creatinina y fósforo suben cuando la función renal baja mucho. Más urea y creatinina = azotemia."],
["¿Qué es la poliuria-polidipsia?", ["Poca orina y poca sed", "Mucha orina y mucha sed", "Sangre en la orina", "Orinar con dolor"], 1, "Poli = mucho. Poliuria: mucha orina. Polidipsia: mucha sed. Típicas de la IRC."],
["¿Qué signos tiene una infección del tracto urinario inferior?", ["Tos y disnea", "Polaquiuria y hematuria", "Ictericia", "Convulsiones"], 1, "Polaquiuria: orinar más a menudo. Hematuria: sangre en la orina."],
["¿De qué suelen ser los cálculos urinarios?", ["De estruvita", "De colesterol", "De bilis", "De calcio óseo"], 0, "Generalmente de estruvita (pH alcalino e infección); también oxalato cálcico, urato amónico o cistina."],
["Si un cálculo está en la vejiga, ¿qué cirugía se hace?", ["Nefrotomía", "Ureterotomía", "Cistotomía", "Uretrotomía"], 2, "Cisto = vejiga. Nefro = riñón, uretero = uréter, uretro = uretra."],
["¿Qué es la criptorquidia?", ["Inflamación del testículo", "Ausencia de uno o ambos testículos en el escroto", "Un tumor de próstata", "Infección del pene"], 1, "El testículo se queda en la ingle (inguinal) o en el abdomen (abdominal). Se extirpan y se esteriliza: es hereditaria."],
["¿Qué piometra es más peligrosa y por qué?", ["La abierta, porque sale pus", "La cerrada: el pus queda atrapado, los signos son menos evidentes y hay más riesgo de shock séptico", "Las dos igual", "Ninguna es peligrosa"], 1, "Cerrada = cérvix cerrado, pus atrapado. Tratamiento: ovariohisterectomía urgente."],
["¿Cuál es la mejor prevención de la piometra y los tumores de mama?", ["Antibióticos cada año", "La esterilización temprana", "Dieta renal", "Bañarla menos"], 1, "Esterilizar (mejor antes del primer celo para los tumores de mama) elimina la piometra."],
["La pseudogestación…", ["Es un trastorno psicológico", "Es un estado fisiológico normal en la perra, 1–2 meses tras el celo", "Solo ocurre en gatas", "Siempre necesita cirugía"], 1, "No tiene nada de psicológico: es hormonal. La sufre un 60 % de las perras no esterilizadas y suele pasar en unos 10 días."],
["¿Qué es la mastitis?", ["Un tumor de mama", "La infección de la mama, normalmente en el posparto", "La falta de leche", "La ausencia de pezones"], 1, "Mama con dolor, hinchazón, calor y secreción más oscura. Se trata con antibióticos."],
["Si un tumor de mama es maligno, ¿a dónde puede metastatizar?", ["Al cerebro", "A los ganglios y al pulmón", "Al riñón", "Al hueso peneano"], 1, "Por eso se hacen radiografías de tórax para descartar metástasis pulmonares."],
];
