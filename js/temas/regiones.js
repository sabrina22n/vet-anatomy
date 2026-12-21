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
["Respecto a la nariz, el ojo es…",["Rostral","Craneal","Caudal","Ventral"],2,"Dentro de la cabeza, lo que se aleja del hocico es caudal."],
["En la pata trasera, por debajo del tarso, ¿cómo se llama la cara de detrás?",["Palmar","Caudal","Plantar","Dorsal"],2,"Plantar, como la planta del pie. Palmar es en la pata delantera."],
["En la pata delantera, por debajo del carpo, ¿cómo se llama la cara de delante?",["Craneal","Dorsal","Palmar","Rostral"],1,"Por debajo del carpo o del tarso, delante es dorsal, como el dorso de la mano. Por encima sería craneal."],
["En la pata delantera, por encima del carpo, ¿cómo se llama la cara de detrás?",["Palmar","Plantar","Caudal","Ventral"],2,"Por encima del carpo o del tarso, detrás es caudal en las dos patas. Palmar solo se usa por debajo del carpo."],
["En la pata trasera, por debajo del tarso, ¿cómo se llama la cara de delante?",["Dorsal","Craneal","Plantar","Proximal"],0,"Por debajo del carpo o del tarso, delante es siempre dorsal, en las cuatro patas."],
["¿Qué línea marca el cambio de nombre de las caras de la pata?",["El codo y la rodilla","El carpo y el tarso","La unión con el tronco","Los dedos"],1,"Por encima del carpo (delantera) o del tarso (trasera): craneal / caudal. Por debajo: dorsal / palmar o plantar."],
["¿Cuál es el opuesto de dorsal en el cuerpo?",["Caudal","Lateral","Ventral","Distal"],2,"Dorsal = hacia el lomo; ventral = hacia el vientre."],
["¿Cuál es el opuesto de craneal?",["Rostral","Caudal","Ventral","Proximal"],1,"Craneal = hacia la cabeza; caudal = hacia la cola (cauda en latín)."],
["¿Cuál es el opuesto de medial?",["Lateral","Distal","Axial","Ventral"],0,"Medial = hacia el plano medio; lateral = hacia el flanco."],
["¿Cuál es el opuesto de proximal?",["Medial","Caudal","Distal","Abaxial"],2,"Proximal = cerca de la unión con el cuerpo; distal = lejos."],
["La almohadilla de la pata trasera está en la cara…",["Palmar y proximal","Plantar y distal","Dorsal y distal","Caudal y proximal"],1,"Está detrás y por debajo del tarso (plantar) y lejos del cuerpo (distal)."],
["La almohadilla de la pata delantera está en la cara…",["Palmar y distal","Plantar y distal","Dorsal y proximal","Caudal y distal"],0,"Detrás y por debajo del carpo en la pata delantera es palmar; y está lejos del cuerpo: distal."],
["El lomo respecto a la tripa es…",["Ventral","Craneal","Dorsal","Lateral"],2,"Dorsal viene de dorso, espalda: piensa en la aleta dorsal del tiburón."],
["La tripa respecto al lomo es…",["Ventral","Caudal","Medial","Dorsal"],0,"Ventral viene de vientre: hacia abajo en el perro de pie."],
["La cola respecto a las costillas es…",["Craneal","Caudal","Distal","Dorsal"],1,"Caudal viene de cauda, cola en latín: hacia la cola."],
["El cuello respecto al abdomen es…",["Caudal","Rostral","Craneal","Proximal"],2,"Fuera de la cabeza, lo que está más cerca de la cabeza es craneal. Rostral solo se usa dentro de la cabeza."],
["Dentro de la cabeza, la nariz respecto a los ojos es…",["Craneal","Rostral","Caudal","Dorsal"],1,"Dentro de la cabeza se dice rostral (de rostrum, hocico): más cerca del hocico."],
["Las orejas respecto a la nariz son…",["Rostrales","Caudales","Craneales","Distales"],1,"Dentro de la cabeza, lo que se aleja del hocico es caudal."],
["Los dedos respecto al codo son…",["Proximales","Craneales","Distales","Mediales"],2,"Están más lejos de la unión de la pata con el cuerpo: distales."],
["El hombro respecto al carpo es…",["Proximal","Distal","Caudal","Plantar"],0,"Está más cerca de la unión con el cuerpo: proximal."],
["El esternón respecto a las costillas está en posición…",["Lateral","Dorsal","Medial","Caudal"],2,"El esternón está en la línea del centro (plano medio); las costillas se van hacia los flancos."],
["La cara externa del muslo, la que ves desde el lado, es…",["Medial","Lateral","Axial","Plantar"],1,"Lateral = hacia el lado, alejándose del plano medio."],
["¿Cómo se llama el plano que divide al animal en mitad derecha e izquierda?",["Plano transversal","Plano dorsal","Plano medio (sagital)","Plano parasagital"],2,"El plano medio o sagital. Medial y lateral se miden respecto a él."],
["Un plano paralelo al plano medio, pero desplazado hacia un lado, se llama…",["Transversal","Parasagital o parameridiano","Dorsal","Axial"],1,"Parasagital o parameridiano: paralelo al medio, sin pasar por el centro."],
["En los dedos, ¿qué término indica cerca del eje central de la pata?",["Medial","Proximal","Axial","Dorsal"],2,"Axial = cerca del eje; abaxial = lejos del eje. Se usa en los dedos."],
["En los dedos, ¿qué término indica lejos del eje central?",["Abaxial","Lateral","Distal","Palmar"],0,"Abaxial es el opuesto de axial."],
["¿Por qué se dice que los términos de posición son relativos?",["Porque cambian según la raza","Porque siempre comparan una estructura con otra","Porque solo valen con el animal tumbado","Porque cada autor usa los suyos"],1,"Algo es más dorsal que otra cosa, o más distal que otra: siempre es una comparación."],
["¿Qué pareja de términos indica cerca o lejos de la superficie del cuerpo?",["Superficial / profundo","Medial / lateral","Proximal / distal","Dorsal / ventral"],0,"Superficial = cerca de la superficie; profundo = más adentro. También se usan externo / interno."],
["¿Qué término es incorrecto para describir algo en el tronco del perro?",["Craneal","Dorsal","Rostral","Caudal"],2,"Rostral solo se usa dentro de la cabeza. En el tronco se dice craneal."],
["Proximal y distal se usan…",["Solo en las patas delanteras","Solo en las patas traseras","Igual en las cuatro patas","Solo en la cabeza"],2,"Se usan igual en las cuatro extremidades: cerca o lejos de la unión con el cuerpo."]];
