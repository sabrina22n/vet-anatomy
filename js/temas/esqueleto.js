/* =========================================================
   2. Esqueleto
   ========================================================= */

/* ---------- Lámina interactiva ---------- */
{
const REG={cabeza:'Cabeza',columna:'Columna vertebral',torax:'Tórax',mtor:'Miembro torácico',mpel:'Miembro pélvico'};
/* id: [nombre, zonas, descripción, truco, etiqueta [x,y,anclaje,px,py]] */
const B={
frontal:["Frontal",["cabeza"],"Forma la frente y el techo rostral del cráneo, entre los dos ojos. En su interior está el seno frontal.","Frontal = frente.",[735,74,'m',692,118]],
parietal:["Parietal",["cabeza"],"Es el techo del cráneo, detrás del frontal. Es par (derecho e izquierdo) y en la línea media forma la cresta sagital externa.","Parietal = pared (techo) del cráneo.",[655,30,'m',648,116]],
occipital:["Occipital",["cabeza"],"Cierra la parte caudal del cráneo. Tiene el agujero magno, por donde sale la médula espinal, y los cóndilos que se articulan con el atlas (1ª cervical).","Es el último hueso del cráneo: el que toca el cuello.",[590,52,'m',608,145]],
cigomatico:["Arcos cigomáticos",["cabeza"],"Puente óseo a cada lado de la cara, bajo la órbita. Lo forman el hueso cigomático y el proceso cigomático del temporal. Ahí se inserta el músculo masetero.","Es el \"pómulo\" del perro.",[680,232,'s',662,166]],
cervicales:["Vértebras cervicales",["columna"],"Las 7 vértebras del cuello. La 1ª se llama atlas (sostiene el cráneo) y la 2ª axis (permite girar la cabeza).","Siete, igual que las lumbares.",[540,90,'m',548,184]],
toracicas:["Vértebras torácicas",["columna"],"13 vértebras, cada una articulada con un par de costillas. Sus procesos espinosos son largos y forman la cruz.","13 torácicas = 13 pares de costillas.",[410,74,'m',410,197]],
lumbares:["Vértebras lumbares",["columna"],"7 vértebras, la base ósea del lomo. Tienen procesos transversos largos y planos.","Siete, igual que las cervicales.",[277,74,'m',277,199]],
sacras:["Vértebras sacras",["columna"],"3 vértebras fusionadas que forman el sacro. Se articulan con el ilion y forman el techo de la pelvis.","3 sacras fusionadas en un solo hueso.",[175,160,'e',210,208]],
caudales:["Vértebras caudales",["columna"],"Las vértebras de la cola, también llamadas coccígeas. Su número es variable (unas 20), por eso el total de huesos del perro varía.","Son las que cambian el total de 279 a 282 huesos.",[125,206,'e',166,228]],
costillas:["Costillas (caja torácica)",["torax"],"13 pares. Los 9 primeros son esternales (se unen al esternón con cartílago) y los 4 últimos asternales; el último par suele ser flotante.","9 + 4 = 13 pares.",[420,364,'e',400,300]],
esternon:["Esternón",["torax"],"Hueso ventral del tórax formado por 8 piezas (esternebras). La primera es el manubrio y la última termina en el proceso xifoides.","Cierra la caja torácica por abajo.",[420,398,'e',440,315]],
escapula:["Escápula",["mtor"],"Hueso plano y triangular del hombro, apoyado sobre las primeras costillas. Tiene una espina en su cara lateral. Se une al tronco solo por músculos: el perro no tiene clavícula funcional.","El omóplato.",[560,228,'s',478,214]],
humero:["Húmero",["mtor"],"Hueso del brazo. Arriba se articula con la escápula (hombro) y abajo con el radio y el cúbito (codo).","Brazo: un solo hueso.",[560,296,'s',486,298]],
radio:["Radio",["mtor"],"Hueso craneal del antebrazo. Es el que soporta casi todo el peso y se articula con el carpo.","Radio delante, cúbito detrás.",[560,372,'s',484,372]],
cubito:["Cúbito",["mtor"],"Hueso caudal del antebrazo (también llamado ulna). Su extremo proximal, el olécranon, forma la punta del codo.","El olécranon es el \"codo\" que notas al tacto.",[420,432,'e',468,365]],
carpo:["Carpo",["mtor"],"Equivale a la muñeca: 7 huesos cortos colocados en dos filas.","Carpo = muñeca, en la pata delantera.",[560,412,'s',485,415]],
metacarpo:["Metacarpo",["mtor"],"5 huesos metacarpianos (I a V) que forman la \"mano\". El I es corto y corresponde al espolón.","Meta-carpo: lo que va después del carpo.",[560,440,'s',495,436]],
falanges:["Falanges",["mtor","mpel"],"Los huesos de los dedos, en las cuatro patas: 3 por dedo (proximal, media y distal). La distal lleva la uña. El dedo I (espolón) solo tiene 2.","3 falanges por dedo, 2 en el espolón.",[560,468,'s',516,450]],
pelvis:["Pelvis",["mpel"],"Formada por los dos coxales (cada uno con ilion, isquion y pubis) unidos al sacro. En el acetábulo encaja la cabeza del fémur: la cadera.","Coxal = ilion + isquion + pubis.",[262,262,'s',213,236]],
femur:["Fémur",["mpel"],"Hueso del muslo, el más largo y fuerte del esqueleto. Se articula con la pelvis (cadera) y con la tibia (rodilla), donde está la rótula.","Muslo: un solo hueso, como el húmero.",[95,318,'e',224,292]],
perone:["Peroné",["mpel"],"También llamado fíbula. Hueso fino y lateral de la pierna, paralelo a la tibia. Casi no soporta peso.","Peroné = el fino.",[95,352,'e',213,372]],
tibia:["Tibia",["mpel"],"Hueso principal de la pierna, más grueso y medial. Soporta el peso y se articula con el fémur y el tarso.","Tibia = la gruesa.",[95,386,'e',226,372]],
tarso:["Tarso",["mpel"],"Equivale al tobillo (el corvejón): 7 huesos. El calcáneo forma la punta del corvejón, donde se inserta el tendón calcáneo (de Aquiles).","La \"rodilla al revés\" de la pata trasera es el tarso.",[95,420,'e',208,416]],
metatarso:["Metatarso",["mpel"],"Los metatarsianos del \"pie\": 4 principales (II a V). El I falta o es vestigial (espolón trasero, no siempre presente).","Meta-tarso: lo que va después del tarso.",[95,454,'e',218,436]]};
const IDS=Object.keys(B);

/* --- dibujo --- */
const G={},add=(id,...s)=>(G[id]??=[]).push(...s);
const f1=n=>Math.round(n*10)/10;
const P=d=>({t:'p',d}),C=(cx,cy,r)=>({t:'c',cx,cy,r}),R=(cx,cy,w,h,a=0,rx=3)=>({t:'r',cx,cy,w,h,a,rx}),K=d=>({t:'k',d});
const LB=(x1,y1,x2,y2,w)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L*w*.36,ny=dx/L*w*.36,r=w*.55;
return [P(`M${f1(x1+nx)} ${f1(y1+ny)}L${f1(x2+nx)} ${f1(y2+ny)}L${f1(x2-nx)} ${f1(y2-ny)}L${f1(x1-nx)} ${f1(y1-ny)}Z`),C(x1,y1,r),C(x2,y2,r)]};
const q=(a,c,b,t)=>(1-t)*(1-t)*a+2*(1-t)*t*c+t*t*b;
// columna
const cer=[],tor=[],lum=[];
for(let k=0;k<7;k++){const t=k/6,x=586-80*t,y=166+38*t;cer.push([x,y]);add('cervicales',R(f1(x),f1(y),12,10,-25.4))}
for(let k=0;k<13;k++){const x=492-13*k,y=202-6*Math.sin(Math.PI*k/12);tor.push([x,y]);const h=26-1.3*k,s=h*.35;
add('toracicas',R(x,f1(y),11,10,0,2),P(`M${x-2} ${f1(y-4)}L${x+2} ${f1(y-4)}L${f1(x+2-s)} ${f1(y-4-h)}L${f1(x-2-s)} ${f1(y-4-h)}Z`))}
for(let k=0;k<7;k++){const x=322-15*k,y=198+k;lum.push([x,y]);
add('lumbares',R(x,y,13,11,0,2),P(`M${x-2.5} ${y-4}L${x+2.5} ${y-4}L${x+5.5} ${y-13}L${x+.5} ${y-13}Z`))}
add('sacras',R(212,209,24,12,12,4));
for(let k=0;k<14;k++){const t=k/13,x=q(194,150,132,t),y=q(214,218,312,t),dx=2*(1-t)*(150-194)+2*t*(132-150),dy=2*(1-t)*(218-214)+2*t*(312-218),a=Math.atan2(dy,dx)*180/Math.PI;
add('caudales',R(f1(x),f1(y),f1(9-4*t),f1(8-4*t),f1(a),2))}
// tórax
for(let k=0;k<13;k++){const[x,y]=tor[k];let bx,by;
if(k<9){const t=k/8;bx=488-90*t;by=306+16*t}else{bx=x-22;by=304-(k-9)*15}
const cx=(x+bx)/2-(k<9?28:34),cy=(y+5+by)/2+(k<9?0:10);add('costillas',K(`M${x} ${f1(y+5)}Q${f1(cx)} ${f1(cy)} ${f1(bx)} ${f1(by)}`))}
for(let k=0;k<8;k++){const t=k/7;add('esternon',R(f1(488-90*t),f1(306+16*t),10,6,-10,2))}
// miembro torácico
add('escapula',P('M446 184L494 176Q500 220 508 256Q504 268 494 264Q470 224 446 184Z'));
add('cubito',...LB(462,326,476,402,8));
add('radio',...LB(480,342,488,404,10));
add('humero',...LB(500,264,472,332,14));
add('carpo',C(476,413,4),C(485,411,4),C(493,414,4),C(481,421,4),C(490,422,4));
add('metacarpo',...LB(488,428,502,444,7));
add('falanges',...LB(505,447,513,449,5),...LB(516,450,523,451,5),...LB(526,451,533,453,4.5));
// miembro pélvico
add('pelvis',P('M236 194Q250 196 252 206L222 240Q214 256 198 262L174 272Q164 270 166 260L190 246Q206 236 214 224Z'));
add('perone',...LB(226,346,200,400,5));
add('femur',...LB(208,254,240,330,14));
add('tibia',...LB(240,340,212,404,12));
add('tarso',...LB(196,402,205,415,7),C(212,413,4),C(207,421,4),C(216,421,4));
add('metatarso',...LB(212,428,224,444,7));
add('falanges',...LB(228,447,236,450,5),...LB(239,451,246,452,5),...LB(249,452,256,453,4.5));
// cabeza
add('occipital',P('M600 126Q610 118 624 118L630 148Q624 158 626 164L606 170Q594 150 600 126Z'));
add('parietal',P('M626 118Q646 100 676 104L674 132Q650 136 632 148Z'));
add('frontal',P('M678 104Q694 106 712 124L704 140Q690 128 676 132Z'));
add('cigomatico',P('M628 156Q660 170 692 150L694 158Q660 180 626 164Z'));

