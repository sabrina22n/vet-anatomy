/* =========================================================
   4. Anatomía externa
   ========================================================= */

/* ---------- Lámina interactiva ---------- */
{
const Z={cab:["Cabeza","var(--z1)"],sup:["Línea superior","var(--z2)"],tro:["Tronco","var(--z3)"],del:["Pata delantera","var(--z4)"],tra:["Pata trasera","var(--z5)"]};
/* [nombre, zona, x, y, descripción, otras respuestas válidas, posición etiqueta (s=derecha, e=izquierda)] */
const P=[,
["Trufa","cab",53,150,"La punta de la nariz: sin pelo, normalmente húmeda y fría. Su dibujo es único en cada perro, como una huella dactilar.",["nariz"],'e'],
["Comisura labial","cab",80,175,"El ángulo de la boca, donde se unen el labio superior y el inferior.",["comisura"],'e'],
["Seno frontal","cab",96,104,"La zona de la frente, entre y por encima de los ojos. Debajo está la cavidad del hueso frontal.",["frente"],'e'],
["Nuca","cab",180,119,"La parte de atrás de la cabeza, donde empieza el cuello. Debajo está el hueso occipital.",[],'s'],
["Cruz","sup",239,157,"El punto más alto de la espalda, justo encima de los omóplatos. Ahí se mide la altura del perro.",[],'s'],
["Dorso","sup",317,171,"El tramo de la espalda detrás de la cruz. Debajo están las vértebras torácicas.",["espalda"],'s'],
["Lomo","sup",405,174,"La zona entre el dorso y la grupa. Debajo están las 7 vértebras lumbares.",[],'s'],
["Grupa","sup",493,164,"Desde el final del lomo hasta el nacimiento de la cola. Debajo están el sacro y la pelvis.",[],'s'],
["Cola","sup",581,155,"Formada por las vértebras caudales o coccígeas, en número variable.",["rabo"],'e'],
["Pecho","tro",194,263,"La parte delantera del tronco, entre las dos patas delanteras. Debajo está el esternón.",[],'e'],
["Tórax","tro",343,282,"El costado del tronco, sobre la caja torácica (13 pares de costillas).",["torax","costado"],'s'],
["Ijar","tro",444,255,"La zona blanda del costado entre la última costilla y el muslo. También se llama flanco.",["flanco","ijada"],'s'],
["Hombro","del",239,214,"La articulación entre la escápula (omóplato) y el húmero.",[],'s'],
["Brazo","del",245,286,"El tramo entre el hombro y el codo. Su hueso es el húmero.",[],'e'],
["Codo","del",269,315,"La articulación del húmero con el radio y el cúbito. Apunta hacia atrás.",[],'s'],
["Carpo","del",253,382,"Equivale a nuestra muñeca. Por debajo, la cara de detrás de la pata se llama palmar.",["muñeca"],'e'],
["Metacarpo","del",261,411,"El tramo entre el carpo y los dedos de la pata delantera: la \"mano\".",[],'s'],
["Rodilla","tra",493,299,"La articulación entre el fémur y la tibia, con la rótula delante. Apunta hacia delante.",["babilla"],'e'],
["Extremo del corvejón","tra",553,348,"La punta ósea de atrás del tarso: el calcáneo, donde se inserta el tendón de Aquiles.",["punta del corvejon","calcaneo"],'s'],
["Tarso","tra",545,380,"Equivale a nuestro tobillo; también se llama corvejón. Por debajo, la cara de detrás es plantar.",["tobillo","corvejon"],'s'],
["Metatarso","tra",530,410,"El tramo entre el tarso y los dedos de la pata trasera: el \"pie\".",[],'s']];
const N=Array.from({length:21},(_,i)=>i+1);
const svg=document.getElementById('exdog'),pts=document.getElementById('expts'),info=document.getElementById('exinfo'),list=document.getElementById('exlist'),zones=document.getElementById('exzones'),lblBox=document.getElementById('exlbl'),lblWrap=document.getElementById('exlblwrap'),cover=document.getElementById('excover');
const zc=n=>Z[P[n][1]][1];
pts.innerHTML=N.map(n=>{const[nm,,x,y,,,a]=P[n];
return `<text class="exname" data-l="${n}" x="${a==='s'?x+16:x-16}" y="${y+1}" text-anchor="${a==='s'?'start':'end'}" dominant-baseline="central">${nm}</text>`}).join('')+
N.map(n=>{const[,,x,y]=P[n];return `<g class="expt" data-n="${n}" tabindex="0" role="button" aria-label="Número ${n}"><circle cx="${x}" cy="${y}" r="17" fill="transparent" stroke="none" style="fill:transparent;stroke:none"/><circle cx="${x}" cy="${y}" r="12" stroke="${zc(n)}"/><text x="${x}" y="${y+.5}">${n}</text></g>`}).join('');
zones.innerHTML=Object.keys(Z).map(z=>`<button type="button" data-z="${z}" aria-pressed="false"><i style="background:${Z[z][1]}"></i>${Z[z][0]}</button>`).join('');
const {norm}=Anatomia;
const {shuffle}=Anatomia;
let mode='explore',sel=null,zone=null,deck=[],cur=null,score=0,tries=0,locked=false,seen=new Set(),peeked=new Set();
const pt=n=>pts.querySelector(`.expt[data-n="${n}"]`);
const clear=()=>pts.querySelectorAll('.expt').forEach(g=>g.classList.remove('on','ok','bad'));
const names=hot=>pts.querySelectorAll('.exname').forEach(t=>{const n=+t.dataset.l;t.classList.toggle('show',hot.includes(n)||(mode==='explore'&&lblBox.checked))});
const zchip=n=>`<span class="zc"><i style="background:${zc(n)}"></i>${Z[P[n][1]][0]}</span>`;
const dimZone=()=>{
svg.querySelectorAll('.shape').forEach(s=>s.classList.toggle('dim',!!zone&&s.dataset.z!==zone));
document.getElementById('extop').classList.toggle('dim',!!zone&&zone!=='sup');
pts.querySelectorAll('.expt').forEach(g=>g.classList.toggle('dim',!!zone&&P[g.dataset.n][1]!==zone));
zones.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.z===zone));};

