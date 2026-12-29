/* =========================================================
   12. Ojo
   - 2 láminas (globo ocular en corte; anejos vistos de frente)
     con js/lamina.js
   - Dibujos con botones: día / noche y párpado normal,
     entropión y ectropión
   - Ordena: camino de la luz, camino de la lágrima, capas del párpado
   - Clasifica: partes del ojo, patologías y tratamientos
   Los tratamientos NO están en los apuntes: van como "Ampliación".
   ========================================================= */
{
const { lamina, ordena, clasifica } = Anatomia;
const E = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
/* arco del globo (centro 400,250), de a0 a a1 grados; 0 = fondo del ojo, negativo = arriba */
const arco = (r, a0, a1) => {
  const p = a => `${(400 + r * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(250 + r * Math.sin(a * Math.PI / 180)).toFixed(1)}`;
  return `M${p(a0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`;
};

/* ---------- 1. El globo ocular en corte ---------- */
lamina('oj-l-glo', {
  1: ["Córnea", "cor", "Paso 1 de la luz", [190, 250], [118, 290, 'middle'],
    "La zona más externa del ojo. Es una membrana gruesa y transparente que permite la entrada de la luz.",
    "Es la ventana: gruesa, pero transparente.",
    [['t', "M247 146 Q130 250 247 354", 13]]],
  2: ["Humor acuoso", "acu", "Paso 2 de la luz", [220, 196], [120, 130, 'middle'],
    "Líquido claro como el agua que llena el espacio entre la córnea y el cristalino. Es muy importante para mantener la presión intraocular.",
    "Acuoso = Agua = Adelante.",
    [['f', "M250 158 Q148 250 250 342 L286 322 Q268 250 286 178 Z"]]],
  3: ["Iris", "iri", "Paso 3 de la luz", [262, 318], [190, 420, 'middle'],
    "Forma parte de la estructura vascular del ojo. Está entre la córnea y el cristalino y regula la entrada de luz.",
    "Es la cortina de color que se abre y se cierra.",
    [['t', "M262 160 L254 216 M262 340 L254 284", 11]]],
  4: ["Cristalino", "cri", "Paso 4 de la luz", [312, 250], [396, 214, 'middle'],
    "Estructura sólida y elástica, biconvexa y capaz de cambiar de forma. Sus fibras forman capas concéntricas que pueden pelarse como una cebolla.",
    "CRIstalino = la lente de CRIstal, con capas de cebolla.",
    [['f', E(312, 250, 36, 68)], ['f', E(312, 250, 25, 50)], ['f', E(312, 250, 14, 31)]]],
  5: ["Humor vítreo", "vit", "Paso 5 de la luz", [440, 290], [440, 336, 'middle'],
    "Ocupa el espacio entre el cristalino y la retina, y sujeta la retina contra la coroides. A diferencia del humor acuoso, no se reemplaza continuamente.",
    "Vítreo = Viejo: es siempre el mismo.",
    [['f', "M308 180 Q336 116 400 98 A152 152 0 0 1 400 402 Q336 384 308 320 Q350 304 350 250 Q350 196 308 180 Z"]]],
  6: ["Retina", "ret", "Paso 6 de la luz", [512, 364], [600, 420, 'start'],
    "En el fondo del ojo. Aquí llega la luz: están las células receptoras, sensibles a la luz.",
    "La Retina Recibe.",
    [['t', arco(160, -122, 122), 9]]],
  7: ["Tapetum lucidum", "tap", "Fondo del ojo · espejo", [522, 132], [600, 96, 'start'],
    "Estructura celular y avascular (sin vasos) del fondo del ojo. Refleja la luz en muchos colores y aumenta la estimulación de las células receptoras. Se cree que es una adaptación nocturna.",
    "Es el espejo que hace brillar los ojos del gato de noche.",
    [['t', arco(171, -76, -12), 10]]],
  8: ["Pupila", "gri", "De apoyo · en tus láminas", [254, 250], [118, 212, 'middle'],
    "El hueco del centro del iris, por donde pasa la luz. (Tus apuntes solo la señalan en las láminas.)",
    "No es una pieza: es un agujero.",
    [['t', "M254 226 V274", 5]]],
  9: ["Cuerpo ciliar", "gri", "De apoyo · en tus láminas", [286, 150], [270, 56, 'middle'],
    "Está detrás del iris y sujeta el cristalino. (Ampliación: también produce el humor acuoso. Te ayudará a entender el glaucoma.)",
    "Es el grifo del humor acuoso.",
    [['f', "M264 146 L294 134 L306 180 L276 172 Z"], ['f', "M264 354 L294 366 L306 320 L276 328 Z"]]],
  10: ["Coroides", "gri", "De apoyo · en tus láminas", [400, 430], [400, 482, 'middle'],
    "Capa situada entre la retina y la esclerótica. El humor vítreo sujeta la retina contra ella. (Ampliación: lleva los vasos que alimentan la retina.)",
    "La capa del medio, la de los vasos.",
    [['t', arco(181, -134, 134), 9]]],
  11: ["Esclerótica", "gri", "De apoyo · en tus láminas", [478, 74], [560, 44, 'start'],
    "La capa de fuera del globo. (Tus apuntes solo la señalan en las láminas: es lo que llamamos «el blanco del ojo».)",
    "ESClerótica = la ESCayola del ojo: dura y blanca.",
    [['t', arco(193, -146, 146), 12]]],
  12: ["Nervio óptico", "gri", "De apoyo · clave en el glaucoma", [650, 272], [650, 330, 'middle'],
    "Sale por el fondo del ojo. Es el que se daña en el glaucoma. (Ampliación: lleva la información de la retina al cerebro.)",
    "Es el cable que conecta la cámara.",
    [['t', "M590 270 H704", 26]]],
}, 'Un ojo cortado por la mitad. La luz entra por la izquierda. Del 1 al 6 los números siguen <b>el camino de la luz</b>, el mismo orden que tus apuntes. En gris, las piezas de apoyo.', [12, 11, 10, 5, 7, 6, 2, 9, 8, 3, 4, 1]);

/* ---------- 2. Los anejos, de frente ---------- */
lamina('oj-l-ane', {
  1: ["Párpado superior", "par", "Párpados", [400, 146], [400, 92, 'middle'],
    "Pliegue músculo-fibroso que protege el ojo y distribuye la lágrima. Es más amplio y móvil que el inferior.",
    "El de arriba hace casi todo el trabajo: es la persiana.",
    [['f', "M256 244 Q396 36 592 214 L572 218 Q404 92 274 242 Z"]]],
  2: ["Párpado inferior", "par", "Párpados", [450, 310], [480, 372, 'middle'],
    "Pliegue músculo-fibroso, menos amplio y menos móvil que el superior.",
    "El de abajo se mueve poco: es el alféizar.",
    [['f', "M256 250 Q420 392 592 222 L574 222 Q424 338 274 248 Z"]]],
  3: ["Membrana nictitante", "nic", "Tercer párpado", [322, 224], [204, 132, 'middle'],
    "O tercer párpado. Es tejido conectivo y está en el ángulo interno (medial) del ojo, en perros y gatos. Ayuda a proteger el ojo y a distribuir la lágrima.",
    "NICtitante = el párpado que se esconde junto a la NarIz.",
    [['f', "M277 243 Q318 190 358 168 Q376 226 350 282 Q306 266 277 243 Z"]]],
  4: ["Glándula lagrimal principal", "lag", "Produce lágrima", [566, 118], [610, 74, 'middle'],
    "Produce lágrima, junto con las glándulas de la membrana nictitante y otras pequeñas glándulas accesorias. (Su lugar, arriba y hacia fuera, es ampliación.)",
    "Es la ducha: moja desde arriba.",
    [['f', "M526 114 Q540 86 578 96 Q612 112 604 146 Q590 160 566 146 Q548 126 526 114 Z"]]],
  5: ["Glándula de la membrana nictitante", "lag", "Produce lágrima", [332, 268], [300, 404, 'middle'],
    "Glándula asociada al tercer párpado. También produce lágrima.",
    "El tercer párpado lleva su propio grifo.",
    [['f', E(332, 262, 22, 12)]]],
  6: ["Conductos lagrimales", "lag", "Drenan la lágrima", [200, 284], [84, 236, 'middle'],
    "Sistema de conductos que drena la lágrima desde el ojo hacia la cavidad nasal.",
    "Es el desagüe: por eso al llorar moquea la nariz.",
    [['t', "M262 236 Q236 226 220 248 M262 258 Q238 268 220 248 M220 248 Q186 306 142 342", 7]]],
  7: ["Cavidad nasal", "gri", "Final de la lágrima", [100, 356], [100, 414, 'middle'],
    "Aquí acaba la lágrima después de limpiar el ojo.",
    "Del ojo a la nariz.",
    [['f', "M44 350 Q58 314 104 318 Q152 324 154 354 Q146 388 100 390 Q50 388 44 350 Z"]]],
}, 'Un ojo visto de frente, con la nariz a la izquierda. En <b>rosa</b>, los párpados; en <b>azul</b>, el aparato lagrimal.', [4, 6, 7, 3, 5, 1, 2]);

/* ---------- Dibujos con botones ---------- */
document.querySelectorAll('#p-ojo .ojint').forEach(box => {
  const svg = box.querySelector('svg'), txt = box.querySelectorAll('[data-x]');
  box.querySelector('.seg').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    svg.dataset.on = b.dataset.t;
    txt.forEach(p => { p.hidden = p.dataset.x !== b.dataset.t; });
    box.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
});

/* ---------- Ordena ---------- */
ordena('oj', {
  luz: { q: 'Entra un rayo de luz: ¿qué encuentra primero?', items: [["Córnea", "cor"], ["Humor acuoso", "acu"], ["Iris", "iri"], ["Cristalino", "cri"], ["Humor vítreo", "vit"], ["Retina", "ret"]] },
  lagrima: { q: 'El viaje de una lágrima: ¿qué pasa primero?', items: [["Las glándulas la producen", "lag"], ["Los párpados la distribuyen", "par"], ["Los conductos lagrimales la drenan", "lag"], ["Llega a la cavidad nasal", "gri"]] },
  parpado: { q: 'Capas del párpado: ¿cuál es la más externa?', items: [["Piel", "par"], ["Capa músculo-fibrosa", "nic"], ["Conjuntiva palpebral", "cnj"]] },
});

/* ---------- Clasifica ---------- */
clasifica('oj-c-ana', { c: ["Córnea", "cor"], a: ["Humor acuoso", "acu"], i: ["Iris", "iri"], l: ["Cristalino", "cri"], v: ["Humor vítreo", "vit"], t: ["Tapetum lucidum", "tap"] }, [
  ["Membrana gruesa y transparente", "c", "Es la zona más externa del ojo."],
  ["Permite la entrada de la luz", "c", "La córnea deja entrar; el iris regula cuánta."],
  ["Mantiene la presión intraocular", "a", "Si esa presión sube, aparece el glaucoma."],
  ["Líquido entre la córnea y el cristalino", "a", "Acuoso = Adelante."],
  ["Regula cuánta luz entra", "i", "Se abre y se cierra como una cortina."],
  ["Forma parte de la estructura vascular", "i", "Está entre la córnea y el cristalino."],
  ["Sus capas se pelan como una cebolla", "l", "Son fibras muy regulares, en capas concéntricas."],
  ["Sólido, elástico y biconvexo", "l", "Puede cambiar de forma."],
  ["Sujeta la retina contra la coroides", "v", "Está entre el cristalino y la retina."],
  ["No se reemplaza continuamente", "v", "Vítreo = Viejo: siempre el mismo."],
  ["Refleja la luz en muchos colores", "t", "Por eso brillan los ojos de noche."],
  ["Es avascular y una adaptación nocturna", "t", "Aprovecha dos veces la misma luz."],
]);
const PAT = { j: ["Conjuntivitis", "cnj"], g: ["Glaucoma", "acu"], k: ["Catarata", "cri"], u: ["Úlcera corneal", "cor"], s: ["Ojo seco (QCS)", "lag"], n: ["Entropión", "par"], c: ["Ectropión", "nic"] };
clasifica('oj-c-pat', PAT, [
  ["Aumenta la presión dentro del ojo", "g", "Esa presión daña el nervio óptico."],
  ["Se daña el nervio óptico", "g", "Sin tratamiento, la pérdida de visión es irreversible."],
  ["El cristalino deja de ser transparente", "k", "Visión borrosa o incluso ceguera."],
  ["Perro diabético con la pupila blanquecina", "k", "Es frecuente en la diabetes y en animales mayores."],
  ["Herida en la superficie de la córnea", "u", "Por traumatismos, cuerpos extraños o infecciones."],
  ["Se ha arañado el ojo: lagrimea y lo cierra", "u", "Dolor, lagrimeo y cierre del ojo."],
  ["Se produce poca lágrima", "s", "Provoca sequedad, inflamación y daño."],
  ["Membrana interior del párpado inflamada", "j", "-itis = inflamación; aquí, de la conjuntiva."],
  ["Ojo rojo con secreción por una alergia", "j", "También la causan infecciones e irritantes."],
  ["El párpado se enrolla hacia dentro", "n", "ENtropión = hacia dENtro."],
  ["Las pestañas rozan la córnea", "n", "Causan irritación o úlceras."],
  ["El párpado cae hacia fuera", "c", "ECtropión = EXterior."],
  ["El ojo queda más expuesto", "c", "Predispone a infecciones o irritaciones."],
]);
clasifica('oj-c-tra', PAT, [
  ["Gotas que bajan la presión, con urgencia", "g", "Cada hora cuenta para salvar el nervio óptico."],
  ["Cirugía para quitar el cristalino opaco y poner una lente", "k", "Ninguna gota devuelve la transparencia."],
  ["Colirio antibiótico, analgesia y collar isabelino", "u", "Evita la infección mientras la córnea cicatriza."],
  ["Los corticoides están prohibidos: impiden cicatrizar", "u", "Por eso se tiñe el ojo con fluoresceína antes de elegir colirio."],
  ["Ciclosporina y lágrimas artificiales, casi siempre de por vida", "s", "Una estimula la lágrima y la otra la sustituye."],
  ["Quitar la causa: alergia, irritante o infección", "j", "El colirio depende de esa causa."],
  ["Cirugía para dar la vuelta al párpado hacia fuera", "n", "En cachorros, antes se ponen puntos temporales."],
  ["Leve: lubricar. Grave: cirugía para ajustar el párpado", "c", "Los casos leves no siempre se operan."],
]);
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.ojo = [
["¿Por qué está constituido el ojo?", ["Solo por el globo ocular", "Por el globo ocular y sus anejos", "Por la retina y el cerebro", "Por la órbita y el hueso temporal"], 1, "Anejos: músculos oculares, párpados y aparato lagrimal."],
["¿Dónde está alojada la mayoría de las estructuras del ojo?", ["En la órbita ocular", "En la cavidad nasal", "En el hueso temporal", "En la nasofaringe"], 0, "El hueso temporal protege el oído, no el ojo."],
["¿Qué estructuras inervan los movimientos del globo ocular?", ["Los nervios espinales", "El plexo braquial", "Los pares craneales", "El nervio ciático"], 2, "Los movimientos dependen de varios músculos, inervados por pares craneales."],
["¿Qué forma tiene el globo ocular?", ["Biconvexa", "Casi esférica", "De embudo", "Cilíndrica"], 1, "Biconvexo es el cristalino."],
["¿Cuál es el orden de la luz al entrar en el ojo?", ["Iris, córnea, retina, cristalino", "Cristalino, humor acuoso, córnea, retina", "Retina, humor vítreo, cristalino, córnea", "Córnea, humor acuoso, iris, cristalino, humor vítreo, retina"], 3, "Cada Amigo Invita: Café, Vino y Ron."],
["¿Cuál es la zona más externa del ojo?", ["La córnea", "El iris", "La retina", "El cristalino"], 0, "Una membrana gruesa y transparente."],
["¿Cuál es la función de la córnea?", ["Regular la cantidad de luz", "Producir lágrimas", "Permitir la entrada de la luz", "Reflejar la luz"], 2, "Regular la cantidad de luz es tarea del iris."],
["¿Dónde está el humor acuoso?", ["Entre el cristalino y la retina", "Entre la córnea y el cristalino", "Entre la retina y la coroides", "Dentro de la glándula lagrimal"], 1, "Acuoso = Adelante. Detrás está el vítreo."],
["¿En qué tiene un papel muy importante el humor acuoso?", ["En el color del ojo", "En la visión nocturna", "En el movimiento de los párpados", "En el mantenimiento de la presión intraocular"], 3, "Si la presión sube, hay glaucoma."],
["¿Qué hace el iris?", ["Regula la entrada de luz", "Sujeta la retina", "Drena la lágrima", "Cambia de forma para pelarse"], 0, "Es parte de la estructura vascular del ojo."],
["¿Entre qué dos estructuras se sitúa el iris?", ["El cristalino y la retina", "La retina y el tapetum", "La córnea y el cristalino", "El párpado y la córnea"], 2, "Está bañado por el humor acuoso."],
["¿Cómo es el cristalino?", ["Líquido y transparente", "Sólido, elástico y biconvexo", "Fibroso y blanco", "Vascular y plano"], 1, "Además, puede cambiar de forma."],
["¿A qué se parecen las capas del cristalino?", ["A una cebolla", "A un panal", "A una esponja", "A un caracol"], 0, "Son capas concéntricas de fibras muy regulares."],
["¿Dónde está el humor vítreo?", ["Entre la córnea y el iris", "En los conductos lagrimales", "Entre el cristalino y la retina", "Bajo los párpados"], 2, "Vítreo = detrás."],
["¿Qué diferencia al humor vítreo del acuoso?", ["Que es rojo", "Que no se reemplaza continuamente", "Que está fuera del ojo", "Que contiene lágrima"], 1, "Vítreo = Viejo."],
["¿Contra qué sujeta el humor vítreo a la retina?", ["Contra el cristalino", "Contra la córnea", "Contra el iris", "Contra la coroides"], 3, "Así la mantiene en su sitio."],
["¿Qué es el tapetum lucidum?", ["Una estructura celular y avascular que refleja la luz", "Una glándula lagrimal", "El tercer párpado", "Un músculo ocular"], 0, "Está en el fondo del ojo."],
["¿Para qué se cree que sirve el tapetum?", ["Para enfriar el ojo", "Para la adaptación nocturna", "Para producir humor acuoso", "Para mover el globo"], 1, "Al reflejar la luz, estimula más las células receptoras."],
["¿Cuáles son las funciones de los anejos oculares?", ["Enfocar y transmitir", "Reflejar y absorber la luz", "Producir y drenar humor vítreo", "Proteger, lubricar y permitir el movimiento"], 3, "Proteger, lubricar y mover."],
["¿Cuáles son los anejos oculares?", ["Córnea, iris y retina", "Humor acuoso y humor vítreo", "Fascia orbitaria, músculos oculares, párpados y aparato lagrimal", "Tapetum, coroides y nervio óptico"], 2, "Todo lo que ayuda al globo, sin ser parte de él."],
["¿Qué párpado es más amplio y móvil?", ["El superior", "El inferior", "El tercero", "Los tres por igual"], 0, "El superior cubre casi todo al parpadear."],
["¿Qué capa del párpado es responsable del movimiento?", ["La piel", "La músculo-fibrosa", "La conjuntiva palpebral", "La coroides"], 1, "Es la capa intermedia."],
["¿Cómo se llama la capa interna del párpado?", ["Esclerótica", "Fascia orbitaria", "Membrana nictitante", "Conjuntiva palpebral"], 3, "Es una mucosa en contacto directo con el ojo."],
["¿Cuál es la función de la lágrima?", ["Lubricar, limpiar y proteger la superficie ocular", "Mantener la presión intraocular", "Nutrir la retina", "Reflejar la luz"], 0, "La presión depende del humor acuoso."],
["¿Hacia dónde se drena la lágrima?", ["Hacia el oído medio", "Hacia la boca", "Hacia la cavidad nasal", "Hacia el humor acuoso"], 2, "Por los conductos lagrimales."],
["¿Qué es la membrana nictitante?", ["La capa interna de la retina", "El tercer párpado", "La cubierta del cristalino", "Una glándula sebácea"], 1, "Tejido conectivo que protege y distribuye la lágrima."],
["¿Dónde está el tercer párpado?", ["En el ángulo externo", "En el fondo del ojo", "Detrás del cristalino", "En el ángulo interno (medial)"], 3, "Junto a la nariz, en perros y gatos."],
["¿Qué es la conjuntivitis?", ["La inflamación de la membrana que recubre el ojo y el interior de los párpados", "El aumento de la presión ocular", "La pérdida de transparencia del cristalino", "La falta de lágrima"], 0, "-itis = inflamación."],
["¿Qué causa la conjuntivitis?", ["Solo la edad", "Infecciones, alergias o irritantes", "La diabetes", "Un párpado muy corto"], 1, "Provoca enrojecimiento, secreción y molestias."],
["¿Qué ocurre en el glaucoma?", ["Falta lágrima", "El párpado se enrolla", "Aumenta la presión intraocular y se daña el nervio óptico", "Se opaca el cristalino"], 2, "Causa dolor intenso y puede dejar ciego de forma irreversible."],
["¿Qué estructura pierde transparencia en la catarata?", ["La córnea", "La retina", "El humor vítreo", "El cristalino"], 3, "La luz no puede pasar bien: visión borrosa o ceguera."],
["¿En qué animales es frecuente la catarata?", ["En mayores o con diabetes", "En los que tienen otitis", "Solo en gatos jóvenes", "En los de orejas caídas"], 0, "Edad y diabetes."],
["¿Qué signos produce la úlcera corneal?", ["Ninguno", "Dolor, lagrimeo y cierre del ojo", "Brillo nocturno", "Pérdida de equilibrio"], 1, "Es una herida en la córnea: duele mucho."],
["¿A qué se debe la queratoconjuntivitis seca?", ["A un exceso de presión", "A un cuerpo extraño", "A una producción insuficiente de lágrima", "A una alteración del cristalino"], 2, "Es el ojo seco."],
["¿Qué es el entropión?", ["El párpado se enrolla hacia dentro", "El párpado se desplaza hacia fuera", "El ojo se sale de la órbita", "La pupila no se cierra"], 0, "ENtropión = hacia dENtro. Las pestañas rozan la córnea."],
["¿Qué problema puede causar el entropión en la córnea?", ["Catarata", "Glaucoma", "Diabetes", "Úlceras"], 3, "Por el roce continuo de las pestañas."],
["¿Por qué el ectropión predispone a infecciones?", ["Porque sube la presión", "Porque el ojo queda más expuesto", "Porque sobra lágrima dentro del ojo", "Porque se opaca la córnea"], 1, "El párpado se desplaza hacia fuera."],
["(Ampliación) ¿Qué patología es una urgencia porque la visión se puede perder para siempre?", ["El ectropión leve", "La catarata del animal mayor", "El glaucoma agudo", "Una alergia ocular"], 2, "Hay que bajar la presión cuanto antes."],
["(Ampliación) ¿Cuál es el único tratamiento que devuelve la visión en la catarata?", ["Lágrimas artificiales", "Un colirio antibiótico", "Una dieta especial", "La cirugía"], 3, "Se retira el cristalino opaco y se pone una lente."],
["(Ampliación) ¿Para qué se usa la fluoresceína?", ["Para detectar úlceras en la córnea", "Para medir la presión", "Para medir la lágrima", "Para dormir el ojo"], 0, "El colorante se pega en la zona herida."],
["(Ampliación) ¿Qué medicamento hay que evitar si hay una úlcera corneal?", ["Los antibióticos", "Los corticoides", "Las lágrimas artificiales", "Los analgésicos"], 1, "Impiden que cicatrice y pueden empeorarla."],
["(Ampliación) ¿Qué mide el test de Schirmer?", ["La presión del ojo", "La agudeza visual", "La cantidad de lágrima", "El tamaño de la pupila"], 2, "Sirve para diagnosticar el ojo seco."],
["(Ampliación) ¿Cómo es normalmente el tratamiento del ojo seco?", ["Una sola inyección", "Cirugía urgente", "No tiene tratamiento", "Con colirios, casi siempre de por vida"], 3, "Ciclosporina para estimular la lágrima y lágrimas artificiales."],
["(Ampliación) ¿Qué se suele hacer con un cachorro muy joven con entropión?", ["Quitarle el ojo", "Ponerle puntos temporales y esperar a que crezca", "Darle corticoides", "Nada hasta que sea mayor"], 1, "La cirugía definitiva se hace cuando la cabeza ya ha crecido."],
];