const el=(s,c)=>s.t==='p'?`<path class="${c}" d="${s.d}"/>`:s.t==='c'?`<circle class="${c}" cx="${s.cx}" cy="${s.cy}" r="${f1(s.r)}"/>`:s.t==='r'?`<rect class="${c}" x="${f1(s.cx-s.w/2)}" y="${f1(s.cy-s.h/2)}" width="${s.w}" height="${s.h}" rx="${s.rx}"${s.a?` transform="rotate(${s.a} ${s.cx} ${s.cy})"`:''}/>`:`<path class="${c==='o'?'os':c==='h'?'h':'fs'}" d="${s.d}"/>`;
const bone=id=>`<g class="bone" data-b="${id}" style="--zc:var(--r-${B[id][1][0]})" tabindex="0" role="button" aria-label="${B[id][0]}">${G[id].map(s=>el(s,'o')).join('')}${G[id].map(s=>el(s,'f')).join('')}</g>`;
const order=['costillas','cervicales','toracicas','lumbares','sacras','caudales','esternon','pelvis','perone','femur','tibia','tarso','metatarso','cubito','radio','escapula','humero','carpo','metacarpo','falanges'];
const skullBase='<path class="nb" d="M600 126Q640 96 712 122L750 136Q758 150 748 160L694 170Q660 176 626 166L606 170Q592 150 600 126Z"/><path class="nb" d="M622 172Q640 190 682 184L742 166Q748 168 746 174L684 196Q640 200 618 180Z"/>';
const lab=id=>{const[x,y,a,px,py]=B[id][4],sx=a==='m'?x:a==='s'?x-5:x+5,sy=a==='m'?y+5:y-4;
return `<g class="lbl" data-l="${id}"><line x1="${sx}" y1="${sy}" x2="${px}" y2="${py}"/><circle cx="${px}" cy="${py}" r="2.5" fill="currentColor"/><text x="${x}" y="${y}" text-anchor="${a==='m'?'middle':a==='s'?'start':'end'}">${B[id][0]}</text></g>`};
const svg=document.getElementById('skel');
const hit=id=>`<g data-hit="${id}">${G[id].map(sh=>el(sh,'h')).join('')}</g>`;
svg.innerHTML=`<line x1="20" y1="458" x2="780" y2="458" stroke="var(--line)" stroke-width="2"/><g class="hits">${IDS.map(hit).join('')}</g>`+order.map(bone).join('')+skullBase+['occipital','parietal','frontal','cigomatico'].map(bone).join('')+
`<circle cx="690" cy="141" r="7" fill="var(--bline)" pointer-events="none"/><g style="color:var(--mute)">${IDS.map(lab).join('')}</g>`;

