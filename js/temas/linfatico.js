/* =========================================================
   5. Sistema linfático
   ========================================================= */

/* ---------- Lámina interactiva ---------- */
{
/* id: [nombre, otro nombre, tipo g|b|t, x, y, etiqueta [x,y,anclaje], descripción, truco] */
const L={
mandibular:["Ganglios mandibulares","o submandibulares","g",150,192,[50,222,'start'],"Debajo de la mandíbula, cerca de su ángulo. Recogen la linfa de la cabeza y la boca.","Mandíbula → mandibulares."],
prescapular:["Ganglios prescapulares","o cervicales superficiales","g",205,205,[196,290,'end'],"Delante de la escápula, en la base del cuello.","Pre-escapular = delante del omóplato."],
axilar:["Ganglios axilares","","g",286,286,[300,345,'start'],"En la axila, entre la pata delantera y el tórax.","Axila = el sobaco del perro."],
inguinal:["Ganglios inguinales superficiales","","g",480,292,[470,372,'end'],"En la ingle, entre el abdomen y la cara interna del muslo.","Inguinal = ingle."],
popliteo:["Ganglios poplíteos","","g",548,318,[572,300,'start'],"Detrás de la rodilla, en la parte trasera de la pata de atrás.","Poplíteo = la corva, detrás de la rodilla."],
bazo:["Bazo","","b",385,238,[400,138,'middle'],"Órgano blando, alargado y muy vascularizado, en la parte craneal izquierda del abdomen, unido a la curvatura mayor del estómago. Reserva sangre, retira glóbulos rojos viejos y microorganismos, y produce linfocitos.","Su aumento de tamaño se llama esplenomegalia."],
timo:["Timo","","t",262,232,[262,130,'middle'],"En el tórax, delante del corazón. Madura los linfocitos T. Es más importante en el animal joven: se contrae desde la pubertad y puede desaparecer.","T de timo, T de linfocitos T."]};
const ids=Object.keys(L),gIds=ids.filter(k=>L[k][2]==='g');
const pts=document.getElementById('lfpts'),info=document.getElementById('lfinfo'),lbl=document.getElementById('lflbl');
const shape={bazo:`<rect x="362" y="186" width="48" height="104" rx="20" fill="transparent"/><path class="m" fill="var(--baz)" stroke="var(--baz)" d="M378 196 Q396 192 397 216 L393 268 Q389 286 376 283 Q367 279 371 260 L374 216 Q372 198 378 196 Z"/>`,
timo:`<ellipse cx="262" cy="232" rx="32" ry="16" transform="rotate(40 262 232)" fill="transparent"/><ellipse class="m" cx="262" cy="232" rx="26" ry="8" transform="rotate(40 262 232)" fill="var(--tim)" stroke="var(--tim)"/>`};
pts.innerHTML=ids.map(k=>{const v=L[k],[lx,ly,an]=v[5],g=v[2]==='g';
return `<g class="lfl" data-id="${k}"><line x1="${v[3]}" y1="${v[4]}" x2="${lx}" y2="${ly-5}"/><text x="${lx}" y="${ly+(ly<v[4]?-4:10)}" text-anchor="${an}">${v[0].replace(/^Ganglios (.)/,(m,c)=>c.toUpperCase())}</text></g>`}).join('')+
ids.map(k=>{const v=L[k],g=v[2]==='g';
return `<g class="lfpt ${g?'g':'o'}" data-id="${k}" tabindex="0" role="button" aria-label="${g?'Ganglio '+(gIds.indexOf(k)+1):v[0]}">${g?`<circle cx="${v[3]}" cy="${v[4]}" r="22" fill="transparent"/><circle class="m" cx="${v[3]}" cy="${v[4]}" r="14"/><text x="${v[3]}" y="${v[4]}">${gIds.indexOf(k)+1}</text>`:shape[k]}</g>`}).join('');
const el=k=>pts.querySelector(`.lfpt[data-id="${k}"]`),lab=k=>pts.querySelector(`.lfl[data-id="${k}"]`);
const kind=k=>{const [t,c]=({g:['Ganglio palpable','#b794f6'],b:['Órgano linfático · abdomen','#f783ac'],t:['Órgano linfático · tórax','#68d391']})[L[k][2]];return `<i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c};margin-right:6px"></i><span style="color:${c}">${t}</span>`};
const clear=()=>pts.querySelectorAll('.lfpt').forEach(p=>p.classList.remove('on','ok','bad'));
const labels=()=>pts.querySelectorAll('.lfl').forEach(l=>l.classList.toggle('show',lbl.checked||(mode==='explore'&&l.dataset.id===cur)));
let mode='explore',cur=null,queue=[],score=0,tries=0,locked=false;
const explore=k=>{cur=k;clear();if(!k){info.innerHTML=`<span class="rg">Explorar</span><b class="n">Toca un punto</b><p>Los números son los cinco grupos de ganglios palpables. La forma roja es el bazo y la verde, el timo.</p>`;labels();return}
el(k).classList.add('on');const v=L[k];
info.innerHTML=`<span class="rg">${kind(k)}</span><b class="n">${v[0]}</b>${v[1]?`<p><i>${v[1]}</i></p>`:''}<p>${v[6]}</p><p class="tip">${v[7]}</p>`;labels()};
const ask=()=>{clear();locked=false;labels();
if(!queue.length){info.innerHTML=`<span class="rg">¿Dónde está?</span><span class="big">${score} de ${tries} a la primera</span><p>${score===tries?'Perfecto: los tienes todos.':'Los fallados ya han vuelto a salir. Repite para afianzarlos.'}</p><button type="button" class="nx" data-act="again">Otra ronda</button>`;return}
cur=queue[0];info.innerHTML=`<div class="score">Quedan ${queue.length} · aciertos a la primera: ${score}</div><span class="rg">¿Dónde está…?</span><b class="n">${L[cur][0]}</b>${L[cur][1]?`<p><i>${L[cur][1]}</i></p>`:''}<p class="mute" style="color:#c4d4e6">Tócalo en el perro.</p>`};
const missed=new Set();
const answer=k=>{if(locked)return;locked=true;const ok=k===cur;
if(!missed.has(cur)){tries++;if(ok)score++}
el(cur).classList.add('ok');if(!ok){el(k).classList.add('bad');missed.add(cur);queue.push(cur)}
queue.shift();lab(cur).classList.add('show');
info.innerHTML=`<span class="rg">${ok?'Correcto':'No, ese es '+(L[k][2]==='g'?'el '+(gIds.indexOf(k)+1)+' ('+L[k][0].replace('Ganglios ','')+')':'el '+L[k][0].toLowerCase())}</span><b class="n">${L[cur][0]}</b><p>${L[cur][6]}</p><button type="button" class="nx" data-act="next">${queue.length?'Siguiente':'Ver resultado'}</button>`};
const setMode=m=>{mode=m;document.querySelectorAll('#lfseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
if(m==='where'){queue=[...ids].sort(()=>Math.random()-.5);score=0;tries=0;missed.clear();ask()}else explore(null)};
const pick=k=>mode==='explore'?explore(k):answer(k);
pts.addEventListener('click',e=>{const p=e.target.closest('.lfpt');if(p)pick(p.dataset.id)});
pts.addEventListener('keydown',e=>{const p=e.target.closest('.lfpt');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(p.dataset.id)}});
info.addEventListener('click',e=>{const a=e.target.closest('[data-act]')?.dataset.act;if(a==='next')ask();if(a==='again')setMode('where')});
document.getElementById('lfseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
lbl.addEventListener('change',labels);
setMode('explore');
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.linfatico=[["¿Qué órgano se encarga de madurar los linfocitos T?",["Bazo","Timo","Médula ósea","Ganglio poplíteo"],1,"El timo. Una vez maduros, los linfocitos T pasan a la sangre y a los ganglios."],
["¿Dónde se producen los linfocitos B?",["En el timo","En el bazo","En la médula ósea","En los vasos linfáticos"],2,"En la médula ósea. B de \"bone\", hueso."],
["¿Dónde está el bazo?",["En el tórax, delante del corazón","En la parte craneal izquierda del abdomen, unido al estómago","Detrás de la rodilla","En la parte caudal derecha del abdomen"],1,"Craneal izquierdo, unido a la curvatura mayor del estómago."],
["¿Cómo se llama el aumento de tamaño del bazo?",["Esplenomegalia","Cardiomegalia","Linfocitosis","Hepatomegalia"],0,"Esplenomegalia: espleno (bazo) + megalia (grande)."],
["¿Por qué el bazo es tan buen depósito de sangre?",["Porque relajado aumenta varias veces de tamaño","Porque fabrica glóbulos rojos nuevos","Porque está dentro del corazón","Porque filtra la linfa"],0,"Relajado se agranda mucho y guarda células sanguíneas que libera en momentos de estrés o hemorragias."],
["¿Qué le pasa al timo a partir de la pubertad?",["Crece sin parar","Empieza a contraerse y puede desaparecer","Se convierte en ganglio","Empieza a producir linfa"],1,"Es más importante en el animal joven; luego se contrae y puede llegar a desaparecer."],
["¿Qué ganglios palpables están detrás de la rodilla?",["Inguinales","Axilares","Poplíteos","Prescapulares"],2,"Los poplíteos, en la corva de la pata trasera."],
["¿Con qué otro nombre se conocen los ganglios prescapulares?",["Submandibulares","Cervicales superficiales","Inguinales profundos","Axilares"],1,"Prescapulares o cervicales superficiales: delante de la escápula, en la base del cuello."],
["Un ganglio linfático aumentado de tamaño suele indicar…",["Que el animal es joven","Una inflamación o infección","Que está bien hidratado","Nada importante"],1,"Los ganglios activan la respuesta inmune; si crecen, hay inflamación o infección."],
["¿Cuál NO es una función del sistema linfático?",["Defensa del organismo","Drenaje de líquidos de los tejidos","Transporte de grasas desde el intestino","Bombear la sangre"],3,"Bombear la sangre es trabajo del corazón."],
["¿Cómo es la linfa?",["Roja, por la hemoglobina","Transparente o ligeramente amarillenta, con linfocitos","Verde y espesa","Igual que el plasma, sin células"],1,"Es un líquido transparente o amarillento que contiene linfocitos y transporta proteínas, grasas y desechos."]];