const renderList=()=>{
list.innerHTML=Object.keys(Z).map(z=>`<div class="grp" style="margin-bottom:14px"><h3><i style="width:11px;height:11px;border-radius:3px;background:${Z[z][1]}"></i>${Z[z][0]}</h3><div class="chips">${N.filter(n=>P[n][1]===z).map(n=>`<button type="button" data-n="${n}" class="${n===sel&&mode==='explore'?'on':''} ${seen.has(n)&&n!==sel?'done':''} ${peeked.has(n)?'peek':''}"><span class="k">${n}</span><span class="nm">${P[n][0]}</span></button>`).join('')}</div></div>`).join('');};

const explore=n=>{
sel=n;seen.add(n);clear();pt(n).classList.add('on');names([n]);
info.innerHTML=`<div class="rg">${zchip(n)}</div><b class="n">${n}. ${P[n][0]}</b><p>${P[n][4]}</p><div class="row"><button type="button" class="nx sec" data-act="prev">← Anterior</button><button type="button" class="nx" data-act="fwd">Siguiente →</button></div>`;
renderList();};
const exploreIntro=()=>{sel=null;clear();names([]);
info.innerHTML=`<b class="n">Toca un número</b><p>Pulsa cualquier número de la silueta, o en la lista, para ver cómo se llama esa parte y dónde está.</p><p class="tip">Has visto ${seen.size} de 21 partes.</p>`;renderList();};