/* --- estado y modos --- */
const info=document.getElementById('skinfo'),list=document.getElementById('sklist'),zone=document.getElementById('skzone'),lblBox=document.getElementById('sklbl'),lblWrap=document.getElementById('sklblwrap');
const bones=id=>svg.querySelectorAll(`.bone[data-b="${id}"]`);
const {shuffle}=Anatomia;
let mode='explore',sel=null,deck=[],cur=null,score=0,tries=0,locked=false,seen=new Set();
const pool=()=>IDS.filter(id=>zone.value==='all'||B[id][1].includes(zone.value));
const clear=()=>svg.querySelectorAll('.bone').forEach(g=>g.classList.remove('on','ok','bad'));
const mark=(id,c)=>bones(id).forEach(g=>g.classList.add(c));
const labels=hot=>{const all=mode==='explore'&&lblBox.checked,inPool=new Set(pool());
svg.querySelectorAll('.lbl').forEach(l=>{const id=l.dataset.l,h=hot.includes(id);l.classList.toggle('show',h||(all&&inPool.has(id)));l.classList.toggle('hot',h)})};
const ZB={cabeza:'#7fb0f0',columna:'#ff9a66',torax:'#5fd1a3',mtor:'#b794f6',mpel:'#f08cba'};
const regs=id=>B[id][1].map(r=>`<span style="color:${ZB[r]}">${REG[r]}</span>`).join(' · ');

