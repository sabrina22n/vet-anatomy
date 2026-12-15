/* =========================================================
   7. Sistema digestivo
   ========================================================= */

/* ---------- Lámina interactiva ---------- */
{
const E=(cx,cy,rx,ry)=>`M${cx-rx} ${cy}A${rx} ${ry} 0 1 0 ${cx+rx} ${cy}A${rx} ${ry} 0 1 0 ${cx-rx} ${cy}Z`;
/* n: [nombre, color, tipo, [x,y] número, [x,y,anclaje] etiqueta, descripción, truco, formas ['f'|'t', d, grosor]] */
const S={
1:["Boca","boc","Tubo digestivo · entrada",[74,167],[60,232,'middle'],"Incluye la cavidad oral y sus paredes, más la lengua y los dientes. Aquí la comida se coge, se mastica y se mezcla con saliva.","A Mi Instinto Voraz: Aprehensión, Masticación, Insalivación y Vía aérea accesoria.",[['f',"M46 160 L120 158 Q136 160 146 167 Q136 174 120 175 L50 176 Q44 170 46 160 Z"]]],
2:["Glándulas salivales","sal","Glándula anexa → saliva",[158,128],[205,108,'start'],"Drenan en la boca. La saliva mantiene húmeda la boca, facilita la masticación y lubrica el bolo para tragarlo. Las cuatro principales: cigomática, parótida, submandibular y sublingual.","Su nombre dice dónde están: parótida junto al oído, sublingual bajo la lengua…",[['f',E(158,128,8,12)],['f',E(154,192,8,6)],['f',E(100,146,7,5)]]],
3:["Faringe","far","Tubo digestivo · cruce",[172,182],[150,262,'middle'],"Caudal a la boca y continúa con el esófago. La comparten la comida y el aire: la comida rodea la laringe por los recesos piriformes.","El cruce de caminos, como en el sistema respiratorio.",[['f',"M160 172 Q174 166 184 176 Q190 188 182 198 Q170 194 162 182 Z"]]],
4:["Esófago","eso","Tubo digestivo",[270,209],[262,140,'middle'],"Tubo muscular de la faringe al estómago. Empuja el bolo con movimientos peristálticos. Va dorsal a la tráquea, recorre el mediastino y cruza el diafragma por el hiato esofágico.","Arriba, a la izquierda y otra vez arriba.",[['t',"M182 194 Q200 206 232 208 L318 210 Q348 212 368 220",9]]],
5:["Estómago","est","Tubo digestivo",[392,232],[395,330,'middle'],"Porción dilatada entre el esófago y el intestino delgado. Empieza la digestión química (jugo gástrico) y mecánica (movimientos de mezcla). Entra por el cardias y sale por el píloro.","Cardias = cerca del corazón (entrada). Píloro = el portero (salida).",[['f',"M366 212 Q390 196 410 210 Q422 228 412 248 Q400 266 384 262 Q370 258 370 244 Q368 228 366 212 Z"]]],
6:["Hígado","hig","Glándula anexa → bilis",[352,262],[328,356,'middle'],"La glándula más grande del cuerpo. Es lo más craneal del abdomen, un poco a la derecha, justo detrás del diafragma. Produce bilis y metaboliza proteínas, grasas y carbohidratos.","El más grande y el más craneal: pegado al diafragma.",[['f',"M342 194 Q366 188 374 206 L378 266 Q370 292 348 292 Q334 270 336 236 Q336 210 342 194 Z"]]],
7:["Duodeno","duo","Intestino delgado · 1.º",[486,226],[470,140,'middle'],"Primer tramo del intestino delgado: empieza en el píloro. Está muy relacionado con el páncreas, que vierte en él su jugo.","Dulce Yogur Italiano: Duodeno es el primero.",[['t',"M410 246 Q414 220 436 214 L474 214 Q486 218 484 228 Q482 238 470 238 L444 240",8]]],
8:["Páncreas","pan","Glándula anexa → jugo pancreático",[454,227],[392,140,'middle'],"Glándula mixta (endocrina y exocrina) pegada al duodeno, en la parte dorsal del abdomen. Su jugo tiene enzimas que desdoblan proteínas, carbohidratos y grasas.","EXOcrina: EXporta jugo al duodeno. ENDOcrina: ENvía hormonas a la sangre.",[['f',"M440 222 L470 222 Q476 226 470 231 L442 232 Q436 227 440 222 Z"]]],
9:["Yeyuno","yey","Intestino delgado · 2.º",[446,274],[450,366,'middle'],"Tramo central del intestino delgado, en asas enrolladas en la parte ventral del abdomen. Aquí sigue la digestión y se absorben nutrientes.","Dulce Yogur Italiano: Yeyuno en medio.",[['t',"M444 240 Q420 246 424 258 Q430 270 448 262 Q466 254 470 266 Q474 278 456 282 Q438 286 432 274 Q426 264 412 272 Q400 282 414 290 Q436 298 468 290 Q488 284 490 268",7]]],
10:["Íleon","ile","Intestino delgado · 3.º",[500,250],[585,300,'start'],"Último tramo del intestino delgado. Termina donde empieza el intestino grueso, junto al ciego.","Dulce Yogur Italiano: Íleon, el último del delgado.",[['t',"M490 268 Q500 256 502 240 L503 230",7]]],
11:["Ciego","cie","Intestino grueso · 1.º",[512,218],[585,262,'start'],"Divertículo que termina en fondo de saco (sin salida). Marca el límite entre el intestino delgado y el grueso: está en el origen del grueso.","Ciego = calle sin salida.",[['f',E(506,220,9,12)]]],
12:["Colon","col","Intestino grueso · 2.º",[440,191],[520,124,'middle'],"Tiene tres tramos: ascendente, transverso y descendente. Aquí se van formando las heces.","Sube, cruza y baja: ascendente, transverso, descendente.",[['t',"M504 210 Q504 200 490 200 L404 200 Q392 198 392 191 Q394 182 406 182 L512 182",9]]],
13:["Recto","rec","Intestino grueso · 3.º",[530,186],[592,226,'start'],"Último tramo del intestino grueso, que termina en el canal anal.","Come Chocolate Rico: Ciego, Colon, Recto.",[['t',"M512 182 Q534 184 546 194",9]]],
14:["Ano","ano","Final del tubo",[556,204],[600,192,'start'],"La salida del tubo digestivo, al final del canal anal. A sus lados están las glándulas anales.","De la boca al ano: un solo tubo continuo.",[['f',E(551,198,6,6)]]]};
const N=Object.keys(S).map(Number),ORDER=[6,5,4,12,7,8,9,10,11,13,14,1,2,3];
const FOOD=[1,3,4,5,7,9,10,11,12,13,14],ANX=[2,6,8];
const LC={boc:'#f6a35c',sal:'#f2c94c',far:'#7dd3fc',eso:'#d6ae82',est:'#f48fb1',hig:'#ef8a80',duo:'#68d391',pan:'#b9d36b',yey:'#8ea6ff',ile:'#b794f6',cie:'#4fd1c5',col:'#e48aea',rec:'#a3b8cc',ano:'#e5e7eb'};
const svg=document.getElementById('dgdog'),dyn=document.getElementById('dgdyn'),info=document.getElementById('dginfo'),list=document.getElementById('dglist');
const lblBox=document.getElementById('dglbl'),lblWrap=document.getElementById('dglblwrap'),anx=document.getElementById('dganx'),playBtn=document.getElementById('dgplay');
dyn.innerHTML=ORDER.map(n=>{const v=S[n];return `<g class="dgst" data-n="${n}" style="--c:var(--${v[1]})">${v[7].map(([t,d,w])=>t==='t'?`<path class="h t" d="${d}" style="stroke-width:${w+12}px"/>`:`<path class="h" d="${d}"/>`).join('')}${v[7].map(([t,d,w])=>t==='t'?`<path class="m t" d="${d}" style="stroke-width:${w}px"/>`:`<path class="m" d="${d}"/>`).join('')}</g>`}).join('')+
N.map(n=>{const v=S[n],[x,y]=v[3],[lx,ly,a]=v[4];return `<g class="dgl" data-n="${n}"><line x1="${x}" y1="${y}" x2="${a==='start'?lx-4:lx}" y2="${a==='start'?ly-5:ly<y?ly+5:ly-14}"/><text x="${lx}" y="${ly}" text-anchor="${a}">${v[0]}</text></g>`}).join('')+
N.map(n=>{const v=S[n],[x,y]=v[3];return `<g class="dgnum" data-n="${n}" style="--c:var(--${v[1]})" tabindex="0" role="button" aria-label="Número ${n}"><circle cx="${x}" cy="${y}" r="17" fill="transparent"/><circle class="v" cx="${x}" cy="${y}" r="12"/><text x="${x}" y="${y+.5}">${n}</text></g>`}).join('');
const {shuffle}=Anatomia;
let mode='explore',sel=null,deck=[],cur=null,score=0,tries=0,locked=false,seen=new Set(),timer=null;
const els=n=>svg.querySelectorAll(`.dgst[data-n="${n}"],.dgnum[data-n="${n}"]`);
const clear=()=>svg.querySelectorAll('.dgst,.dgnum').forEach(g=>g.classList.remove('on','ok','bad'));
const mark=(n,c)=>els(n).forEach(g=>g.classList.add(c));
const dim=ns=>{svg.querySelectorAll('.lit').forEach(g=>g.classList.remove('lit'));svg.classList.toggle('dim',!!ns);if(ns)ns.forEach(n=>els(n).forEach(g=>g.classList.add('lit')))};
const labels=hot=>svg.querySelectorAll('.dgl').forEach(l=>{const n=+l.dataset.n,h=hot.includes(n);l.classList.toggle('show',h||(mode==='explore'&&(lblBox.checked||(anx.checked&&ANX.includes(n)))));l.classList.toggle('hot',h)});
const chip=n=>`<span class="zc"><i style="background:${LC[S[n][1]]}"></i><span style="color:${LC[S[n][1]]}">${S[n][2]}</span></span>`;
const stop=()=>{if(timer){clearTimeout(timer);timer=null}playBtn.textContent='▶ Seguir la comida';dim(anx.checked&&mode==='explore'?ANX:null)};
const renderList=()=>{list.hidden=mode!=='explore';
list.innerHTML=`<div class="grp"><h3>Las 14 estructuras</h3><div class="chips">${N.map(n=>`<button type="button" data-n="${n}" style="--c:var(--${S[n][1]})" class="${n===sel?'on':''} ${seen.has(n)&&n!==sel?'done':''}"><span class="k">${n}</span>${S[n][0]}</button>`).join('')}</div></div>`};
const explore=n=>{stop();sel=n;seen.add(n);clear();mark(n,'on');labels([n]);const v=S[n];
info.innerHTML=`<div class="rg">${chip(n)}</div><b class="n">${n}. ${v[0]}</b><p>${v[5]}</p><p class="tip"><b>Truco:</b> ${v[6]}</p><div class="row"><button type="button" class="nx sec" data-act="prev">← Anterior</button><button type="button" class="nx" data-act="fwd">Siguiente →</button></div>`;renderList()};
const intro=()=>{sel=null;clear();labels([]);
info.innerHTML=`<b class="n">Toca un órgano</b><p>Pulsa cualquier zona de color o su número para ver qué es. La comida entra por la <b>boca</b> (a la izquierda) y sale por el <b>ano</b> (a la derecha).</p><p class="tip">Has visto ${seen.size} de 14 estructuras.</p>`;renderList()};
const play=()=>{if(timer){stop();sel?explore(sel):intro();return}
if(mode!=='explore')setMode('explore');anx.checked=false;sel=null;renderList();dim([]);let i=0;playBtn.textContent='■ Parar';
const step=()=>{if(i>=FOOD.length){timer=null;playBtn.textContent='▶ Otra vez';clear();labels(FOOD);
info.innerHTML=`<span class="big">¡Fin del viaje!</span><p>De la boca al ano: <b>Buen Filete, Está Exquisito: Digestión Genial. ¡Adiós!</b></p><p class="tip">Las que quedaron apagadas (2, 6 y 8) son las <b>glándulas anexas</b>: la comida no pasa por ellas, solo reciben su jugo.</p>`;return}
const n=FOOD[i++];els(n).forEach(g=>g.classList.add('lit'));clear();mark(n,'on');labels([n]);
info.innerHTML=`<div class="rg">Paso ${i} de ${FOOD.length}</div><b class="n">${n}. ${S[n][0]}</b><p>${chip(n)}</p><p class="tip">${S[n][6]}</p>`;timer=setTimeout(step,1700)};step()};
const head=()=>`<div class="score">Aciertos: ${score} de ${tries} · quedan ${deck.length+(cur?1:0)}</div>`;
const newRound=()=>{deck=shuffle(N);score=0;tries=0;cur=null;next()};
const next=()=>{locked=false;clear();labels([]);
if(!deck.length){cur=null;info.innerHTML=`<span class="big">Ronda terminada</span><p>Has acertado ${score} de ${tries} intentos${score===tries?'. ¡Perfecto!':'. Los fallados han vuelto a salir al final.'}</p><button type="button" class="nx" data-act="again">Otra ronda</button>`;return}
cur=deck.shift();
if(mode==='where'){info.innerHTML=head()+`<p style="margin:0">Toca en el perro:</p><span class="big">${S[cur][0]}</span><p class="tip" style="font-size:14px">${chip(cur)}</p>`}
else{mark(cur,'on');const opts=shuffle([cur,...shuffle(N.filter(n=>n!==cur)).slice(0,3)]);
info.innerHTML=head()+`<p style="margin:0">¿Qué estructura está marcada en naranja?</p><div class="opts">${opts.map(n=>`<button type="button" data-o="${n}">${S[n][0]}</button>`).join('')}</div>`}};
const answer=n=>{if(locked||!cur)return;locked=true;tries++;const good=n===cur;if(good)score++;else deck.push(cur);
clear();mark(cur,'ok');if(!good)mark(n,'bad');labels(good?[cur]:[cur,n]);
info.querySelectorAll('.opts button').forEach(b=>{b.disabled=true;if(+b.dataset.o===cur)b.classList.add('ok');else if(+b.dataset.o===n)b.classList.add('bad')});
const sc=info.querySelector('.score');if(sc)sc.textContent=`Aciertos: ${score} de ${tries} · quedan ${deck.length}`;
info.insertAdjacentHTML('beforeend',`<p style="margin-top:10px"><b>${good?'¡Correcto!':`No: eso es ${S[n][0].toLowerCase()}.`}</b> ${good?S[cur][6]:`La respuesta era <b>${S[cur][0]}</b> (en verde). ${S[cur][6]}`}</p><button type="button" class="nx" data-act="next">Siguiente</button>`);
info.querySelector('[data-act=next]').focus({preventScroll:true})};
const setMode=m=>{if(timer){clearTimeout(timer);timer=null;playBtn.textContent='▶ Seguir la comida'}mode=m;document.querySelectorAll('#dgseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
lblWrap.hidden=m!=='explore';dim(m==='explore'&&anx.checked?ANX:null);if(m==='explore'){sel?explore(sel):intro()}else{renderList();newRound()}};
const pick=n=>{if(mode==='explore')explore(n);else if(mode==='where')answer(n)};
svg.addEventListener('click',e=>{const g=e.target.closest('[data-n]');if(g&&!g.classList.contains('dgl'))pick(+g.dataset.n)});
svg.addEventListener('keydown',e=>{const g=e.target.closest('.dgnum');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(+g.dataset.n)}});
list.addEventListener('click',e=>{const b=e.target.closest('button');if(b)explore(+b.dataset.n)});
info.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.o)answer(+b.dataset.o);else if(b.dataset.act==='next')next();else if(b.dataset.act==='again')newRound();
else if(b.dataset.act==='prev'||b.dataset.act==='fwd')explore(((sel||1)-1+(b.dataset.act==='fwd'?1:13))%14+1)});
document.getElementById('dgseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
playBtn.addEventListener('click',play);
anx.addEventListener('change',()=>{if(mode!=='explore')setMode('explore');stop();labels(sel?[sel]:[])});
document.getElementById('dgcol').addEventListener('change',e=>svg.classList.toggle('nocol',!e.target.checked));
lblBox.addEventListener('change',()=>labels(sel?[sel]:[]));
addEventListener('hashchange',()=>{if(timer)stop()});
setMode('explore');

/* --- ordenar el tubo --- */
const SEQ=[["Cavidad oral","boc"],["Faringe","far"],["Esófago","eso"],["Estómago","est"],["Duodeno","duo"],["Yeyuno","yey"],["Íleon","ile"],["Ciego","cie"],["Colon ascendente","col"],["Colon transverso","col"],["Colon descendente","col"],["Recto","rec"],["Canal anal","ano"]];
const seq=document.getElementById('dgseq'),pool=document.getElementById('dgpool'),ost=document.getElementById('dgostat');
let pos=0,errs=0;
const oreset=()=>{pos=0;errs=0;seq.innerHTML=SEQ.map(()=>'<li>?</li>').join('');
pool.innerHTML=shuffle(SEQ.map((s,i)=>i)).map(i=>`<button type="button" data-i="${i}">${SEQ[i][0]}</button>`).join('');ost.textContent='¿Por dónde empieza la comida?'};
pool.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.a==='again'){oreset();return}
const i=+b.dataset.i;
if(i===pos){const li=seq.children[pos];li.textContent=SEQ[i][0];li.classList.add('f');li.style.setProperty('--c',`var(--${SEQ[i][1]})`);b.remove();pos++;
pool.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));
ost.textContent=pos<SEQ.length?`Bien: ${pos} de ${SEQ.length}. ¿Qué viene después?`:'';
if(pos===SEQ.length){ost.textContent=errs?`¡Completo! Con ${errs} fallo${errs>1?'s':''}. Repite hasta hacerlo sin fallos.`:'¡Perfecto, sin ningún fallo!';pool.innerHTML='<button type="button" data-a="again">Otra vez</button>'}}
else{errs++;b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');ost.textContent=`No va ahí. Fallos: ${errs}.`}});
oreset();

/* --- glándulas salivares --- */
const gsvg=document.getElementById('dgglsvg'),gcards=document.getElementById('dgglc');
const ghi=g=>{gsvg.querySelectorAll('[data-g] .gl').forEach(x=>x.classList.toggle('hi',x.parentNode.dataset.g===g));gcards.querySelectorAll('button').forEach(b=>b.classList.toggle('hi',b.dataset.g===g))};
gcards.addEventListener('click',e=>{const b=e.target.closest('button');if(b)ghi(b.classList.contains('hi')?null:b.dataset.g)});
gcards.addEventListener('mouseover',e=>{const b=e.target.closest('button');if(b&&!gcards.querySelector('.hi'))gsvg.querySelectorAll('[data-g] .gl').forEach(x=>x.classList.toggle('hi',x.parentNode.dataset.g===b.dataset.g))});
gcards.addEventListener('mouseleave',()=>{if(!gcards.querySelector('.hi'))gsvg.querySelectorAll('.gl').forEach(x=>x.classList.remove('hi'))});

/* --- fórmula dentaria --- */
const F={perro:{t:'Perro adulto',s:'dentición permanente',up:[3,1,4,2],lo:[3,1,4,3]},cach:{t:'Cachorro',s:'dentición temporal (de leche o decidua)',up:[3,1,3,0],lo:[3,1,3,0]},gato:{t:'Gato adulto',s:'dentición permanente',up:[3,1,3,1],lo:[3,1,2,1]}};
const TT=[['inc','I','incisivos'],['can','C','caninos'],['pre','P','premolares'],['mol','M','molares']];
const TP={inc:'M8 2 H16 V24 Q12 32 8 24 Z',can:'M7 2 H17 V14 Q14 26 12 33 Q10 26 7 14 Z',pre:'M3 2 H21 V16 L17 26 L13 18 L11 18 L7 26 L3 16 Z',mol:'M1 2 H23 V18 L19 26 L15 19 L12 26 L9 19 L5 26 L1 18 Z'};
const tooth=(k,flip)=>`<svg viewBox="0 0 24 34" aria-hidden="true"${flip?' style="transform:scaleY(-1)"':''}><path d="${TP[k]}" fill="var(--${k})" fill-opacity=".45" stroke="var(--${k})" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const row=(a,flip)=>a.map((c,j)=>Array.from({length:c},()=>tooth(TT[j][0],flip)).join('')).join('');
const fmt=a=>a.map((c,j)=>c?`<span class="${TT[j][1].toLowerCase()}">${c}</span>`:'').filter(Boolean).join('-');
const sum=a=>a.reduce((x,y)=>x+y,0);
const tot=(lb,a)=>`<div><h4>${lb}</h4><ul>${a.map((c,j)=>c?`<li style="--c:var(--${TT[j][0]})"><b>${c*2}</b> ${TT[j][2]}</li>`:'').join('')}</ul></div>`;
const fout=document.getElementById('dgfout');
const fshow=k=>{const f=F[k];document.querySelectorAll('#dgfseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k));
const total=(sum(f.up)+sum(f.lo))*2;
fout.innerHTML=`<p class="mute" style="margin:0 0 6px;font-size:14.5px">${f.t}: ${f.s}. Media boca (un lado), de delante (incisivos) hacia atrás (molares):</p>
<div class="dgrow"><span class="lb">Superior</span><span class="dgteeth">${row(f.up,false)}</span></div>
<div class="dgrow lo"><span class="lb">Inferior</span><span class="dgteeth">${row(f.lo,true)}</span></div>
<p class="dgfx">${fmt(f.up)} <span class="mute">/</span> ${fmt(f.lo)} <span class="mute">=</span> <b>${total}</b> dientes</p>
<p class="mute" style="margin:0;font-size:14.5px">La fórmula cuenta media boca; por eso el total es (${sum(f.up)} + ${sum(f.lo)}) × 2 = ${total}.${k==='cach'?' Los cachorros no tienen molares de leche.':''}</p>
<div class="dgtot">${tot('Arcada superior completa',f.up)}${tot('Arcada inferior completa',f.lo)}</div>`};
document.getElementById('dgfseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)fshow(b.dataset.f)});
fshow('perro');

/* --- estómago: partes / regiones --- */
const st=document.getElementById('dgstsvg');
document.getElementById('dgstseg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
document.querySelectorAll('#dgstseg button').forEach(x=>x.setAttribute('aria-pressed',x===b));st.classList.toggle('reg',b.dataset.v==='r')});
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.digestivo=[["¿Qué segregan las glándulas anexas?",["Salivares: bilis; páncreas: saliva; hígado: jugo pancreático","Salivares: saliva; páncreas: jugo pancreático; hígado: bilis","Las tres segregan jugo gástrico","Salivares: saliva; páncreas: bilis; hígado: insulina"],1,"Cada glándula, su jugo: salivares → saliva, páncreas → jugo pancreático, hígado → bilis."],
["¿Cuál es el orden del tubo digestivo?",["Boca, esófago, faringe, estómago, intestino grueso, intestino delgado, ano","Boca, faringe, esófago, estómago, intestino delgado, intestino grueso, ano","Boca, faringe, estómago, esófago, intestino delgado, intestino grueso, ano","Boca, faringe, esófago, intestino delgado, estómago, intestino grueso, ano"],1,"Buen Filete, Está Exquisito: Digestión Genial. ¡Adiós!"],
["¿Cuál es el orden del intestino delgado?",["Duodeno, íleon, yeyuno","Yeyuno, duodeno, íleon","Duodeno, yeyuno, íleon","Ciego, colon, recto"],2,"Dulce Yogur Italiano: Duodeno, Yeyuno, Íleon."],
["¿Qué estructura marca el límite entre el intestino delgado y el grueso?",["El píloro","El cardias","El recto","El ciego"],3,"El ciego, un divertículo en fondo de saco en el origen del intestino grueso."],
["¿Cuál NO es una función de la boca?",["Aprehensión","Absorción de nutrientes","Insalivación","Vía aérea accesoria"],1,"A Mi Instinto Voraz: Aprehensión, Masticación, Insalivación y Vía aérea accesoria. La absorción es del intestino."],
["En el gato, ¿quién se encarga sobre todo de la aprehensión?",["Los labios","Los incisivos y la lengua","Los molares","Las mejillas"],1,"Los labios del gato son pequeños y poco móviles: la aprehensión recae en los incisivos y la lengua."],
["¿Por qué la mucosa de las mejillas no forma grandes pliegues?",["Porque no tiene glándulas","Porque los dientes podrían lesionarlos","Porque es muy dura","Porque no se mueve"],1,"Es laxa para abrir mucho la boca, pero sin grandes pliegues que los dientes podrían morder."],
["¿Qué partes tiene la lengua?",["Corona, cuello y raíz","Raíz fija, cuerpo y vértice libre","Fondo, cuerpo y antro","Vértice fijo y raíz libre"],1,"Raíz fija, cuerpo y vértice libre. Funciones: A LA Mano (Aprehensión, Lamer, Aseo, Manipulación) y, en el perro, el jadeo."],
["¿Qué glándula salival está junto al oído?",["Cigomática","Sublingual","Parótida","Submandibular"],2,"Para-ótida: junto al oído, en la base de la oreja."],
["¿Qué material cubre la raíz del diente?",["Esmalte","Cemento","Pulpa","Dentina"],1,"Corona → esmalte (blanco y calcificado). Raíz → cemento (amarillento y más blando)."],
["¿Para qué sirven los caninos?",["Para roer","Para aplastar el alimento","Para agredir y sujetar","Para cortar la comida dentro de la boca"],2,"Incisivos roen, caninos agreden y sujetan, premolares cortan, molares aplastan."],
["¿Cuál es la fórmula dentaria permanente del perro?",["3-1-3-1 / 3-1-2-1 = 30","3-1-4-2 / 3-1-4-3 = 42","3-1-3 / 3-1-3 = 28","3-1-4-3 / 3-1-4-2 = 42"],1,"I3-C1-P4-M2 arriba e I3-C1-P4-M3 abajo: 42 dientes. Abajo hay un molar más."],
["¿Cuántos dientes tiene un gato adulto?",["28","30","42","32"],1,"3-1-3-1 / 3-1-2-1: (8 + 7) × 2 = 30."],
["¿Qué puede causar una mala higiene bucal?",["Colapso traqueal","Endocarditis bacteriana","Gastroenteritis alimentaria","Torsión gástrica"],1,"Las bacterias del sarro pueden llegar al endocardio, la membrana interna del corazón."],
["¿Cómo pasa la comida junto a la laringe?",["Por encima, por la nasofaringe","Por dentro de la laringe","La rodea por los lados, por los recesos piriformes","Por debajo, por la tráquea"],2,"La laringe está en medio: la comida pasa por los dos recesos piriformes y se junta detrás, sobre el cartílago cricoides."],
["En el cuello, el esófago…",["Va ventral a la tráquea","Es dorsal a la laringe y la tráquea y se desvía un poco a la izquierda","Va a la derecha de la tráquea","Ya ha cruzado el diafragma"],1,"Arriba, a la izquierda y otra vez arriba al entrar en el tórax."],
["¿Por dónde cruza el esófago el diafragma?",["Por el hiato esofágico","Por el píloro","Por el cardias","Por el ciego"],0,"Recorre el mediastino y cruza el diafragma por el hiato esofágico; luego desemboca en el estómago por el cardias."],
["¿Qué es el saco peritoneal?",["Un músculo que separa el tórax del abdomen","Una parte del estómago","Un espacio cerrado recubierto por el peritoneo que envuelve y protege los órganos abdominales","Una glándula anexa"],2,"El peritoneo es la membrana delgada que lo recubre. El músculo que separa tórax y abdomen es el diafragma."],
["¿Qué orificio regula el paso del contenido gástrico al intestino?",["El cardias","El píloro","El fondo","El hiato esofágico"],1,"Píloro = el portero. El cardias es la entrada desde el esófago."],
["La región cardial del estómago es…",["La porción derecha y menor","La porción izquierda y mayor, donde desemboca el esófago","La que continúa con el duodeno","La parte más caudal"],1,"Cardial: izquierda y mayor. Pilórica: derecha y menor, continúa con el duodeno."],
["¿Cómo es el estómago del perro?",["Simple, con una capacidad de 0,5 a 6 litros según tamaño y raza","Con cuatro compartimentos","Igual que el del gato","Siempre de 1 litro"],0,"Omnívoro facultativo: estómago simple que se adapta a dietas variadas."],
["¿Dónde está el hígado?",["En la parte más caudal del abdomen","Dentro del tórax","En la parte más craneal del abdomen, un poco a la derecha, justo detrás del diafragma","Junto al recto"],2,"Es la glándula más grande y la más craneal del abdomen."],
["¿Por qué el páncreas es una glándula mixta?",["Porque es endocrina y exocrina","Porque produce bilis y saliva","Porque está en el tórax y en el abdomen","Porque tiene dos lóbulos"],0,"EXOcrina: EXporta jugo con enzimas al duodeno. ENDOcrina: ENvía hormonas a la sangre."],
["¿Qué perro tiene más riesgo de dilatación-torsión gástrica?",["Un chihuahua","Un yorkshire de mediana edad","Un perro de raza grande o gigante","Un gato persa"],2,"Predisponen las razas grandes y gigantes."],
["¿Qué signos hacen sospechar una torsión gástrica?",["Tos de ganso y cianosis","Inquietud, abdomen que suena a tambor y vómitos improductivos o saliva espumosa","Diarrea crónica sin dolor","Estornudos y fiebre"],1,"El perro grande que quiere vomitar y no puede, con la tripa como un tambor."],
["¿Qué se hace primero en una torsión gástrica?",["Gastropexia","Dieta blanda","Fluidoterapia agresiva para restaurar la volemia","Biopsia"],2,"Primero el perro (fluidos y antibióticos), luego el estómago (sonda y lavados), al final la cirugía."],
["¿Para qué sirve la gastropexia?",["Para quitar el bazo","Para fijar el estómago a la pared abdominal y que no vuelva a pasar","Para vaciar el estómago","Para ver la mucosa por dentro"],1,"Gastropexia: fijar el estómago. Esplenectomía: quitar el bazo. Gastrectomía parcial: quitar un trozo de estómago."],
["Gastroenteritis de origen alimentario: ¿tratamiento?",["Antibioterapia y cirugía","Ayuno y después dieta blanda","Prótesis","Gastropexia"],1,"Ayuno y dieta blanda (con fluidoterapia y antieméticos si hacen falta). Si es infecciosa: sintomático y antibioterapia."],
["En una gastroenteritis crónica, ¿qué prueba se hace?",["Biopsia por gastroduodenoscopia","Radiografía en espiración","Ecocardiografía","Sonda orogástrica"],0,"En los procesos crónicos se hace biopsia; en general, ecografía abdominal y/o análisis de heces."]];
