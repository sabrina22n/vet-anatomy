/* =========================================================
   3. Sistema cardiovascular — mapa conceptual de la sangre
   ========================================================= */

/* ---------- Lámina interactiva ---------- */
{
/* [id, nombre, detalle, explicación, truco, hijos] */
const D=['sangre','La sangre','','Tejido conectivo líquido que circula por los vasos. Debe su color rojo a la hemoglobina de los glóbulos rojos.','Dos grandes preguntas: para qué sirve (funciones) y de qué está hecha (composición).',[
 ['funciones','Funciones','','La sangre cumple cuatro funciones: transporte, regulación, defensa y antihemorrágica.','Cuatro funciones: T-R-D-A (Transporte, Regulación, Defensiva, Antihemorrágica).',[
  ['transporte','Transporte','','Lleva sustancias de un lugar a otro del cuerpo. Es la función con más ramas.','',[
   ['gases','Gases respiratorios','','Lleva el oxígeno de los pulmones a los tejidos y el CO₂ de los tejidos a los pulmones.','',[]],
   ['nutrientes','Nutrientes','','Reparte los nutrientes absorbidos en el intestino a todas las células.','',[]],
   ['desecho','Productos de desecho','','Recoge los desechos de las células y los lleva a los órganos de excreción, como el riñón.','',[]],
   ['hormonas','Hormonas, vitaminas, enzimas','','Es la vía por la que viajan las hormonas, vitaminas y enzimas hasta donde actúan.','',[]]]],
  ['regulacion','Regulación','','Ayuda a mantener el equilibrio del medio interno (homeostasis).','',[
   ['ph','pH','','Amortigua los cambios de acidez y mantiene el pH estable.','',[]],
   ['temperatura','Temperatura','','Reparte el calor por el cuerpo y lo lleva a la piel para perderlo.','',[]]]],
  ['defensiva','Defensiva','','Protege al organismo frente a infecciones.','',[
   ['inmunidad','Inmunidad','leucocitos y AC','La inmunidad se debe a los leucocitos (glóbulos blancos) y a los anticuerpos (AC).','AC = anticuerpos.',[]]]],
  ['antihemo','Antihemorrágica','','Evita perder sangre cuando se rompe un vaso.','',[
   ['hemostasia','Hemostasia','','Conjunto de mecanismos que detienen una hemorragia: el vaso se contrae, las plaquetas forman un tapón y la sangre coagula.','Hemo = sangre, stasis = detener.',[]]]]]],
 ['composicion','Composición','','Si se centrifuga un tubo de sangre, se separa en dos fracciones: la celular abajo y la líquida (plasma) arriba.','',[
  ['celular','Fracción celular','40-60 %','La fase sólida: las células de la sangre. Hay tres tipos: glóbulos rojos, glóbulos blancos y plaquetas.','Tres tipos: rojos, blancos y plaquetas.',[
   ['eritrocitos','Glóbulos rojos','eritrocitos','Contienen hemoglobina y llevan el oxígeno a las células. Son las células más abundantes de la sangre.','Eritro = rojo, cito = célula.',[]],
   ['leucocitos','Glóbulos blancos','leucocitos','Defienden al organismo. Hay cinco tipos.','De más a menos abundante: "Never Let Monkeys Eat Bananas", Neutrófilos, Linfocitos, Monocitos, Eosinófilos, Basófilos.',[
    ['neutrofilos','Neutrófilos','','Los leucocitos más abundantes. Fagocitan bacterias y son la primera línea de defensa.','',[]],
    ['eosinofilos','Eosinófilos','','Actúan contra los parásitos y en las reacciones alérgicas.','',[]],
    ['basofilos','Basófilos','','Los menos abundantes. Liberan histamina en la inflamación y la alergia.','',[]],
    ['monocitos','Monocitos','','Los más grandes. Al pasar a los tejidos se convierten en macrófagos, que fagocitan.','',[]],
    ['linfocitos','Linfocitos','','Se encargan de la inmunidad específica: los linfocitos B fabrican anticuerpos.','',[]]]],
   ['plaquetas','Plaquetas','trombocitos','Fragmentos de células que forman el tapón en un vaso roto y participan en la coagulación: evitan hemorragias.','Trombo = coágulo.',[]]]],
  ['liquida','Fracción líquida','50-60 %','Es el plasma. Transporta las células, ayuda a mantener la presión arterial y regula la temperatura corporal.','',[
   ['agua','Agua','90 %','Casi todo el plasma es agua, el disolvente en el que viaja todo lo demás.','',[]],
   ['solutos','Solutos inorgánicos','10 %','El resto del plasma: sustancias disueltas, como sales minerales, proteínas, glucosa, hormonas y desechos.','',[]]]]]]]];

const idx={},par={};
const walk=(n,p)=>{idx[n[0]]=n;par[n[0]]=p;n[5].forEach(c=>walk(c,n[0]))};walk(D,null);
const all=Object.keys(idx);
const node=(n,lv)=>{const kids=n[5].length;
return `<li data-id="${n[0]}"><button type="button" class="nd l${lv}" data-id="${n[0]}"${kids?' aria-expanded="true"':''}><span class="lb">${n[1]}${n[2]?` <small>(${n[2]})</small>`:''}</span>${kids?'<span class="car" aria-hidden="true">▼</span>':''}</button>${kids?`<ul>${n[5].map(c=>node(c,lv+1)).join('')}</ul>`:''}</li>`};
const map=document.getElementById('cm-map'),info=document.getElementById('cm-info'),cnt=document.getElementById('cm-cnt');
map.innerHTML=`<div class="cm-top"><button type="button" class="nd l0" data-id="sangre"><span class="lb">La sangre</span></button></div><div class="cm-cols">${D[5].map(c=>`<ul class="cmap">${node(c,1)}</ul>`).join('')}</div>`;
const btn=id=>map.querySelector(`.nd[data-id="${id}"]`);
let mode='explore',seen=new Set();
const label=id=>{const n=idx[id],b=btn(id),lb=b.querySelector('.lb');
const hide=mode==='quiz'&&!seen.has(id);b.classList.toggle('hid',hide);
lb.innerHTML=hide?'? ? ?':`${n[1]}${n[2]?` <small>(${n[2]})</small>`:''}`;
b.setAttribute('aria-label',hide?`Oculto, dentro de ${idx[par[id]]?.[1]||'el mapa'}. Pulsa para destapar`:n[1])};
const path=id=>{const p=[];let k=par[id];while(k){p.unshift(idx[k][1]);k=par[k]}return p.join(' › ')};
const count=()=>{cnt.textContent=mode==='quiz'?`Destapados: ${seen.size} de ${all.length}`:''};
const showInfo=id=>{const n=idx[id];map.querySelectorAll('.nd.sel').forEach(b=>b.classList.remove('sel'));btn(id).classList.add('sel');
info.innerHTML=`${par[id]?`<div class="path">${path(id)}</div>`:''}<b>${n[1]}${n[2]?` <small style="font-size:16px;font-weight:600">(${n[2]})</small>`:''}</b><p>${n[3]}</p>${n[4]?`<div class="tip"><b style="display:inline;font-size:inherit">Truco:</b> ${n[4]}</div>`:''}`};
const setOpen=(id,open)=>{const li=map.querySelector(`li[data-id="${id}"]`);if(!li||!idx[id][5].length)return;
li.toggleAttribute('data-closed',!open);btn(id).setAttribute('aria-expanded',open)};
const hint=()=>{info.innerHTML=`<b>Modo repaso</b><p>Cada <b>? ? ?</b> esconde un concepto. Mira en qué rama está, piensa la respuesta y pulsa para comprobarla.</p>`};
map.addEventListener('click',e=>{const b=e.target.closest('.nd');if(!b)return;const id=b.dataset.id;
if(mode==='quiz'&&!seen.has(id)){seen.add(id);label(id);b.classList.remove('got');void b.offsetWidth;b.classList.add('got');count();
if(seen.size===all.length)cnt.textContent=`¡Completo! ${all.length} de ${all.length}`}
else if(idx[id][5].length&&id!=='sangre'&&mode==='explore'){setOpen(id,!!map.querySelector(`li[data-id="${id}"][data-closed]`))}
showInfo(id)});
const bar=document.querySelector('#mapa-sangre .cm-bar');
const setMode=m=>{mode=m;bar.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
bar.querySelector('[data-a=open]').hidden=bar.querySelector('[data-a=close]').hidden=m==='quiz';
bar.querySelector('[data-a=reveal]').hidden=bar.querySelector('[data-a=reset]').hidden=m!=='quiz';
if(m==='quiz'){seen=new Set();all.forEach(id=>setOpen(id,true))}
all.forEach(label);count();
map.querySelectorAll('.nd.sel').forEach(b=>b.classList.remove('sel'));m==='quiz'?hint():showInfo('sangre')};
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.m)setMode(b.dataset.m);
const a=b.dataset.a;
if(a==='open'||a==='close')all.forEach(id=>id!=='sangre'&&setOpen(id,a==='open'));
if(a==='reveal'){all.forEach(id=>seen.add(id));all.forEach(label);count()}
if(a==='reset')setMode('quiz')});
setMode('explore');
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.cardiovascular=[["¿Qué vaso lleva sangre desoxigenada del corazón a los pulmones?",["Vena pulmonar","Aorta","Arteria pulmonar","Vena cava"],2,"La arteria pulmonar sale del ventrículo derecho. Es arteria porque sale del corazón."],
["¿Qué válvula separa la aurícula izquierda del ventrículo izquierdo?",["Tricúspide","Mitral","Pulmonar","Aórtica"],1,"Mitral a la izquierda, tricúspide a la derecha."],
["¿Qué componente de la sangre se encarga de la coagulación?",["Eritrocitos","Linfocitos","Plasma","Plaquetas"],3,"Las plaquetas forman el coágulo y evitan hemorragias."],
["¿Cuál es la cardiopatía congénita más frecuente en perros?",["Conducto arterioso persistente","Cardiomiopatía dilatada","Estenosis pulmonar","Defecto del septo interventricular"],0,"El conducto arterioso persistente; la dilatada ni siquiera es congénita."],
["Un Dobermann de 6 años tiene intolerancia al ejercicio, taquicardia y ritmo de galope. ¿Qué sospechas?",["Estenosis pulmonar","Conducto arterioso persistente","Cardiomiopatía dilatada","Defecto del septo interventricular"],2,"Raza grande, 4–8 años, taquicardia y galope: cuadro típico de cardiomiopatía dilatada."],
["En el defecto del septo interventricular, ¿cuándo es más intenso el soplo?",["Cuando el agujero es grande","Cuando el agujero es pequeño","Nunca hay soplo","Solo en gatos"],1,"Por un agujero pequeño la sangre pasa con más presión, y el soplo suena más."],
["¿Qué vasos tienen pulso?",["Las venas","Las arterias","Ambos","Ninguno"],1,"Las arterias, por su capa muscular gruesa y la presión que reciben del corazón."]];
