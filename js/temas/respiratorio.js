/* =========================================================
   6. Sistema respiratorio
   ========================================================= */

/* ---------- Lámina interactiva ---------- */
{
/* n: [nombre, color, tipo, [x,y] número, [x,y,anclaje] etiqueta, descripción, truco, formas] */
const S={
1:["Cavidad nasal","nar","Vía respiratoria alta",[185,140],[150,32,'middle'],"Dos cavidades separadas por el septo nasal. Dentro están los cornetes, láminas de hueso enrolladas cubiertas de mucosa que calientan, humedecen y filtran el aire. Al fondo está la zona del olfato.","Funciona como un radiador con filtro.",["M60 160 Q60 132 92 126 L248 106 Q288 100 302 122 L300 158 L262 166 L86 178 Q62 178 60 160 Z"]],
2:["Cavidad oral","ora","Vía digestiva (y jadeo)",[222,198],[180,300,'middle'],"La boca. Es la entrada de la comida, no del aire, aunque el perro respira por ella cuando jadea para refrescarse.","Debajo del paladar: nariz arriba, boca abajo.",["M92 192 L264 182 Q304 188 340 204 L352 214 Q300 213 250 210 L94 210 Q84 202 92 192 Z"]],
3:["Paladar blando","pbl","Separa nariz y boca",[316,180],[300,330,'middle'],"Continúa al paladar duro hacia atrás. Es tejido blando, sin hueso. Separa la nasofaringe (arriba) de la boca (abajo).","En los braquicéfalos es demasiado largo y estorba el paso del aire.",["M262 168 Q312 166 352 186 Q366 196 356 204 Q340 200 310 186 Q290 180 264 180 Z"]],
4:["Faringe","far","Cruce de aire y comida",[392,216],[460,26,'middle'],"El cruce que comparten el aire y la comida. Desde aquí el aire baja a la laringe y la comida va al esófago.","Faringe = el cruce de caminos.",["M384 172 Q404 180 410 206 L414 246 L396 252 Q382 236 372 218 Q366 206 358 204 Q368 194 360 186 Z"]],
5:["Laringe","lar","Vía respiratoria alta",[426,278],[426,372,'middle'],"La puerta de la tráquea: conecta la faringe con el árbol traqueobronquial. Está ventral a la faringe y caudal a la boca. Su tapa, la epiglotis (la punta que sube hacia la faringe), se cierra al tragar. Aquí están las cuerdas vocales.","Laringe = la puerta con tapa.",["M396 252 L414 246 L446 266 L444 296 L410 296 Q398 280 396 252 Z","M398 254 Q386 240 382 228 Q394 232 404 250 Z"]],
6:["Tráquea","tra","Vía respiratoria baja",[560,312],[560,404,'middle'],"Tubo que va por el cuello desde la laringe hasta la entrada del tórax, y se divide encima de la base del corazón. Anillos de cartílago en forma de C la mantienen abierta.","Tráquea abajo (ventral), esófago arriba (dorsal).",["M446 268 Q530 282 640 300 L640 333 Q530 314 444 296 Z"]],
7:["Esófago","eso","Vía digestiva",[560,246],[590,138,'middle'],"El tubo que lleva la comida de la faringe al estómago. No es respiratorio, pero va justo dorsal a la tráquea.","Esófago arriba (dorsal), tráquea abajo (ventral).",["M410 208 Q500 222 640 238 L640 264 Q500 248 414 240 Z"]],
8:["Nasofaringe","nfa","Vía respiratoria alta",[334,146],[300,16,'middle'],"La parte de la faringe que está caudal a la nariz y dorsal al paladar blando. Por aquí pasa el aire de la nariz a la faringe.","Naso-faringe: la faringe de la nariz, encima del paladar blando.",["M300 122 Q340 128 372 150 L384 176 Q370 182 358 184 Q318 166 300 160 Z"]],
9:["Paladar duro","pdu","Separa nariz y boca",[118,186],[70,290,'middle'],"El techo óseo de la boca y el suelo de la cavidad nasal. Separa la nariz de la boca.","Duro porque tiene hueso; detrás sigue el blando.",["M86 182 L262 170 L264 179 L88 191 Z"]]};
const N=[1,2,3,4,5,6,7,8,9],ORDER=[1,8,4,7,6,5,2,9,3];
const LC={nar:'#f2c94c',ora:'#f6a35c',pbl:'#f48fb1',far:'#5fd0f0',lar:'#9fa6f7',tra:'#e48aea',eso:'#5fd3a8',nfa:'#d6ae82',pdu:'#7fa8f5'};
const svg=document.getElementById('rshead'),dyn=document.getElementById('rsdyn'),info=document.getElementById('rsinfo'),list=document.getElementById('rslist');
const lblBox=document.getElementById('rslbl'),lblWrap=document.getElementById('rslblwrap');
const tTop=x=>268+(x-446)*.165,tBot=x=>296+(x-444)*.188;
let rings='';for(let x=458;x<640;x+=13)rings+=`M${x} ${(tTop(x)+2).toFixed(1)}L${x} ${(tBot(x)-2).toFixed(1)}`;
dyn.innerHTML=ORDER.map(n=>{const v=S[n];return `<g class="rsst" data-n="${n}" style="--c:var(--${v[1]})">${v[7].map(d=>`<path class="h" d="${d}"/>`).join('')}${v[7].map(d=>`<path class="m" d="${d}"/>`).join('')}</g>`}).join('')+
`<path class="rsdeco" d="M96 158 Q110 142 130 152 Q146 160 160 148 M150 138 Q170 124 190 136 Q206 146 222 132 M204 152 Q220 140 236 150 Q250 158 266 144 M240 124 Q256 114 272 122"/><path class="rsdeco" d="${rings}"/>`+
`<path class="rsway air" id="rswA" d="M22 150 L70 150 Q150 138 280 130 Q332 134 360 162 Q382 190 394 232 Q404 258 430 280 L630 316" marker-end="url(#rsahA)"/>`+
`<path class="rsway food" id="rswF" d="M22 202 L90 202 Q220 200 300 205 Q345 212 372 222 Q394 230 414 226 L630 252" marker-end="url(#rsahF)"/>`+
N.map(n=>{const v=S[n],[x,y]=v[3],[lx,ly,a]=v[4];return `<g class="rsl" data-n="${n}"><line x1="${x}" y1="${y}" x2="${lx}" y2="${ly<y?ly+5:ly-14}"/><text x="${lx}" y="${ly}" text-anchor="${a}">${v[0]}</text></g>`}).join('')+
N.map(n=>{const v=S[n],[x,y]=v[3];return `<g class="rsnum" data-n="${n}" style="--c:var(--${v[1]})" tabindex="0" role="button" aria-label="Número ${n}"><circle cx="${x}" cy="${y}" r="18" fill="transparent"/><circle class="v" cx="${x}" cy="${y}" r="12"/><text x="${x}" y="${y+.5}">${n}</text></g>`}).join('');
const {shuffle}=Anatomia;
let mode='explore',sel=null,deck=[],cur=null,score=0,tries=0,locked=false,seen=new Set();
const els=n=>svg.querySelectorAll(`.rsst[data-n="${n}"],.rsnum[data-n="${n}"]`);
const clear=()=>svg.querySelectorAll('.rsst,.rsnum').forEach(g=>g.classList.remove('on','ok','bad'));
const mark=(n,c)=>els(n).forEach(g=>g.classList.add(c));
const labels=hot=>svg.querySelectorAll('.rsl').forEach(l=>{const n=+l.dataset.n,h=hot.includes(n);l.classList.toggle('show',h||(mode==='explore'&&lblBox.checked));l.classList.toggle('hot',h)});
const chip=n=>`<span class="zc"><i style="background:${LC[S[n][1]]}"></i><span style="color:${LC[S[n][1]]}">${S[n][2]}</span></span>`;
const renderList=()=>{list.hidden=mode!=='explore';
list.innerHTML=`<div class="grp"><h3>Las 9 estructuras</h3><div class="chips">${N.map(n=>`<button type="button" data-n="${n}" style="--c:var(--${S[n][1]})" class="${n===sel?'on':''} ${seen.has(n)&&n!==sel?'done':''}"><span class="k">${n}</span>${S[n][0]}</button>`).join('')}</div></div>`};
const explore=n=>{sel=n;seen.add(n);clear();mark(n,'on');labels([n]);const v=S[n];
info.innerHTML=`<div class="rg">${chip(n)}</div><b class="n">${n}. ${v[0]}</b><p>${v[5]}</p><p class="tip"><b>Truco:</b> ${v[6]}</p><div class="row"><button type="button" class="nx sec" data-act="prev">← Anterior</button><button type="button" class="nx" data-act="fwd">Siguiente →</button></div>`;renderList()};
const intro=()=>{sel=null;clear();labels([]);
info.innerHTML=`<b class="n">Toca una zona</b><p>Pulsa cualquier zona de color o su número para ver qué es. El aire entra por la <b>nariz</b> (a la izquierda) y la comida por la <b>boca</b>.</p><p class="tip">Has visto ${seen.size} de 9 estructuras.</p>`;renderList()};
const head=()=>`<div class="score">Aciertos: ${score} de ${tries} · quedan ${deck.length+(cur?1:0)}</div>`;
const newRound=()=>{deck=shuffle(N);score=0;tries=0;cur=null;next()};
const next=()=>{locked=false;clear();labels([]);
if(!deck.length){cur=null;info.innerHTML=`<span class="big">Ronda terminada</span><p>Has acertado ${score} de ${tries} intentos${score===tries?'. ¡Perfecto!':'. Los fallados han vuelto a salir al final.'}</p><button type="button" class="nx" data-act="again">Otra ronda</button>`;return}
cur=deck.shift();
if(mode==='where'){info.innerHTML=head()+`<p style="margin:0">Toca en la cabeza:</p><span class="big">${S[cur][0]}</span><p class="tip" style="font-size:14px">${chip(cur)}</p>`}
else{mark(cur,'on');const opts=shuffle([cur,...shuffle(N.filter(n=>n!==cur)).slice(0,3)]);
info.innerHTML=head()+`<p style="margin:0">¿Qué estructura está marcada en naranja?</p><div class="opts">${opts.map(n=>`<button type="button" data-o="${n}">${S[n][0]}</button>`).join('')}</div>`}};
const answer=n=>{if(locked||!cur)return;locked=true;tries++;const good=n===cur;if(good)score++;else deck.push(cur);
clear();mark(cur,'ok');if(!good)mark(n,'bad');labels(good?[cur]:[cur,n]);
info.querySelectorAll('.opts button').forEach(b=>{b.disabled=true;if(+b.dataset.o===cur)b.classList.add('ok');else if(+b.dataset.o===n)b.classList.add('bad')});
const sc=info.querySelector('.score');if(sc)sc.textContent=`Aciertos: ${score} de ${tries} · quedan ${deck.length}`;
info.insertAdjacentHTML('beforeend',`<p style="margin-top:10px"><b>${good?'¡Correcto!':`No: eso es ${S[n][0].toLowerCase()}.`}</b> ${good?S[cur][6]:`La respuesta era <b>${S[cur][0]}</b> (en verde). ${S[cur][6]}`}</p><button type="button" class="nx" data-act="next">Siguiente</button>`);
info.querySelector('[data-act=next]').focus({preventScroll:true})};
const setMode=m=>{mode=m;document.querySelectorAll('#rsseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
lblWrap.hidden=m!=='explore';if(m==='explore'){sel?explore(sel):intro()}else{renderList();newRound()}};
const pick=n=>{if(mode==='explore')explore(n);else if(mode==='where')answer(n)};
svg.addEventListener('click',e=>{const g=e.target.closest('[data-n]');if(g&&!g.classList.contains('rsl'))pick(+g.dataset.n)});
svg.addEventListener('keydown',e=>{const g=e.target.closest('.rsnum');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(+g.dataset.n)}});
list.addEventListener('click',e=>{const b=e.target.closest('button');if(b)explore(+b.dataset.n)});
info.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.o)answer(+b.dataset.o);else if(b.dataset.act==='next')next();else if(b.dataset.act==='again')newRound();
else if(b.dataset.act==='prev'||b.dataset.act==='fwd')explore(((sel||1)-1+(b.dataset.act==='fwd'?1:8))%9+1)});
document.getElementById('rsseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
document.getElementById('rsair').addEventListener('change',e=>document.getElementById('rswA').classList.toggle('show',e.target.checked));
document.getElementById('rsfood').addEventListener('change',e=>document.getElementById('rswF').classList.toggle('show',e.target.checked));
document.getElementById('rscol').addEventListener('change',e=>svg.classList.toggle('nocol',!e.target.checked));
lblBox.addEventListener('change',()=>labels(sel?[sel]:[]));
setMode('explore');
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.respiratorio=[["¿Dónde se produce el intercambio gaseoso?",["En la tráquea","En los alvéolos","En la laringe","En los bronquios principales"],1,"Los alvéolos son la unidad funcional más pequeña del pulmón: ahí el oxígeno pasa a la sangre y sale el CO₂."],
["¿Cuál es el orden correcto del aire?",["Nariz → laringe → faringe → tráquea → bronquios → pulmones","Nariz → faringe → laringe → tráquea → bronquios → pulmones","Nariz → faringe → tráquea → laringe → bronquios → pulmones","Boca → esófago → tráquea → pulmones"],1,"\"No Fumes, La Tos Bloquea Pulmones\": Nariz, Faringe, Laringe, Tráquea, Bronquios, Pulmones."],
["¿Qué estructura se cierra al tragar para que la comida no vaya a los pulmones?",["El paladar duro","La epiglotis","Los cornetes","La carina"],1,"La epiglotis es la tapa de la laringe."],
["La nasofaringe está…",["Ventral al paladar blando","Caudal a la nariz y dorsal al paladar blando","Dentro de la tráquea","Craneal a la nariz"],1,"Es la faringe de la nariz: caudal a la nariz y encima (dorsal) del paladar blando."],
["La laringe se sitúa…",["Dorsal a la faringe y craneal a la boca","Ventral a la faringe y caudal a la boca","Dentro del tórax","Dorsal al esófago"],1,"Ventral a la faringe y caudal a la boca; conecta la faringe con el árbol traqueobronquial."],
["¿Qué va dorsal (por encima) en el cuello?",["La tráquea","El esófago","La laringe","Los bronquios"],1,"El esófago va dorsal y la tráquea ventral."],
["¿Qué pulmón es más grande y por qué?",["El izquierdo, porque el corazón está a la derecha","El derecho, por la posición desviada del corazón","Son iguales","El izquierdo, porque tiene más lóbulos"],1,"El corazón está desviado a la izquierda y le quita sitio al pulmón izquierdo."],
["¿Qué lóbulos tiene el pulmón derecho?",["Craneal y caudal","Craneal, medio, caudal y accesorio","Craneal, medio y caudal","Solo uno"],1,"Derecho 4: craneal, medio, caudal y accesorio. Izquierdo 2: craneal (con porción craneal y caudal) y caudal."],
["¿Qué ocurre al contraerse el diafragma?",["Sube y sale el aire","Baja, el pecho se agranda y entra el aire","Se cierra la laringe","Se para la respiración"],1,"Contrae = Coge aire. Al relajarse sube y el aire sale."],
["¿Qué tres alteraciones forman el síndrome braquicefálico?",["Paladar blando elongado, narinas estenóticas y sáculos laríngeos evertidos","Colapso traqueal, neumonía y tos","Megaesófago, reflujo y vómitos","Paladar duro corto, tráquea ancha y pulmones grandes"],0,"N·P·S: Narinas estrechas, Paladar largo, Sáculos evertidos."],
["En el colapso traqueal, ¿qué radiografía detecta el colapso torácico?",["La hecha en inspiración","La hecha en espiración","Una ecografía abdominal","Ninguna"],1,"ICE-T: Inspiración → Cervical, Espiración → Torácico."],
["¿Cuál es el tratamiento del colapso traqueal?",["Antibióticos tres semanas","Una prótesis que mantenga el diámetro de la tráquea","Resección del paladar blando","Dieta baja en sodio"],1,"Se coloca una prótesis para que la tráquea no se aplaste."],
["¿Qué perro tiene más riesgo de colapso traqueal?",["Un pastor alemán joven","Un perro de raza pequeña de mediana edad","Un gato persa","Un bóxer cachorro"],1,"Razas pequeñas de mediana edad, como yorkshire, chihuahua o pomerania."],
["¿Cuál es una causa de neumonía química?",["Megaesófago","Inhalación de humo","Parálisis laríngea","Reflujo gastroesofágico"],1,"Química: humo o hidrocarburos como la gasolina. Las otras son causas de neumonía por aspiración."],
["¿Cuánto tiempo se mantienen los antibióticos en la neumonía?",["Tres días","Una semana","Al menos tres semanas o hasta que la radiografía muestre el tórax limpio","Solo mientras haya fiebre"],2,"Al menos tres semanas, o hasta que el seguimiento radiológico muestre el tórax limpio."],
["¿Cuál es la frecuencia respiratoria normal de un perro en reposo?",["5–10 por minuto","15–30 por minuto","60–80 por minuto","100 por minuto"],1,"Entre 15 y 30. Si dormido supera claramente las 30–40 de forma habitual, hay que consultar."]];