const pool=()=>N.filter(n=>!zone||P[n][1]===zone);
const head=()=>`<div class="score">Aciertos: ${score} de ${tries} · quedan ${deck.length+(cur?1:0)}</div>`;
const newRound=()=>{deck=shuffle(pool());score=0;tries=0;cur=null;next()};
const next=()=>{
locked=false;clear();names([]);
if(!deck.length){cur=null;
info.innerHTML=`<span class="big">Ronda terminada</span><p>Has acertado ${score} de ${tries} intentos${score===tries?'. ¡Perfecto!':'. Los fallados han vuelto a salir al final.'}</p><button type="button" class="nx" data-act="again">Otra ronda</button>`;return}
cur=deck.shift();
if(mode==='where'){info.innerHTML=head()+`<p style="margin:0">Toca el número de:</p><span class="big">${P[cur][0]}</span><p class="tip" style="font-size:14px">${zchip(cur)}</p>`}
else{pt(cur).classList.add('on');
info.innerHTML=head()+`<p style="margin:0">¿Cómo se llama el número <b>${cur}</b>, marcado en naranja?</p><form id="exform" autocomplete="off"><input id="exans" aria-label="Nombre de la parte" placeholder="Escribe el nombre…"><div class="row"><button type="button" class="nx sec" data-act="show">No lo sé</button><button type="submit" class="nx">Comprobar</button></div></form>`;
document.getElementById('exans').focus({preventScroll:true})}};
const result=(good,msg)=>{
const sc=info.querySelector('.score');if(sc)sc.textContent=`Aciertos: ${score} de ${tries} · quedan ${deck.length}`;
info.querySelector('form')?.remove();
info.insertAdjacentHTML('beforeend',`<p style="margin-top:10px"><b>${msg}</b> ${P[cur][4]}</p><button type="button" class="nx" data-act="next">Siguiente</button>`);
info.querySelector('[data-act=next]').focus({preventScroll:true});};
const where=n=>{
if(locked||!cur)return;locked=true;tries++;
const good=n===cur;if(good)score++;else deck.push(cur);
clear();pt(cur).classList.add('ok');if(!good)pt(n).classList.add('bad');names(good?[cur]:[cur,n]);
result(good,good?'¡Correcto!':`No: el ${n} es ${P[n][0].toLowerCase()}. ${P[cur][0]} es el ${cur} (en verde).`);};
const write=(txt,giveUp)=>{
if(locked||!cur)return;
const a=norm(txt);if(!giveUp&&!a)return;
locked=true;tries++;
const good=!giveUp&&[P[cur][0],...P[cur][5]].map(norm).includes(a);
if(good)score++;else deck.push(cur);
clear();pt(cur).classList.add(good?'ok':'bad');names([cur]);
result(good,good?`¡Correcto! Es ${P[cur][0].toLowerCase()}.`:`${giveUp?'Era':'No: es'} <b>${P[cur][0]}</b>${giveUp?'.':` (escribiste "${txt.replace(/[<>&"]/g,'')}").`}`);};

const setMode=m=>{mode=m;
document.querySelectorAll('#exseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
lblWrap.hidden=m!=='explore';
if(m==='explore'){sel?explore(sel):exploreIntro()}else{renderList();newRound()}};
const pick=n=>{if(mode==='explore')explore(n);else if(mode==='where')where(n)};

svg.addEventListener('click',e=>{const g=e.target.closest('.expt');if(g)pick(+g.dataset.n)});
svg.addEventListener('keydown',e=>{const g=e.target.closest('.expt');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(+g.dataset.n)}});
list.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(cover.checked&&!peeked.has(+b.dataset.n)){peeked.add(+b.dataset.n);b.classList.add('peek');return}
if(mode!=='explore')setMode('explore');explore(+b.dataset.n);
svg.scrollIntoView({behavior:'smooth',block:'nearest'})});
info.addEventListener('submit',e=>{e.preventDefault();write(document.getElementById('exans').value,false)});
info.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(!b)return;const act=b.dataset.act;
if(act==='next')next();else if(act==='again')newRound();else if(act==='show')write('',true);
else if(act==='prev'||act==='fwd'){const p=pool(),i=p.indexOf(sel);explore(p[(i+(act==='fwd'?1:-1)+p.length)%p.length])}});
document.getElementById('exseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
zones.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;zone=zone===b.dataset.z?null:b.dataset.z;dimZone();
if(mode==='explore'){if(sel&&zone&&P[sel][1]!==zone)sel=null;sel?explore(sel):exploreIntro()}else newRound()});
lblBox.addEventListener('change',()=>names(sel?[sel]:[]));
cover.addEventListener('change',()=>{list.classList.toggle('covered',cover.checked);peeked.clear();list.querySelectorAll('.peek').forEach(b=>b.classList.remove('peek'))});
setMode('explore');
}
