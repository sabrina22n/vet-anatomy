/* =========================================================
   12. Glosario
   Una sola fuente de datos (G) para las tres formas de estudiar:
     - la lista ordenada (#gllist), que entra en el Modo repaso
     - las flashcards (#glfc), con "No la sé" / "Lo sé", por rondas
     - el test (Anatomia.preguntas.glosario), generado al azar
   Cada término: [término, definición, origen opcional]
   ========================================================= */
{
const G = [
{ id: 'esq', t: 'Esqueleto', sub: [{ items: [
  ["Vértebras del coxis o caudales", "Vértebras que forman la estructura ósea de la cola. Su número es variable."],
]}]},
{ id: 'san', t: 'Sangre', sub: [{ items: [
  ["Eritrocitos o glóbulos rojos", "Células de la fase sólida de la sangre encargadas de transportar oxígeno a todas las células del organismo. Contienen hemoglobina, que da a la sangre su color rojizo."],
  ["Plaquetas", "Células sanguíneas cuya función es la coagulación de la sangre, para evitar hemorragias y desangrado ante cualquier herida."],
]}]},
{ id: 'car', t: 'Sistema cardiovascular y patologías', sub: [{ items: [
  ["Miocardio", "Músculo cardíaco."],
  ["Insuficiencia cardíaca", "Incapacidad del corazón para bombear la sangre que necesita el organismo. Es la evolución frecuente de la cardiomiopatía dilatada."],
  ["Choque cardiogénico", "Estado grave en el que el corazón no consigue mantener el riego sanguíneo; aparece como consecuencia de la cardiomiopatía dilatada junto con hipotensión e intolerancia al ejercicio."],
  ["Taquicardia", "Aumento de la frecuencia cardíaca."],
  ["Soplo sistólico", "Soplo (ruido silbante que se escucha durante el latido) que se produce durante la sístole, es decir, cuando el corazón se contrae."],
  ["Taquipnea", "Respiración rápida."],
  ["Disnea", "Dificultad respiratoria."],
  ["Disfunción sistólica y diastólica", "Fallo del corazón en la fase de contracción (sístole) y en la de relajación y llenado (diástole)."],
  ["Antiarrítmicos", "Fármacos que corrigen o previenen las arritmias."],
  ["Congénita", "Presente desde el nacimiento (p. ej., la estenosis pulmonar es una malformación congénita de la válvula pulmonar)."],
  ["Hipertrofia", "Aumento del grosor o tamaño de un tejido u órgano; en la estenosis pulmonar, de la pared del ventrículo."],
  ["Fallo cardíaco congestivo derecho", "Insuficiencia de la parte derecha del corazón, que provoca acumulación de líquidos."],
  ["Arritmias", "Alteraciones del ritmo normal del corazón."],
  ["Síncopes", "Pérdida pasajera del conocimiento."],
  ["Muerte súbita", "Muerte repentina e inesperada, por fallo cardíaco."],
  ["Electrocardiografía", "Prueba que registra la actividad eléctrica del corazón; se usa para confirmar el diagnóstico de cardiopatías."],
  ["Frecuencia cardíaca", "Número de latidos del corazón por minuto."],
  ["Presión arterial", "Fuerza que ejerce la sangre sobre las paredes de las arterias."],
  ["Diástole", "Fase de relajación del corazón, en la que se llena de sangre. Los beta-bloqueantes la favorecen."],
  ["Cardiomegalia", "Aumento del tamaño del corazón; se observa en la radiografía."],
  ["Toracotomía con ligadura del conducto arterioso", "Cirugía que abre el tórax para atar (cerrar) el conducto arterioso cuando sigue abierto tras el nacimiento (conducto arterioso persistente)."],
]}]},
{ id: 'lin', t: 'Sistema linfático', sub: [{ items: [
  ["Bazo", "Órgano del sistema linfático situado en la parte craneal izquierda del abdomen, unido a la curvatura mayor del estómago. Funciones: reserva sanguínea, retirada de glóbulos rojos viejos o dañados y microorganismos, y defensa inmunológica."],
  ["Timo", "Órgano del sistema linfático, parte del sistema inmunitario."],
  ["Esplenomegalia", "Aumento del tamaño del bazo."],
]}]},
{ id: 'dig', t: 'Aparato digestivo', sub: [{ items: [
  ["Movimientos peristálticos", "Contracciones musculares que hacen avanzar el bolo alimenticio, por ejemplo a lo largo del esófago."],
  ["Duodeno", "Primera parte del intestino delgado, a continuación del estómago."],
  ["Píloro", "Orificio que regula el paso del contenido gástrico del estómago al intestino delgado."],
  ["Endocrina / exocrina", "El páncreas es una glándula mixta. Endocrina: vierte sus secreciones (hormonas) a la sangre. Exocrina: vierte su secreción a un conducto; en el páncreas, un jugo con enzimas que digieren proteínas, carbohidratos y grasas."],
  ["Volemia", "Volumen total de sangre que tiene un individuo."],
]}]},
{ id: 'pre', t: 'Prefijos y elementos de composición', kind: 'pieza',
  intro: 'Piezas que se combinan para formar los términos clínicos: <b>taqui</b> + <b>cardia</b> = taquicardia; <b>poli</b> + <b>dipsia</b> = polidipsia.',
  sub: [
  { t: 'Prefijos', items: [
    ["a- / an-", "Negación, privación o carencia.", "griego"],
    ["dis-", "Denegación; disfunción o anomalía; incremento o intensidad; orden; lentitud de acción.", "latín"],
    ["dis-", "Dificultad; falta o mal estado; duplicidad.", "griego"],
  ]},
  { t: 'Elementos de composición', items: [
    ["aqui", "Agua.", "latín"],
    ["bradi", "Lento, despacio.", "griego"],
    ["cardi / cardio", "Corazón o derivado de él.", "griego"],
    ["copro", "Excremento, heces.", "griego"],
    ["dipso", "Sed.", "griego"],
    ["fago", "Comer, alimentarse.", "griego"],
    ["hemo / hemato", "Sangre.", "griego"],
    ["oligo", "Poco, pequeño.", "griego"],
    ["orexi", "Apetito.", "griego"],
    ["poli", "Muchos, diversos.", "griego"],
    ["pnea", "Aliento, respiración.", "griego"],
    ["quecia", "Evacuar.", "griego"],
    ["taqui", "Rápido.", "griego"],
    ["uria / uro", "Orina; cola.", "griego"],
  ]},
]},
{ id: 'abr', t: 'Abreviaturas', kind: 'abrev',
  intro: 'Abreviaturas habituales en recetas e historias clínicas. Las del latín indican su origen.',
  sub: [{ items: [
  ["a.c.", "Antes de las comidas", "ante cibum"],
  ["ad lib", "Libremente, sin restricciones, tanto como se desee", "ad libitum"],
  ["a.m., AM", "Por la mañana", "ante meridiem"],
  ["bid", "Dos veces al día", "bis in die"],
  ["cap", "Cápsulas", "capsula"],
  ["comp", "Comprimidos (tabletas)"],
  ["Cx", "Cirugía"],
  ["Ddx", "Diagnóstico diferencial"],
  ["Dx", "Diagnóstico"],
  ["ECG", "Electrocardiograma"],
  ["EV", "Endovenosa"],
  ["FC", "Frecuencia cardíaca"],
  ["FR", "Frecuencia respiratoria"],
  ["g", "Gramos"],
  ["h", "Hora", "hora"],
  ["Hx", "Historia clínica"],
  ["IM", "Intramuscular"],
  ["IV", "Intravenoso"],
  ["KCl", "Cloruro potásico"],
  ["kg", "Kilogramo"],
  ["L", "Litro"],
  ["mg", "Miligramo"],
  ["min", "Minuto"],
  ["ml", "Mililitros"],
  ["NaCl", "Cloruro sódico"],
  ["NPO", "Nada por la boca (ayuno)", "nil per os"],
  ["OD", "Ojo derecho", "oculus dexter"],
  ["OS", "Ojo izquierdo (OI)", "oculus sinister"],
  ["OU", "Los dos ojos", "oculus uterque"],
  ["p.c.", "Después de las comidas", "post cibum"],
  ["p.m., PM", "Tarde o noche", "post meridiem"],
  ["PO", "Por vía oral", "per os"],
  ["PR", "Por vía rectal", "per rectum"],
  ["PRN", "En caso necesario", "pro re nata"],
  ["q.", "Cada", "quaque"],
  ["q.d., qd, q1d", "Una vez al día, todos los días", "quaque die"],
  ["q.h., qh, q1h", "Cada hora", "quaque hora"],
  ["q2h", "Cada 2 horas", "quaque secunda hora"],
  ["q4h", "Cada 4 horas", "quaque quarta hora"],
  ["q6h", "Cada 6 horas", "quaque sexta hora"],
  ["q8h", "Cada 8 horas", "quaque octava hora"],
  ["q.a.m., qAM", "Todas las mañanas", "quaque ante meridiem"],
  ["q.p.m., qPM", "Todas las tardes o noches", "quaque post meridiem"],
  ["q.i.d., qid", "4 veces al día", "quater in die"],
  ["q.o.d., qod", "Cada dos días", "quaque altera die"],
  ["q.s., qs", "Cantidad suficiente", "quantum sufficiat"],
  ["q.s.p.", "Cantidad suficiente para"],
  ["Rx, ℞", "Radiografía / prescripción (receta)", "recipe"],
  ["s.i.d., sid", "Una vez al día", "semel in die"],
  ["Sig., S.", "Posología (instrucciones de uso)", "signa"],
  ["Stat.", "Inmediatamente, sin demora", "statim"],
  ["t.i.d., tid", "Tres veces al día", "ter in die"],
  ["Tx", "Tratamiento"],
  ["u.d., ud", "Como se indica", "ut dictum"],
]}]},
{ id: 'sig', t: 'Signos y síntomas por sistemas', sub: [
  { t: 'Digestivo: comida', items: [
    ["Anorexia", "Inapetencia, pérdida de apetito."],
    ["Polifagia", "Aumento del apetito."],
    ["Disfagia", "Dificultad para tragar."],
  ]},
  { t: 'Digestivo: líquidos', items: [
    ["Adipsia", "Ausencia total de la sensación de sed y del impulso de beber agua. Provoca deshidratación y agrava el estado del paciente."],
    ["Polidipsia", "Aumento de la ingesta de líquidos, necesidad exagerada de beber. Suele ir con poliuria."],
    ["Oligodipsia", "Disminución de la ingesta de líquidos."],
  ]},
  { t: 'Digestivo: defecación', items: [
    ["Diarrea", "Heces más abundantes, menos consistentes o más acuosas, o deposiciones más frecuentes."],
    ["Disquecia", "Defecación difícil y dolorosa."],
    ["Tenesmo", "Esfuerzo repetido, improductivo y doloroso para defecar."],
    ["Estreñimiento", "Evacuación poco frecuente o difícil de las heces."],
    ["Obstipación", "Estreñimiento grave, persistente y refractario al tratamiento, con incapacidad para evacuar las heces retenidas."],
    ["Melena", "Heces de color oscuro (negro) por la presencia de sangre digerida."],
    ["Hematoquecia", "Sangre fresca (roja) en las heces."],
  ]},
  { t: 'Digestivo: otros', items: [
    ["Emesis", "Vómito."],
    ["Hematemesis", "Sangre en el vómito."],
    ["Sialorrea", "Producción excesiva de saliva (hipersalivación)."],
  ]},
  { t: 'Cardiorrespiratorio', note: 'Disnea, taquipnea, taquicardia y síncope ya están en <a href="#gl-car">Sistema cardiovascular y patologías</a>.', items: [
    ["Bradipnea", "Disminución de la frecuencia respiratoria."],
    ["Bradicardia", "Disminución de la frecuencia cardíaca."],
    ["Rinorrea", "Secreción nasal anormal."],
    ["Epistaxis", "Hemorragia nasal."],
    ["Hemoptisis", "Tos con sangre."],
    ["Ascitis", "Líquido libre en la cavidad abdominal."],
  ]},
  { t: 'Urinario', items: [
    ["Anuria", "No se produce orina. Es una urgencia médica: puede causar lesión renal."],
    ["Oliguria", "Disminución de la cantidad de orina."],
    ["Poliuria", "Aumento de la cantidad de orina."],
    ["Disuria", "Dificultad para orinar; el animal muestra dolor en la postura o en la cara."],
    ["Estranguria", "Micción lenta y dolorosa, gota a gota."],
    ["Polaquiuria", "Aumento de la frecuencia de micción."],
    ["Enuresis", "Incontinencia urinaria."],
  ]},
  { t: 'Nervioso y locomotor', items: [
    ["Cojera", "Dificultad para caminar."],
    ["Ataxia", "Trastorno del movimiento, falta de coordinación."],
    ["Parálisis", "Disminución o pérdida de la capacidad motora en una o más partes del cuerpo."],
  ]},
]},
{ id: 'otr', t: 'Otros términos (A–Z)',
  intro: 'Los términos que ya aparecen en apartados anteriores no se repiten aquí.',
  sub: [{ items: [
  ["Abaxial", "En los dedos, lejos del eje del dedo central."],
  ["Absceso", "Acúmulo de pus."],
  ["Anamnesis", "Historia que nos cuenta el cliente sobre el animal y sus síntomas."],
  ["Antibiograma", "Prueba de laboratorio que indica a qué antibióticos es sensible o resistente una bacteria aislada de una muestra (p. ej., de orina), para elegir el tratamiento adecuado."],
  ["Antiemético", "Medicamento que previene o reduce las náuseas y los vómitos."],
  ["Antígeno", "Sustancia capaz de inducir una respuesta inmunitaria."],
  ["Artefacto", "Alteración de una muestra de sangre por errores (exposición a anticoagulantes, deterioro celular durante el almacenaje o el transporte, etc.)."],
  ["Asepsia", "Ausencia de microorganismos; esterilización."],
  ["Axial", "En los dedos, cerca del eje del dedo central."],
  ["Azotemia", "Aumento de creatinina y urea en sangre."],
  ["Bilirrubinuria", "Bilirrubina en la orina. Puede indicar que los glóbulos rojos se destruyen más rápido de lo normal."],
  ["Biodisponibilidad", "Grado en que una sustancia llega a la circulación general."],
  ["Caquexia", "Delgadez extrema."],
  ["Celulitis", "Infección invasiva del tejido subcutáneo. Suele aparecer en las extremidades y puede extenderse al sistema linfático."],
  ["Cetonuria", "Cuerpos cetónicos en la orina."],
  ["Cianosis", "Coloración azulada de piel y mucosas por mala oxigenación de la sangre."],
  ["Cistotomía", "Incisión quirúrgica en la vejiga urinaria; p. ej., para extraer cálculos (cisto = vejiga, -tomía = corte)."],
  ["Citoplasma", "Parte de la célula que rodea el núcleo, limitada por la membrana celular."],
  ["Cliente", "Responsable del animal."],
  ["Cristaluria", "Cristales en la orina."],
  ["Dehiscencia", "Separación de los bordes de tejido unidos por una sutura."],
  ["Distal", "En las extremidades, lejos del cuerpo."],
  ["Endocrinopatía", "Enfermedad hormonal (diabetes, hiperadrenocorticismo, hipotiroidismo)."],
  ["Esteatorrea", "Grasa en las heces."],
  ["Estruvita", "Mineral (fosfato amónico magnésico) que forma cristales y cálculos en la orina de perros y gatos; aparece sobre todo en orina alcalina."],
  ["Farmacocinética", "Estudio de cómo y en cuánto tiempo se absorben, distribuyen y eliminan los fármacos."],
  ["Farmacodinamia", "Estudio de las acciones y efectos de los fármacos."],
  ["Farmacología", "Ciencia que estudia los fármacos y sus procesos."],
  ["Glomerulonefritis", "Inflamación de los glomérulos, las estructuras del riñón que filtran la sangre; suele causar proteinuria (glomérulo + nefro = riñón + -itis = inflamación)."],
  ["Glucosuria", "Glucosa en la orina; típica de la diabetes mellitus."],
  ["Gónada", "Glándula sexual que produce los gametos y las hormonas sexuales: el testículo en el macho y el ovario en la hembra."],
  ["Hematología", "Estudio de la sangre."],
  ["Hematuria", "Sangre (eritrocitos) en la orina."],
  ["Hemoglobinuria", "Hemoglobina en la orina."],
  ["Hiperemia", "Aumento o acúmulo de sangre en una zona."],
  ["Hipoxemia", "Falta de oxígeno en la sangre; puede causar fallo orgánico."],
  ["Hipoxia", "Falta de oxígeno en los tejidos."],
  ["Histología", "Rama de la anatomía que estudia los tejidos."],
  ["Homeostasis", "Equilibrio del medio interno del organismo."],
  ["Ictericia", "Coloración amarillenta de piel y mucosas, a menudo por un trastorno hepático."],
  ["Idiopático", "De causa desconocida: se dice de la enfermedad que aparece sin un origen que se pueda identificar; p. ej., algunas epilepsias en perros jóvenes o el síndrome vestibular en perros mayores (idio = propio, -pático = enfermedad)."],
  ["Letargo", "Estado de somnolencia y decaimiento: el animal está apático, se mueve poco y responde lentamente a los estímulos."],
  ["Leucocitosis", "Aumento de glóbulos blancos en sangre; sugiere inflamación, infección, estrés o excitación."],
  ["Leucopenia", "Disminución de glóbulos blancos; dificulta la respuesta inflamatoria tras una cirugía."],
  ["Linfedema", "Hinchazón por mal funcionamiento del sistema linfático."],
  ["Mama vestigial", "Glándula mamaria rudimentaria, que no llega a desarrollarse ni a producir leche; p. ej., los pezones de los machos."],
  ["Medicina preventiva", "Estudia la prevención de enfermedades y el mantenimiento de la salud."],
  ["Motilidad gastrointestinal", "Movimientos del aparato digestivo que llevan el alimento de la boca al ano."],
  ["Nefrotomía", "Incisión quirúrgica en el riñón; p. ej., para extraer cálculos (nefro = riñón, -tomía = corte)."],
  ["Neutropenia", "Disminución de neutrófilos; dificulta la respuesta inflamatoria tras una cirugía."],
  ["Otoscopio", "Aparato para explorar el oído externo."],
  ["Paciente", "El animal."],
  ["Plano parasagital o parameridiano", "Cualquier plano paralelo al plano medio o sagital."],
  ["Piometra", "Infección del útero por entrada de bacterias."],
  ["Plano medio o sagital", "Plano que divide al animal, de la cabeza a la cola, en dos mitades simétricas."],
  ["Plasma", "Parte líquida de la sangre, sin células."],
  ["Policitemia", "Aumento de la concentración de eritrocitos en sangre; casi siempre por deshidratación."],
  ["Poliéstrica estacional", "Que tiene varios celos al año en una época concreta (gatas)."],
  ["Proteinuria", "Proteínas en la orina; suele indicar infección, problema renal o sangre en la orina."],
  ["Proximal", "En las extremidades, cerca del cuerpo."],
  ["Prurito", "Picor."],
  ["Queratinización", "Proceso por el que los queratinocitos, que se originan en el estrato basal de la epidermis, maduran y suben hacia la superficie acumulando queratina hasta convertirse en corneocitos, que acaban desprendiéndose (descamación)."],
  ["Retinopatía", "Enfermedad o lesión de la retina; p. ej., por hipertensión o diabetes. Puede causar ceguera (retino = retina, -patía = enfermedad)."],
  ["Seroma", "Acúmulo de suero o líquido linfático."],
  ["Terapéutica", "Estudia la prevención, diagnóstico y tratamiento de enfermedades, el alivio de síntomas y la regulación del estado del organismo."],
  ["Trombocitopenia", "Disminución de plaquetas en sangre; es la causa más común de sangrado en veterinaria y puede poner en riesgo al animal en una cirugía."],
  ["Ureterotomía", "Incisión quirúrgica en el uréter, el conducto que lleva la orina del riñón a la vejiga (-tomía = corte)."],
  ["Uretrotomía", "Incisión quirúrgica en la uretra, el conducto que lleva la orina de la vejiga al exterior (-tomía = corte)."],
  ["Urolitiasis", "Formación de cálculos (piedras) en las vías urinarias."],
]}]},
];

/* Arma la palabra: pieza + pieza = término (se muestra en Prefijos) */
const ARMA = [
  ['taqui', 'cardia', 'taquicardia', 'rápido + corazón'],
  ['bradi', 'cardia', 'bradicardia', 'lento + corazón'],
  ['taqui', 'pnea', 'taquipnea', 'rápido + respiración'],
  ['bradi', 'pnea', 'bradipnea', 'lento + respiración'],
  ['dis', 'pnea', 'disnea', 'dificultad + respiración'],
  ['poli', 'dipsia', 'polidipsia', 'mucha + sed'],
  ['a', 'dipsia', 'adipsia', 'sin + sed'],
  ['oligo', 'dipsia', 'oligodipsia', 'poca + sed'],
  ['poli', 'uria', 'poliuria', 'mucha + orina'],
  ['oligo', 'uria', 'oliguria', 'poca + orina'],
  ['an', 'uria', 'anuria', 'sin + orina'],
  ['dis', 'uria', 'disuria', 'dificultad + orina'],
  ['poli', 'fagia', 'polifagia', 'mucho + comer'],
  ['dis', 'fagia', 'disfagia', 'dificultad + comer'],
  ['an', 'orexia', 'anorexia', 'sin + apetito'],
  ['hemato', 'quecia', 'hematoquecia', 'sangre + evacuar'],
  ['dis', 'quecia', 'disquecia', 'dificultad + evacuar'],
];

/* ---------- Tarjetas: un objeto por término ---------- */
const CARDS = [];
G.forEach(s => s.sub.forEach(sb => sb.items.forEach(([term, def, orig]) => {
  CARDS.push({ key: `${s.id}|${term}|${orig || ''}`, s, sub: sb.t, term, def, orig });
})));

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const plain = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const origTxt = c => c.orig ? (c.s.kind === 'abrev' ? `latín: <i>${c.orig}</i>` : c.orig) : '';
/* En "definición → término" tapa las palabras del propio término que aparezcan en la definición */
const masked = c => {
  if (c.s.kind) return c.def;
  const words = plain(c.term).split(/[^a-zñ]+/).filter(w => w.length >= 5);
  return c.def.split(/(\s+)/).map(tok => {
    const p = plain(tok).replace(/[^a-zñ]/g, '');
    return words.some(w => p === w) ? tok.replace(/[\p{L}]+/u, '…') : tok;
  }).join('');
};

/* =========================================================
   1. LISTA ORDENADA
   ========================================================= */
const listEl = document.getElementById('gllist'),
      idxEl = document.getElementById('glidx'),
      qEl = document.getElementById('glq'),
      qCnt = document.getElementById('glqcnt');

idxEl.innerHTML = G.map(s => `<a href="#gl-${s.id}" style="--c:var(--gl-${s.id})"><span class="dot"></span>${s.t} <small>${s.sub.reduce((n, sb) => n + sb.items.length, 0)}</small></a>`).join('');

const dlItems = items => `<dl class="gldl">${items.map(([term, def, orig]) =>
  `<div data-q="${esc(plain(term + ' ' + def + ' ' + (orig || '')))}"><dt><b>${esc(term)}</b>${orig ? ` <span class="glor">(${orig})</span>` : ''}</dt><dd>${esc(def)}</dd></div>`).join('')}</dl>`;

const abrTable = items => `<table class="stack glabr"><thead><tr><th>Abreviatura</th><th>Significado</th><th>Origen latino</th></tr></thead><tbody>${
  items.map(([a, m, l]) => `<tr data-q="${esc(plain(a + ' ' + m + ' ' + (l || '')))}"><td><b>${esc(a)}</b></td><td>${esc(m)}</td><td>${l ? `<i>${l}</i>` : ''}</td></tr>`).join('')}</tbody></table>`;

const arma = () => `<div class="glarma"><h4>Arma la palabra <small>con el Modo repaso, adivina el resultado</small></h4><div class="glarma__grid">${
  ARMA.map(([a, b, w, m]) => `<div class="glarma__it" data-q="${plain(w + ' ' + a + ' ' + b)}"><span class="glp">${a}</span><i>+</i><span class="glp">${b}</span><i>=</i><b>${w}</b><small>${m}</small></div>`).join('')}</div></div>`;

listEl.innerHTML = G.map(s => `<div class="glgrp" id="gl-${s.id}" style="--c:var(--gl-${s.id})">
  <h3><span class="dot"></span>${s.t}</h3>
  ${s.intro ? `<p class="glintro">${s.intro}</p>` : ''}
  ${s.sub.map(sb => `<div class="glsub">${sb.t ? `<h4>${sb.t}</h4>` : ''}${sb.note ? `<p class="glnote">${sb.note}</p>` : ''}${s.kind === 'abrev' ? abrTable(sb.items) : dlItems(sb.items)}</div>`).join('')}
  ${s.kind === 'pieza' ? arma() : ''}
</div>`).join('') + '<p class="glnone" id="glnone" hidden>No hay ningún término con esas letras.</p>';

/* Buscador: filtra términos y definiciones (sin tildes) */
const total = CARDS.length;
const filter = () => {
  const q = plain(qEl.value.trim());
  let shown = 0;
  listEl.querySelectorAll('[data-q]').forEach(el => {
    const on = !q || el.dataset.q.includes(q);
    el.hidden = !on;
    if (on && !el.classList.contains('glarma__it')) shown++;
  });
  listEl.querySelectorAll('.glsub, .glarma').forEach(b => { b.hidden = !!q && !b.querySelector('[data-q]:not([hidden])'); });
  listEl.querySelectorAll('.glgrp').forEach(g => { g.hidden = !!q && !g.querySelector('[data-q]:not([hidden])'); });
  document.getElementById('glnone').hidden = shown > 0;
  qCnt.textContent = q ? `${shown} de ${total} términos` : `${total} términos`;
};
qEl.addEventListener('input', filter);
filter();

/* =========================================================
   2. FLASHCARDS
   Se hace la ronda entera. Las de "No la sé" se apartan para la
   ronda siguiente (y se guardan en "Mis difíciles"); al acabar
   cada ronda salen solo esas, barajadas, hasta saberlas todas.
   "Lo sé" a la primera: sale de "Mis difíciles".
   ========================================================= */
const fc = document.getElementById('glfc'),
      selEl = document.getElementById('glfsel'),
      dirSeg = document.getElementById('glfdir'),
      KEY = 'anatomia:glosario:dificiles';

let hard = new Set();
try { hard = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch { /* sin datos */ }
const saveHard = () => { try { localStorage.setItem(KEY, JSON.stringify([...hard])); } catch { /* modo privado */ } };

let dir = 'td', deck = [], later = [], round = 1, cur = null, flipped = false, firstTry = 0, again = new Set(), done = 0, size = 0;

const fillSelect = () => {
  const v = selEl.value || 'all';
  const nHard = CARDS.filter(c => hard.has(c.key)).length;
  selEl.innerHTML = `<option value="all">Todo el glosario (${CARDS.length})</option>` +
    G.map(s => `<option value="${s.id}">${s.t} (${CARDS.filter(c => c.s === s).length})</option>`).join('') +
    `<option value="hard"${nHard ? '' : ' disabled'}>★ Mis difíciles (${nHard})</option>`;
  selEl.value = (v === 'hard' && !nHard) ? 'all' : v;
};

const pool = () => {
  const v = selEl.value;
  return CARDS.filter(c => v === 'all' || (v === 'hard' ? hard.has(c.key) : c.s.id === v));
};

const start = (cards = pool()) => {
  deck = Anatomia.shuffle(cards);
  later = []; round = 1;
  size = deck.length; done = 0; firstTry = 0; again = new Set();
  next();
};

const face = (c, side) => {
  const showTerm = (dir === 'td') === (side === 'front');
  const cat = `<span class="glcard__cat">${c.sub ? (c.s.kind === 'pieza' ? c.sub : `${c.s.t.split(' por ')[0]} · ${c.sub}`) : c.s.t}</span>`;
  if (showTerm) {
    return `${cat}<p class="glcard__term">${esc(c.term)}</p>${c.orig && c.s.kind !== 'abrev' ? `<p class="glcard__or">${c.orig}</p>` : ''}` +
      (side === 'back' ? `<p class="glcard__ctx">${esc(c.def)}</p>` : `<span class="glcard__hint">${c.s.kind === 'abrev' ? '¿Qué significa?' : c.s.kind === 'pieza' ? '¿Qué significa esta pieza?' : '¿Qué es?'}</span>`);
  }
  const def = side === 'front' ? masked(c) : c.def;
  return `${cat}<p class="glcard__def">${esc(def)}</p>${c.orig && c.s.kind === 'abrev' ? `<p class="glcard__or">${origTxt(c)}</p>` : ''}` +
    (side === 'back' ? `<p class="glcard__ctx"><b>${esc(c.term)}</b>${c.orig && c.s.kind !== 'abrev' ? ` (${c.orig})` : ''}</p>` : `<span class="glcard__hint">${c.s.kind === 'abrev' ? '¿Qué abreviatura es?' : c.s.kind === 'pieza' ? '¿Qué pieza es?' : '¿Qué término es?'}</span>`);
};

const status = () => `<div class="glfc__st"><span>Ronda ${round} · sabidas <b>${done}</b> de ${size}</span><span>${deck.length + (cur ? 1 : 0)} en esta ronda${later.length ? ` · ${later.length} para la siguiente` : ''}</span>${round > 1 || done || later.length ? '<button type="button" class="glfc__reset" data-act="restart">↺ Empezar de nuevo con todas</button>' : ''}</div>
  <div class="qbar" aria-hidden="true"><i style="width:${size ? done / size * 100 : 0}%"></i></div>`;

const next = () => {
  flipped = false;
  cur = deck.shift() || null;
  if (!cur) return later.length ? roundEnd() : finish();
  fc.innerHTML = status() + `
    <div class="glcard" style="--c:var(--gl-${cur.s.id})" tabindex="0" role="button" aria-label="Tarjeta. Pulsa para darle la vuelta">
      <div class="glcard__in">
        <div class="glcard__f glcard__front">${face(cur, 'front')}</div>
        <div class="glcard__f glcard__back" aria-hidden="true">${face(cur, 'back')}</div>
      </div>
    </div>
    <div class="visually-hidden" aria-live="polite" id="glfclive"></div>
    <div class="glfc__act"><button type="button" class="qbtn glfc__show" data-act="flip">Ver respuesta <kbd>espacio</kbd></button></div>`;
};

const flip = () => {
  if (!cur || flipped) return;
  flipped = true;
  const card = fc.querySelector('.glcard');
  card.classList.add('flip');
  card.querySelector('.glcard__front').setAttribute('aria-hidden', 'true');
  card.querySelector('.glcard__back').removeAttribute('aria-hidden');
  fc.querySelector('#glfclive').textContent = card.querySelector('.glcard__back').textContent;
  fc.querySelector('.glfc__act').innerHTML =
    `<button type="button" class="glfc__no" data-act="no">✗ No la sé <kbd>1</kbd></button>
     <button type="button" class="glfc__yes" data-act="yes">✓ Lo sé <kbd>2</kbd></button>`;
  fc.querySelector('[data-act=yes]').focus({ preventScroll: true });
};

const answer = ok => {
  if (!cur || !flipped) return;
  if (ok) {
    done++;
    if (!again.has(cur.key)) { firstTry++; hard.delete(cur.key); }
  } else {
    again.add(cur.key);
    hard.add(cur.key);
    later.push(cur);   /* se aparta para la ronda siguiente */
  }
  saveHard();
  cur = null;
  next();
  fc.querySelector('.glcard, .glfc__end button')?.focus({ preventScroll: true });
};

/* Fin de una ronda con tarjetas pendientes: pausa y luego solo esas */
const roundEnd = () => {
  fc.innerHTML = status() + `<div class="glfc__end">
    <span class="big">Ronda ${round} terminada</span>
    <p>Llevas ${done} de ${size} sabidas. Te quedan <b>${later.length}</b> por aprender: vamos con ellas en la ronda ${round + 1}.</p>
    <div class="glfc__act"><button type="button" class="qbtn" data-act="round">Empezar ronda ${round + 1}</button></div></div>`;
  fc.querySelector('.glfc__reset')?.remove();   /* aquí ya hay su propio botón abajo */
  fc.querySelector('.glfc__act').insertAdjacentHTML('beforeend', '<button type="button" class="glfc__restart" data-act="restart">↺ Empezar de nuevo con todas</button>');
};
const nextRound = () => {
  deck = Anatomia.shuffle(later);
  later = []; round++;
  next();
};

const finish = () => {
  fillSelect();
  const missed = CARDS.filter(c => again.has(c.key));
  fc.innerHTML = status() + `<div class="glfc__end">
    <span class="big">${size ? '¡Mazo terminado!' : 'No hay tarjetas aquí'}</span>
    ${size ? `<p>${firstTry} de ${size} a la primera${firstTry === size ? '. ¡Perfecto!' : `; ${missed.length} te costaron y se han guardado en <b>★ Mis difíciles</b>.`}</p>` : '<p>Elige otro tema.</p>'}
    <div class="glfc__act">
      ${missed.length ? `<button type="button" class="glfc__no" data-act="missed">Repasar solo las ${missed.length} falladas</button>` : ''}
      <button type="button" class="qbtn" data-act="restart">Empezar de nuevo</button>
    </div></div>`;
  fc._missed = missed;
};

fc.addEventListener('click', e => {
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (act === 'flip') flip();
  else if (act === 'yes') answer(true);
  else if (act === 'no') answer(false);
  else if (act === 'restart') start();
  else if (act === 'round') nextRound();
  else if (act === 'missed') start(fc._missed);
  else if (e.target.closest('.glcard')) flipped ? null : flip();
});
fc.addEventListener('keydown', e => {
  if (e.target.matches('input, select')) return;
  if ((e.key === ' ' || e.key === 'Enter') && e.target.closest('.glcard')) { e.preventDefault(); flip(); }
  else if (flipped && (e.key === '1' || e.key === 'ArrowLeft')) { e.preventDefault(); answer(false); }
  else if (flipped && (e.key === '2' || e.key === 'ArrowRight')) { e.preventDefault(); answer(true); }
  else if (!flipped && e.key === ' ') { e.preventDefault(); flip(); }
});

selEl.addEventListener('change', () => start());
dirSeg.addEventListener('click', e => {
  const b = e.target.closest('button[data-d]');
  if (!b) return;
  dir = b.dataset.d;
  dirSeg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  start();
});

fillSelect();
start();

/* =========================================================
   3. TEST: 20 preguntas al azar, cada vez que se abre la página
   ========================================================= */
const { shuffle } = Anatomia;
const qs = shuffle(CARDS).slice(0, 20).map(c => {
  const same = CARDS.filter(o => o.s === c.s && o.term !== c.term && o.def !== c.def);
  const others = shuffle(same.length >= 3 ? same : CARDS.filter(o => o.term !== c.term && o.def !== c.def)).slice(0, 3);
  const opts = shuffle([c, ...others]);
  if (c.s.kind) {   /* abreviaturas y piezas: ¿qué significa? */
    return [`¿Qué significa <b>${esc(c.term)}</b>${c.orig && c.s.kind === 'pieza' ? ` (${c.orig})` : ''}?`,
      opts.map(o => esc(o.def)), opts.indexOf(c),
      `<b>${esc(c.term)}</b>: ${esc(c.def)}${c.orig && c.s.kind === 'abrev' ? ` (latín: <i>${c.orig}</i>)` : ''}`];
  }
  return [`¿Qué término es? «${esc(masked(c))}»`,
    opts.map(o => esc(o.term)), opts.indexOf(c),
    `<b>${esc(c.term)}</b>: ${esc(c.def)}`];
});
Anatomia.preguntas.glosario = qs;
}
