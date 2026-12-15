/* =========================================================
   1. Regiones anatómicas y términos de posición
   ========================================================= */

/* ---------- Lámina interactiva ---------- */
{
const T={
dorsal:["Dorsal","Más cerca del lomo o dorso del animal. Su opuesto es ventral."],
ventral:["Ventral","Más cerca del vientre. Su opuesto es dorsal."],
craneal:["Craneal","Más cerca de la cabeza. Su opuesto es caudal."],
caudal:["Caudal","Más cerca de la cola. Dentro de la cabeza, también es lo que se aleja del hocico."],
rostral:["Rostral","Solo para estructuras de la cabeza: más cerca del hocico. Fuera de la cabeza se dice craneal."],
medial:["Medial","Más cerca del plano medio (sagital), la línea discontinua que divide al animal en mitad derecha e izquierda."],
lateral:["Lateral","Más cerca del flanco, alejándose del plano medio. Su opuesto es medial."],
proximal:["Proximal","En la extremidad, más cerca de la unión con el cuerpo. Su opuesto es distal. Se usa igual en las cuatro patas."],
distal:["Distal","En la extremidad, más lejos de la unión con el cuerpo. Su opuesto es proximal. Se usa igual en las cuatro patas."],
cranealpata:["Craneal (en la pata)","Por encima del carpo o del tarso, la cara de delante de la pata se llama craneal, en las dos extremidades."],
caudalpata:["Caudal (en la pata)","Por encima del carpo o del tarso, la cara de detrás de la pata se llama caudal, en las dos extremidades."],
dorsalpata:["Dorsal (en la pata)","Por debajo del carpo o del tarso, la cara de delante de la pata se llama dorsal, en las dos extremidades."],
palmar:["Palmar","Por debajo del carpo, la cara de detrás de la pata delantera. Piensa en la palma de la mano."],
plantar:["Plantar","Por debajo del tarso, la cara de detrás de la pata trasera. Piensa en la planta del pie."]};
const F={dorsal:1,ventral:1,craneal:2,caudal:2,rostral:2,medial:3,lateral:3,proximal:4,distal:4,cranealpata:5,caudalpata:5,dorsalpata:5,palmar:5,plantar:5};
const FN={1:'Arriba / abajo',2:'Cabeza / cola',3:'Centro / lado',4:'En la pata: cerca / lejos',5:'Caras de la pata'};
const OPP={dorsal:'ventral',ventral:'dorsal',craneal:'caudal',caudal:'craneal',rostral:'caudal',medial:'lateral',lateral:'medial',proximal:'distal',distal:'proximal',cranealpata:'caudalpata',caudalpata:'cranealpata',dorsalpata:'palmar',palmar:'dorsalpata',plantar:'dorsalpata'};
const ETY={dorsal:'<em>Dorso</em> = espalda. Piensa en la aleta dorsal del tiburón: siempre arriba.',ventral:'<em>Vientre</em>: la tripa, abajo.',craneal:'<em>Cráneo</em>: hacia la cabeza.',caudal:'<em>Cauda</em> = cola en latín.',rostral:'<em>Rostrum</em> = pico u hocico en latín.',medial:'<em>Medio</em>: hacia la línea del centro.',lateral:'<em>Lado</em>: hacia el flanco.',proximal:'<em>Próximo</em> = cerca del cuerpo.',distal:'<em>Distante</em> = lejos del cuerpo.',cranealpata:'Igual que en el cuerpo: delante = hacia la cabeza.',caudalpata:'Igual que en el cuerpo: detrás = hacia la cola.',dorsalpata:'Como el <em>dorso</em> de la mano.',palmar:'La <em>palma</em> de la mano.',plantar:'La <em>planta</em> del pie.'};
const box=document.getElementById('terms'),def=document.getElementById('def'),dog=document.getElementById('dog');
const C=k=>`var(--f${F[k]})`;
box.innerHTML=[1,2,3,4,5].map(f=>`<div class="fam"><span>${FN[f]}</span>${Object.keys(T).filter(k=>F[k]===f).map(k=>`<button type="button" data-k="${k}" style="--c:var(--f${f})">${T[k][0]}</button>`).join('')}</div>`).join('');
const paint=(k,col)=>{dog.querySelectorAll('g[data-t]').forEach(g=>{const t=g.dataset.t,on=t===k,c=on&&col?col:C(t);
g.querySelectorAll('.a').forEach(e=>{e.setAttribute('stroke',c);e.setAttribute('stroke-opacity',on?1:.35);e.setAttribute('stroke-width',on?3.5:2.5)});
g.querySelectorAll('.r').forEach(e=>e.setAttribute('stroke',on?c:'transparent'));
g.querySelectorAll('text').forEach(e=>{e.setAttribute('fill',on?c:'var(--mute)');e.setAttribute('font-weight',on?'700':'400')});});};
let mode='explore',queue=[],cur=null,score=0,tries=0,locked=false;const missed=new Set();
const btns=()=>box.querySelectorAll('button');
const sel=k=>{btns().forEach(b=>{b.classList.remove('ok','bad');b.classList.toggle('on',b.dataset.k===k)});paint(k);
const o=OPP[k];def.style.setProperty('--c',C(k));def.style.setProperty('--oc',C(o));
def.innerHTML=`<span class="fl">${FN[F[k]]}</span><b>${T[k][0]}</b>${T[k][1]}<p class="ety">Para recordarlo: ${ETY[k]}</p><button type="button" class="opp" data-k="${o}">Ver su opuesto: ${T[o][0]}</button>`;};
const ask=()=>{locked=false;btns().forEach(b=>b.classList.remove('on','ok','bad'));def.style.setProperty('--c','var(--acc)');
if(!queue.length){paint(null);def.innerHTML=`<b>${score} de ${tries} a la primera</b><p style="margin:0">${score===tries?'Perfecto: los dominas todos.':'Los fallados ya han vuelto a salir. Haz otra ronda para afianzarlos.'}</p><button type="button" class="nx" data-a="again">Otra ronda</button>`;return}
cur=queue[0];paint(cur,'var(--acc)');
def.innerHTML=`<div class="score">Quedan ${queue.length} · aciertos a la primera: ${score}</div><b>¿Qué término marca el naranja?</b><p style="margin:0">Mira la flecha o la zona resaltada en el perro y pulsa su nombre arriba.</p>`};
const answer=k=>{if(locked)return;locked=true;const ok=k===cur;
if(!missed.has(cur)){tries++;if(ok)score++}
if(!ok){missed.add(cur);queue.push(cur)}queue.shift();
btns().forEach(b=>{if(b.dataset.k===cur)b.classList.add('ok');else if(b.dataset.k===k)b.classList.add('bad')});
paint(cur,'var(--ok)');
def.innerHTML=`<b>${ok?'Correcto':'Era '+T[cur][0]}</b>${T[cur][1]}<p class="ety">Para recordarlo: ${ETY[cur]}</p><button type="button" class="nx" data-a="next">${queue.length?'Siguiente':'Ver resultado'}</button>`};
const setMode=m=>{mode=m;document.querySelectorAll('#rgseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));dog.classList.toggle('q',m==='quiz');
if(m==='quiz'){queue=Object.keys(T).sort(()=>Math.random()-.5);score=0;tries=0;missed.clear();ask()}else sel('dorsal')};
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode==='explore'?sel(b.dataset.k):answer(b.dataset.k)});
def.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k)sel(b.dataset.k);if(b.dataset.a==='next')ask();if(b.dataset.a==='again')setMode('quiz')});
document.getElementById('rgseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
setMode('explore');
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.regiones=[["En la pata delantera, por debajo del carpo, ¿cómo se llama la cara de detrás?",["Caudal","Plantar","Palmar","Ventral"],2,"Por debajo del carpo, la cara posterior de la pata anterior es palmar. Plantar es en la pata posterior; por encima del carpo se diría caudal."],
["¿Qué término solo se usa para estructuras de la cabeza?",["Craneal","Rostral","Dorsal","Axial"],1,"Rostral significa más cerca del hocico y solo se usa en la cabeza."],
["Un hueso del brazo está más cerca de la unión con el cuerpo que otro. ¿Cómo se describe?",["Medial","Craneal","Distal","Proximal"],3,"Proximal es lo más cercano a la unión de la extremidad con el cuerpo."],
["En la pata trasera, por encima del tarso, ¿cómo se llama la cara de delante?",["Dorsal","Craneal","Plantar","Rostral"],1,"Por encima del carpo o del tarso, delante es craneal. Por debajo sería dorsal."],
["¿Qué término describe algo más cerca del flanco, lejos del plano medio?",["Medial","Lateral","Axial","Ventral"],1,"Lateral es hacia el flanco; medial es hacia el plano medio (sagital)."],
["Respecto a la nariz, el ojo es…",["Rostral","Craneal","Caudal","Ventral"],2,"Dentro de la cabeza, lo que se aleja del hocico es caudal."]];