const renderList=()=>{
const p=new Set(pool());
list.innerHTML=Object.keys(REG).filter(r=>zone.value==='all'||zone.value===r).map(r=>`<div class="grp" style="margin-bottom:12px;--c:var(--r-${r})"><h3><i class="dot"></i>${REG[r]}</h3><div class="chips">${IDS.filter(id=>B[id][1][0]===r||(zone.value===r&&B[id][1].includes(r))).filter(id=>p.has(id)).map(id=>`<button type="button" data-b="${id}" class="${id===sel?'on':''} ${seen.has(id)&&id!==sel?'done':''}">${B[id][0]}</button>`).join('')}</div></div>`).join('');
list.hidden=mode!=='explore';};

const explore=id=>{
sel=id;seen.add(id);clear();mark(id,'on');labels([id]);
const[n,,d,tip]=B[id];
info.innerHTML=`<div class="rg">${regs(id)}</div><b class="n">${n}</b><p>${d}</p><p class="tip"><b>Truco:</b> ${tip}</p>`;
renderList();};
const exploreIntro=()=>{sel=null;clear();labels([]);
info.innerHTML=`<b class="n">Toca un hueso</b><p>Pulsa cualquier hueso del esqueleto, o su nombre en la lista, para ver dónde está y un truco para recordarlo.</p><p class="tip">Has visto ${seen.size} de ${IDS.length} huesos.</p>`;renderList();};

const newRound=()=>{deck=shuffle(pool());score=0;tries=0;next()};
const head=()=>`<div class="score">Aciertos: ${score} de ${tries} · quedan ${deck.length+(cur?1:0)}</div>`;
const next=()=>{
locked=false;clear();labels([]);
if(!deck.length){cur=null;
info.innerHTML=`<span class="big">Ronda terminada</span><p>Has acertado ${score} de ${tries} intentos${score===tries?'. ¡Perfecto!':'. Los fallados ya los has repasado al final.'}</p><button type="button" class="nx" data-act="again">Otra ronda</button>`;return}
cur=deck.shift();
if(mode==='where'){info.innerHTML=head()+`<p style="margin:0">Toca en el esqueleto:</p><span class="big">${B[cur][0]}</span><p class="tip" style="font-size:14px">${regs(cur)}</p>`}
else{mark(cur,'on');
const others=shuffle(IDS.filter(id=>id!==cur)),near=others.filter(id=>B[id][1].some(r=>B[cur][1].includes(r))),opts=shuffle([cur,...[...new Set([...near,...others])].slice(0,3)]);
info.innerHTML=head()+`<p style="margin:0">¿Qué hueso está marcado en naranja?</p><div class="opts">${opts.map(id=>`<button type="button" data-o="${id}">${B[id][0]}</button>`).join('')}</div>`}};
const answer=id=>{
if(locked||!cur)return;locked=true;tries++;
const good=id===cur;if(good)score++;else deck.push(cur);
clear();mark(cur,'ok');if(!good)mark(id,'bad');labels(good?[cur]:[cur,id]);
info.querySelectorAll('.opts button').forEach(b=>{b.disabled=true;if(b.dataset.o===cur)b.classList.add('ok');else if(b.dataset.o===id)b.classList.add('bad')});
const sc=info.querySelector('.score');if(sc)sc.textContent=`Aciertos: ${score} de ${tries} · quedan ${deck.length}`;
info.insertAdjacentHTML('beforeend',`<p style="margin-top:10px"><b>${good?'¡Correcto!':`No: eso es ${B[id][0].toLowerCase()}.`}</b> ${good?B[cur][3]:`La respuesta era <b>${B[cur][0]}</b> (en verde). ${B[cur][3]}`}</p><button type="button" class="nx" data-act="next">Siguiente</button>`);
info.querySelector('[data-act=next]').focus({preventScroll:true});};

const setMode=m=>{mode=m;
document.querySelectorAll('#huesos .seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
lblWrap.hidden=m!=='explore';legend();
if(m==='explore'){sel?explore(sel):exploreIntro()}else{renderList();newRound()}};

const pick=id=>{if(mode==='explore')explore(id);else if(mode==='where')answer(id)};
svg.addEventListener('click',e=>{const g=e.target.closest('.bone,[data-hit]');if(g)pick(g.dataset.b||g.dataset.hit)});
svg.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.bone')){e.preventDefault();pick(e.target.closest('.bone').dataset.b)}});
list.addEventListener('click',e=>{const b=e.target.closest('button');if(b)explore(b.dataset.b)});
info.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.o)answer(b.dataset.o);else if(b.dataset.act==='next')next();else if(b.dataset.act==='again')newRound()});
document.querySelector('#huesos .seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
zone.addEventListener('change',()=>{if(sel&&!pool().includes(sel))sel=null;setMode(mode)});
const leg=document.getElementById('skleg');
function legend(){leg.innerHTML=Object.keys(REG).map(r=>`<button type="button" data-z="${r}" style="--c:var(--r-${r})" aria-pressed="${zone.value===r}"><i class="dot"></i>${REG[r]}</button>`).join('')}
leg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;zone.value=zone.value===b.dataset.z?'all':b.dataset.z;zone.dispatchEvent(new Event('change'))});
document.getElementById('skcol').addEventListener('change',e=>svg.classList.toggle('zonas',e.target.checked));
lblBox.addEventListener('change',()=>labels(sel?[sel]:[]));
setMode('explore');
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.esqueleto=[["¿Cuántas vértebras torácicas tiene el perro?",["7","13","3","12"],1,"Secuencia: 7 cervicales, 13 torácicas, 7 lumbares, 3 sacras y caudales variables."],
["¿Cuántos huesos tiene aproximadamente el gato?",["206","244","279","321"],1,"Unos 244; el perro entre 279 y 282, según la cola."],
["¿Qué hueso forma la punta del codo?",["Radio","Húmero","Cúbito (olécranon)","Escápula"],2,"El olécranon es el extremo proximal del cúbito."],
["¿Cuál es el hueso craneal del antebrazo, el que soporta más peso?",["Cúbito","Radio","Peroné","Tibia"],1,"Radio delante, cúbito detrás."],
["¿Qué hueso fino acompaña a la tibia en la pierna?",["Peroné","Cúbito","Fémur","Metatarso"],0,"El peroné (fíbula) es fino y lateral, y casi no carga peso."],
["¿Qué hueso del cráneo tiene el agujero magno?",["Frontal","Parietal","Occipital","Cigomático"],2,"El occipital cierra el cráneo por detrás y por el agujero magno sale la médula espinal."],
["El corvejón de la pata trasera corresponde al…",["Carpo","Tarso","Metatarso","Fémur"],1,"El corvejón es el tarso; su punta es el calcáneo."],
["¿Cuántos pares de costillas tiene el perro?",["12","13","9","7"],1,"13 pares, uno por cada vértebra torácica."],
["¿Qué huesos forman la pelvis?",["Los dos coxales y el sacro","El fémur y la tibia","Las vértebras lumbares","La escápula y el húmero"],0,"Cada coxal tiene ilion, isquion y pubis; se unen al sacro."],
["¿Cuál es el equivalente del húmero en la pata trasera?",["Tibia","Fémur","Peroné","Tarso"],1,"Brazo y muslo: un solo hueso cada uno, húmero y fémur."]];
