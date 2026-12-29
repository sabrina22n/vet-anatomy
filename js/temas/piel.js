/* =========================================================
   10. Piel
   - 3 láminas (corte de la piel, células de la epidermis, folículo
     compuesto) con js/lamina.js
   - Botón "Hace frío": el pelo se eriza
   - Ordena: capas y queratinización
   - Clasifica: funciones, capas y glándulas
   ========================================================= */
{
const { lamina, ordena, clasifica } = Anatomia;
const E = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;

/* ---------- 1. La piel en corte ---------- */
{
  /* límite ondulado entre epidermis y dermis, de izquierda a derecha y al revés */
  const xs = Array.from({ length: 11 }, (_, i) => 250 + i * 30);
  const ONDA = 'M190 140 Q205 156 220 140 ' + xs.map(x => `T${x} 140`).join(' ');
  const VUELTA = 'L550 140 Q535 124 520 140 ' + xs.map(x => `T${740 - x} 140`).join(' ');
  const grasa = [[212, 322], [246, 344], [272, 320], [345, 350], [452, 324], [470, 352], [504, 334], [214, 356], [300, 354]].map(([x, y]) => ['f', E(x, y, 15, 12)]);
  lamina('pi-l-cor', {
    1: ["Epidermis", "epd", "Capa 1 · la más superficial", [204, 122], [182, 126, 'end'],
      "La capa más superficial. En el perro y el gato está formada por 2-5 capas de células, de 4 tipos distintos. Se renueva sin parar: la queratinización dura de 20 a 22 días.",
      "EPI = encima.",
      [['f', `M190 108 H550 ${VUELTA} Z`]]],
    2: ["Membrana basal", "mba", "Zona de unión", [546, 142], [568, 146, 'start'],
      "Es la zona de unión entre la epidermis y la dermis: ahí se anclan. Mantiene la arquitectura tisular e interviene en la cicatrización de las heridas.",
      "Es el pegamento entre la capa 1 y la 2.",
      [['t', ONDA, 5]]],
    3: ["Dermis", "der", "Capa 2 · la del medio", [534, 214], [568, 218, 'start'],
      "También llamada corion. Es tejido conectivo: células, fibras de colágeno y elastina, y sustancia fundamental amorfa. Es más gruesa que la epidermis y da elasticidad y resistencia. Contiene los anejos, los vasos y las terminaciones nerviosas.",
      "Aquí vive casi todo: pelo, glándulas, vasos y nervios.",
      [['f', `${ONDA} V300 H190 Z`]]],
    4: ["Estrato adiposo", "hpd", "Capa 3 · hipodermis", [534, 332], [568, 336, 'start'],
      "La parte más superficial de la hipodermis o tejido subcutáneo. La grasa es reserva energética, sostiene los contornos, ayuda en la termorregulación y sirve de acolchado protector.",
      "HIPO = debajo. Es un edredón: abriga, acolcha y guarda energía.",
      [['f', "M190 300 H550 V372 H190 Z"], ...grasa]],
    5: ["Estrato fibroso", "fib", "Capa 3 · hipodermis", [534, 392], [568, 396, 'start'],
      "La parte más profunda de la hipodermis. Incluye el músculo cutáneo o panículo, que sacude la piel ante estímulos irritantes, mueve los bigotes y da expresión a la cara.",
      "Es el músculo con el que el animal se sacude una mosca.",
      [['f', "M190 372 H550 V412 H190 Z"], ...[382, 392, 402].map(y => ['t', `M194 ${y} H546`, 1.5])]],
    6: ["Pelo", "pel", "Anejo cutáneo", [392, 48], [366, 40, 'end'],
      "Se produce en el folículo piloso y está formado por queratinocitos muertos.",
      "El pelo que ves está muerto: por eso cortarlo no duele.",
      [['t', "M318 300 L368 110 Q380 64 408 16", 6]]],
    7: ["Folículo piloso", "fol", "Anejo cutáneo · en la dermis", [320, 284], [182, 306, 'end'],
      "Estructura especializada que produce el pelo. En el perro y el gato los folículos son compuestos: uno primario y varios secundarios.",
      "Es la maceta y el pelo es la planta.",
      [['t', "M314 312 L366 114", 22], ['f', E(313, 312, 18, 16)]]],
    8: ["Glándula sebácea", "seb", "Anejo cutáneo · grasa", [390, 166], [412, 62, 'start'],
      "Formada por células productoras de lípidos y anexa al pelo. Su control es hormonal. Su secreción oleosa mantiene la piel flexible y retiene la humedad.",
      "SEBácea = SEBO: la crema hidratante de la piel.",
      [['f', E(384, 160, 17, 13)], ['f', E(402, 172, 13, 12)], ['f', E(380, 178, 14, 11)]]],
    9: ["Músculo erector", "ere", "Anejo cutáneo · eriza el pelo", [410, 204], [418, 270, 'middle'],
      "Une el folículo con la parte alta de la dermis. Cuando hace frío se contrae y el pelo se eriza: queda una capa de aire que aísla.",
      "Erector = pone el pelo ERECTO, de punta.",
      [['t', "M338 246 Q400 222 466 160", 10]]],
    10: ["Glándula sudorípara", "sud", "Anejo cutáneo · sudor", [505, 200], [540, 88, 'start'],
      "Las hay de dos tipos: apocrinas (casi toda la piel, secreción espesa, feromonas) y ecrinas (almohadillas, sudor más acuoso). En perros y gatos casi no sirven para regular la temperatura.",
      "Es el ovillo con un tubo que sube.",
      [['t', "M505 110 Q496 150 505 190 Q512 226 505 258", 7], ['t', "M505 258 Q478 262 486 278 Q502 292 520 276 Q526 262 506 268 Q488 282 500 294 Q516 298 524 288", 8]]],
    11: ["Vasos sanguíneos", "art", "Dermis e hipodermis", [226, 226], [182, 230, 'end'],
      "Arterias en rojo y venas en azul. Los cambios en la circulación de la piel ayudan a regular la temperatura. La circulación cutánea está muy relacionada con el músculo cutáneo: en cirugía hay que preservarlo.",
      "La epidermis no tiene vasos: los vasos llegan solo hasta la dermis.",
      [['t', "M214 408 L214 320 Q214 270 222 230 Q228 196 212 168", 6], ['t', "M230 408 L230 320 Q230 270 238 230 Q244 196 236 168", 6, 'ven']]],
    12: ["Corpúsculo de Meissner", "ner", "Terminación nerviosa · alta", [292, 188], [182, 182, 'end'],
      "Está en la parte alta de la dermis, justo debajo de la epidermis. Las terminaciones nerviosas permiten percibir el tacto y la presión (Meissner capta sobre todo el tacto suave).",
      "Meissner, Muy arriba. Pacini, Profundo.",
      [['f', E(295, 154, 8, 13)], ['t', "M294 166 Q284 230 268 298", 3]]],
    13: ["Corpúsculo de Pacini", "ner", "Terminación nerviosa · profunda", [400, 336], [400, 434, 'middle'],
      "Está en la zona profunda de la piel. Las terminaciones nerviosas permiten percibir el tacto y la presión (Pacini capta sobre todo la presión y la vibración).",
      "Pacini = Profundo = Presión.",
      [['f', E(400, 336, 28, 21)], ['f', E(400, 336, 20, 14)], ['t', "M400 357 Q396 384 404 408", 3]]],
  }, 'Un bloque de piel cortado, con la superficie arriba. Del 1 al 5 son las <b>capas</b>, de fuera adentro; del 6 al 13, lo que hay <b>dentro</b> de ellas.', [1, 3, 4, 5, 2, 11, 12, 13, 9, 8, 7, 6, 10]);
}

/* ---------- 2. Las células de la epidermis ---------- */
{
  const cel = (x, y, rx, ry) => [['f', E(x, y, rx, ry)], ['f', E(x, y, rx * .3, ry * .36)]];
  const basal = [55, 105, 205, 255, 305, 355, 455, 505].flatMap(x => cel(x, 252, 23, 27));
  const suben = [[62, 194], [128, 194], [194, 194], [366, 194], [432, 194], [498, 194]].flatMap(([x, y]) => cel(x, y, 31, 22))
    .concat([70, 150, 230, 330, 410, 490].flatMap(x => cel(x, 153, 38, 13)));
  const corni = [[80, 124], [190, 124], [300, 124], [410, 124], [500, 124], [120, 107], [240, 107], [360, 107], [470, 107], [90, 90], [210, 90], [430, 90]].map(([x, y]) => ['f', E(x, y, 54 - (x > 480 ? 24 : 0), 7)])
    .concat([['f', "M296 74 Q344 46 396 60 Q348 60 306 82 Z"], ['f', "M70 66 Q110 44 152 58 Q112 58 78 74 Z"]]);
  lamina('pi-l-epi', {
    1: ["Células cornificadas", "cor", "Arriba · muertas", [512, 98], [548, 102, 'start'],
      "El final del viaje: queratinocitos aplanados, llenos de queratina, muertos y anucleados (sin núcleo). Acaban desprendiéndose del cuerpo.",
      "Planas, sin núcleo y a punto de caerse: la caspa.",
      corni],
    2: ["Queratinocitos que suben", "qsu", "En medio · madurando", [512, 172], [548, 176, 'start'],
      "A medida que ascienden a la superficie maduran: se aplanan y acumulan queratina.",
      "Cuanto más arriba, más planos.",
      suben],
    3: ["Queratinocitos basales", "epd", "Abajo · se dividen", [512, 246], [548, 250, 'start'],
      "Los queratinocitos de las capas inferiores se dividen activamente. De ellos salen todos los de arriba. Los queratinocitos son el 85 % de las células de la epidermis.",
      "La fábrica está en el sótano.",
      basal],
    4: ["Melanocito", "mel", "5 % · color", [155, 256], [155, 346, 'middle'],
      "Acumula melanina, el pigmento que protege frente a la radiación solar. Los melanocitos son el 5 % de las células.",
      "MELANocito = MELANina.",
      [['f', "M155 280 Q134 276 136 252 Q128 236 126 218 Q140 228 146 236 Q152 226 155 208 Q159 226 165 236 Q172 226 184 218 Q182 238 174 252 Q176 276 155 280 Z"]]],
    5: ["Célula de Langerhans", "lan", "4 tipos · defensa", [280, 190], [250, 34, 'middle'],
      "Uno de los 4 tipos de células de la epidermis. (Ampliación, no está en tus apuntes: es una célula de defensa, parte del sistema inmunológico.)",
      "Langerhans = Largos brazos para atrapar al intruso.",
      [['f', "M280 206 Q262 212 238 210 Q256 200 262 190 Q250 180 240 172 Q260 172 272 176 Q278 170 282 160 Q288 170 292 178 Q306 172 324 174 Q308 184 300 194 Q310 204 322 212 Q298 212 280 206 Z"]]],
    6: ["Célula de Merkel", "mer", "4 tipos · tacto", [405, 252], [405, 346, 'middle'],
      "Uno de los 4 tipos de células de la epidermis. (Ampliación, no está en tus apuntes: está en la capa basal, junto a una terminación nerviosa, y participa en el tacto.)",
      "Merkel: Me toca.",
      [['f', E(405, 254, 24, 25)], ['t', "M405 296 Q398 308 390 314", 3]]],
    7: ["Membrana basal", "mba", "Unión con la dermis", [512, 285], [548, 290, 'start'],
      "Las células de la epidermis están unidas entre sí y a la membrana basal por anclajes. Es más espesa en las zonas sin pelo y en las uniones muco-cutáneas.",
      "El suelo sobre el que se apoya toda la epidermis.",
      [['t', "M30 287 H532", 8]]],
    8: ["Dermis", "der", "Ya no es epidermis", [512, 336], [548, 340, 'start'],
      "La capa siguiente: tejido conectivo con células separadas, fibras y sustancia fundamental.",
      "Debajo de la membrana basal cambia todo: menos células y más fibras.",
      [['f', "M30 294 H532 V362 H30 Z"]]],
  }, 'La epidermis vista muy de cerca, con la superficie arriba. Fíjate en cómo cambian las células al subir: de redondas a planas.', [8, 7, 1, 2, 3, 5, 4, 6]);
}

/* ---------- 3. El folículo compuesto del perro ---------- */
lamina('pi-l-fol', {
  1: ["Folículo primario", "fol", "En el centro", [292, 306], [300, 376, 'middle'],
    "El folículo central. Va acompañado de una glándula sebácea, una glándula sudorípara y un músculo erector.",
    "El primario es el jefe: tiene todo el equipo.",
    [['t', "M291 318 L311 94", 28], ['f', E(290, 318, 23, 19)]]],
  2: ["Pelo primario", "pel", "De cobertura, protector", [320, 40], [338, 28, 'start'],
    "Sale del folículo primario. Es el pelo de cobertura, el que protege.",
    "Primario = el que se ve primero: el abrigo de fuera.",
    [['t', "M291 312 L323 10", 8]]],
  3: ["Glándula sebácea", "seb", "Equipo del primario", [346, 150], [372, 62, 'start'],
    "Acompaña al folículo primario. Los secundarios también pueden llevar una asociada.",
    "Es la única que también puede acompañar a los secundarios.",
    [['f', E(337, 143, 19, 14)], ['f', E(357, 157, 14, 13)], ['f', E(331, 164, 15, 12)]]],
  4: ["Glándula sudorípara", "sud", "Equipo del primario", [216, 268], [205, 336, 'middle'],
    "Acompaña al folículo primario. Los secundarios no la llevan.",
    "Solo va con el jefe.",
    [['t', "M296 120 Q250 140 238 190 Q230 224 224 246", 6], ['t', "M224 246 Q192 248 194 268 Q206 290 236 278 Q246 262 222 258 Q204 268 214 286 Q230 296 242 288", 8]]],
  5: ["Músculo erector", "ere", "Equipo del primario", [384, 192], [404, 262, 'start'],
    "Acompaña al folículo primario. Al contraerse, eriza el pelo.",
    "Solo va con el jefe.",
    [['t', "M304 232 Q380 206 440 128", 11]]],
  6: ["Folículos secundarios", "der", "Dos, a los lados", [112, 200], [104, 270, 'middle'],
    "Son dos folículos laterales, de los que salen los pelos secundarios. Pueden llevar asociada una glándula sebácea.",
    "Dos escoltas, uno a cada lado.",
    [['t', "M110 220 L122 94", 20], ['f', E(109, 222, 15, 13)], ['t', "M500 220 L512 94", 20], ['f', E(499, 222, 15, 13)]]],
  7: ["Pelos secundarios", "qsu", "El subpelo", [526, 54], [540, 26, 'middle'],
    "Salen de los folículos secundarios. Forman el subpelo.",
    "SEcundario = SUbpelo: el forro del abrigo.",
    [['t', "M109 216 L121 94 Q124 70 116 46 M121 94 Q128 70 134 48 M499 216 L511 94 Q514 70 506 46 M511 94 Q518 70 526 48", 3.5]]],
}, 'Un grupo de folículos del perro: <b>uno primario</b> en el centro con todo su equipo y <b>dos secundarios</b> a los lados.', [6, 7, 5, 3, 4, 1, 2]);

/* ---------- El pelo se eriza ---------- */
{
  const box = document.getElementById('pi-frio'), svg = box.querySelector('svg');
  box.querySelector('.seg').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    svg.classList.toggle('on', b.dataset.t === 'frio');
    box.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
}

/* ---------- Ordena ---------- */
ordena('pi', {
  capas: { q: 'De la superficie hacia dentro: ¿qué va primero?', items: [["Epidermis", "epd"], ["Membrana basal", "mba"], ["Dermis", "der"], ["Estrato adiposo", "hpd"], ["Estrato fibroso", "fib"]] },
  queratina: { q: 'La vida de un queratinocito: ¿qué pasa primero?', items: [["Se divide en las capas inferiores", "epd"], ["Asciende hacia la superficie", "qsu"], ["Se aplana y acumula queratina", "qsu"], ["Queda cornificado, muerto y sin núcleo", "cor"], ["Se desprende del cuerpo", "cor"]] },
});

/* ---------- Clasifica ---------- */
clasifica('pi-c-fun', { p: ["Protege", "fpr"], r: ["Regula", "fre"], m: ["Mueve", "fmu"], o: ["Produce", "fpo"], i: ["Informa", "fin"] }, [
  ["Evita que se pierdan agua y sales", "p", "Mantiene la integridad del cuerpo."],
  ["Frena golpes, microorganismos y sustancias nocivas", "p", "Es una barrera frente a los agentes externos."],
  ["Ayuda a combatir infecciones", "p", "Participa en el sistema inmunológico."],
  ["La pigmentación frena la radiación solar", "p", "El pigmento es otra forma de protección."],
  ["Mantiene la temperatura corporal", "r", "Con el tejido subcutáneo, la sudoración y la circulación de la piel."],
  ["Guarda agua, grasas y vitaminas", "r", "Es una reserva de sustancias."],
  ["Es flexible y deja que el cuerpo se mueva", "m", "También contribuye a mantener su forma."],
  ["Forma pelo, uñas y cuernos", "o", "Son sus anexos."],
  ["Con el sol, ayuda a obtener vitamina D", "o", "Gracias a la acción del sol."],
  ["Percibe el tacto y la presión", "i", "Informa al animal de lo que lo toca."],
  ["Su aspecto cambia si hay una enfermedad interna", "i", "Te informa a ti: refleja el estado general de salud."],
]);
clasifica('pi-c-cap', { e: ["Epidermis", "epd"], b: ["Membrana basal", "mba"], d: ["Dermis", "der"], h: ["Hipodermis", "hpd"] }, [
  ["Tiene 2-5 capas de células", "e", "En el perro y el gato es bastante delgada donde hay pelo."],
  ["Queratinocitos, melanocitos, Langerhans y Merkel", "e", "Son los 4 tipos de células de la epidermis."],
  ["Alcanza su mayor espesor en las almohadillas y el plano nasal", "e", "Aumenta en las zonas con mayor roce."],
  ["Se renueva en 20-22 días", "e", "Es la queratinización."],
  ["Interviene en la cicatrización de las heridas", "b", "Y mantiene la arquitectura tisular."],
  ["Ancla una capa a la otra", "b", "Es la zona de unión entre la epidermis y la dermis."],
  ["También se llama corion", "d", "Dermis o corion: tejido conectivo diferenciado."],
  ["Fibras de colágeno y elastina", "d", "Dan elasticidad y resistencia."],
  ["Sustancia fundamental amorfa", "d", "Llena los espacios entre fibras y células."],
  ["Contiene los folículos pilosos y las glándulas", "d", "Los anejos cutáneos están en la dermis."],
  ["Tejido conectivo laxo y tejido adiposo", "h", "Laxo para que la piel se desplace y adiposo para acolchar."],
  ["No existe en labios, párpados, oído externo y ano", "h", "Falta alrededor de los orificios."],
  ["Incluye el músculo cutáneo o panículo", "h", "Está en su estrato más profundo, el fibroso."],
  ["Es reserva energética y acolchado", "h", "Es trabajo del tejido adiposo."],
]);
clasifica('pi-c-gla', { s: ["Sebácea", "seb"], a: ["Sudorípara apocrina", "apo"], e: ["Sudorípara ecrina", "ecr"], x: ["Especializada", "esp"] }, [
  ["Sus células producen lípidos", "s", "Sebo = grasa."],
  ["Su control es hormonal", "s", "Las glándulas sebáceas dependen de las hormonas."],
  ["Mantiene la piel flexible e hidratada", "s", "Su secreción oleosa retiene la humedad."],
  ["Es la sudorípara más abundante en el perro", "a", "A de Abundante."],
  ["Secreción espesa, repartida por casi toda la piel", "a", "No es acuosa."],
  ["Su olor ayuda a los perros a reconocerse", "a", "A de Aroma: comunicación química con feromonas."],
  ["Está sobre todo en las almohadillas plantares", "e", "Y en algunas otras zonas muy concretas."],
  ["Produce un sudor más acuoso", "e", "Es la que más se parece a lo que entendemos por sudar."],
  ["Contribuye ligeramente a la termorregulación", "e", "En perros, este papel es muy limitado."],
  ["Sacos anales", "x", "Oído, ano y cola."],
  ["Glándula de la cola", "x", "Oído, ano y cola."],
  ["Glándulas del conducto auditivo externo", "x", "Oído, ano y cola."],
]);
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.piel = [
["¿Cuál es el órgano más extenso del cuerpo?", ["El hígado", "La piel", "El intestino", "El pulmón"], 1, "La piel, que es la barrera anatómica y fisiológica entre el animal y el ambiente."],
["¿Qué parte del peso corporal representan piel, pelo y tejido subcutáneo en el cachorro?", ["5 %", "12 %", "24 %", "50 %"], 2, "24 % en el cachorro y 12 % en el adulto: la mitad."],
["¿Y en el animal adulto?", ["12 %", "24 %", "2 %", "36 %"], 0, "Piel, pelo y tejido subcutáneo pasan del 24 % en el cachorro al 12 % en el adulto."],
["¿Con qué se continúa la piel en los orificios corporales?", ["Con la hipodermis", "Con la membrana mucosa correspondiente", "Con el músculo cutáneo", "Con el periostio"], 1, "Genital, digestiva, ocular, respiratoria, etc."],
["¿Cuál es el espesor cutáneo promedio del perro?", ["0,4 a 2 mm", "0,5 a 5 mm", "5 a 10 mm", "0,1 a 0,3 mm"], 1, "Perro: 0,5 a 5 mm. Gato: 0,4 a 2 mm."],
["¿Cuál es el espesor cutáneo promedio del gato?", ["0,5 a 5 mm", "3 a 6 mm", "0,4 a 2 mm", "2 a 5 mm"], 2, "La piel del gato es más fina: 0,4 a 2 mm."],
["¿Cómo cambia el espesor de la piel en el tronco?", ["Disminuye de dorsal a ventral", "Disminuye de ventral a dorsal", "Es igual en todo el tronco", "Disminuye de caudal a craneal"], 0, "El lomo tiene la piel más gruesa que la barriga."],
["¿Cómo cambia el espesor de la piel en las extremidades?", ["Aumenta de proximal a distal", "Disminuye de proximal a distal", "No cambia", "Solo cambia en el gato"], 1, "Más gruesa cerca del tronco y más fina hacia los dedos."],
["¿Entre qué valores puede variar el pH de la piel del perro y del gato?", ["2 a 4", "4 a 5", "5,5 a 7,5", "8 a 9"], 2, "En los mamíferos con pelo es, en general, ácido. En perro y gato va de 5,5 a 7,5."],
["¿Cuál es el papel principal de la piel?", ["Mantener la integridad del cuerpo", "Producir hormonas", "Filtrar la sangre", "Almacenar oxígeno"], 0, "Evita la pérdida de agua y sales y protege frente a los agentes externos."],
["¿Mediante qué regula la piel la temperatura corporal?", ["Solo con el jadeo", "Tejido subcutáneo, sudoración y cambios en la circulación sanguínea", "Queratina y melanina", "Vitamina D y vibrisas"], 1, "Son los tres mecanismos de tus apuntes. En perros y gatos la sudoración pesa muy poco."],
["¿Qué vitamina ayuda a producir la piel gracias al sol?", ["Vitamina A", "Vitamina C", "Vitamina D", "Vitamina K"], 2, "La vitamina D."],
["¿Qué protege frente a la radiación solar?", ["La pigmentación", "La membrana basal", "El panículo", "Los sacos anales"], 0, "La pigmentación, gracias a la melanina."],
["¿Cuáles de estos son anexos producidos por la piel?", ["Dientes y lengua", "Pelo, uñas y cuernos", "Huesos y cartílago", "Tendones y ligamentos"], 1, "Pelo, uñas y cuernos."],
["¿Qué puede indicar un cambio en el aspecto de la piel?", ["Nada importante", "Una enfermedad interna", "Solo la edad", "Solo la raza"], 1, "La piel puede reflejar el estado general de salud del animal."],
["¿Qué es el manto piloso?", ["La capa de grasa", "El conjunto de pelos del animal", "Una glándula", "La capa más externa de la epidermis"], 1, "Es el conjunto de pelos del animal."],
["¿Qué ocurre con el pelo cuando hace frío?", ["Se cae", "Los músculos se contraen, el pelo se eriza y se crea una capa de aire aislante", "Se aplana para tocar la piel", "Produce sudor"], 1, "El aire atrapado entre los pelos aísla y conserva el calor."],
["¿Qué son las vibrisas?", ["Glándulas de la cola", "Pelos especializados, como los bigotes, que son receptores del tacto", "Células de la epidermis", "Fibras de la dermis"], 1, "Ayudan al animal a detectar estímulos del entorno."],
["¿Cuáles son funciones del manto piloso?", ["Termorregulación, camuflaje, comunicación y percepción sensorial", "Digestión y absorción", "Producción de vitamina K y feromonas", "Cicatrización y anclaje"], 0, "TE-CA-CO-SE: termorregula, camufla, comunica y siente."],
["¿Cuáles son las capas de la piel, de superficial a profunda?", ["Dermis, epidermis, hipodermis", "Hipodermis, dermis, epidermis", "Epidermis, dermis, hipodermis", "Epidermis, hipodermis, dermis"], 2, "Epi = encima, hipo = debajo."],
["¿Qué otro nombre tiene la hipodermis?", ["Corion", "Tejido subcutáneo", "Estrato córneo", "Membrana basal"], 1, "Hipodermis = tejido subcutáneo. Corion es la dermis."],
["¿Cuántas capas de células tiene la epidermis del perro y el gato?", ["1", "2-5", "10-15", "20-22"], 1, "De 2 a 5 capas. 20-22 son los días que dura la queratinización."],
["¿Cuáles son los 4 tipos de células de la epidermis?", ["Queratinocitos, melanocitos, Langerhans y Merkel", "Queratinocitos, adipocitos, Pacini y Meissner", "Neuronas, melanocitos, Merkel y osteocitos", "Fibroblastos, melanocitos, Langerhans y Pacini"], 0, "«Queridas Mascotas: Lamer Mola». Pacini y Meissner son corpúsculos nerviosos, no células de la epidermis."],
["¿Qué porcentaje de las células de la epidermis son queratinocitos?", ["5 %", "24 %", "50 %", "85 %"], 3, "85 % queratinocitos y 5 % melanocitos."],
["¿Qué acumulan los melanocitos?", ["Queratina", "Melanina", "Grasa", "Colágeno"], 1, "MELANocitos: MELANina. Son el 5 %."],
["¿Dónde alcanza la epidermis su mayor espesor?", ["En axilas e ingles", "En las almohadillas y el plano nasal", "En los párpados", "En el abdomen"], 1, "Aumenta donde hay más roce."],
["¿Dónde es mínimo el grosor de la epidermis?", ["En axilas e ingles", "En el lomo", "En las almohadillas", "En el plano nasal"], 0, "Es mínimo en axilas e ingles y mayor en las regiones dorsales."],
["¿Qué es la queratinización?", ["La producción de sebo", "La maduración de los queratinocitos hasta ser células cornificadas que se desprenden", "La cicatrización de una herida", "La formación de grasa"], 1, "Suben, se aplanan, acumulan queratina, mueren y se desprenden."],
["¿Cuánto dura la queratinización?", ["2 a 5 días", "7 a 10 días", "20 a 22 días", "60 a 65 días"], 2, "De 20 a 22 días."],
["¿Cómo son las células cornificadas?", ["Vivas y redondas", "Muertas y anucleadas", "Llenas de melanina", "Productoras de lípidos"], 1, "Muertas y sin núcleo. Acaban desprendiéndose."],
["¿Qué es la membrana basal?", ["La capa más profunda de la piel", "La zona de unión entre la dermis y la epidermis", "Un músculo", "La superficie de la piel"], 1, "En ella se anclan la epidermis y la dermis."],
["¿Dónde es más espesa la membrana basal?", ["En zonas sin pelo y uniones muco-cutáneas", "En el lomo", "En la cola", "En las zonas con más pelo"], 0, "En las zonas desprovistas de pelo y en las uniones muco-cutáneas."],
["¿En qué proceso interviene la membrana basal?", ["En la digestión", "En la cicatrización de las heridas", "En la producción de feromonas", "En la producción de vitamina D"], 1, "Además, mantiene la arquitectura tisular."],
["¿De qué está constituida la dermis?", ["Células, fibras y sustancia fundamental amorfa", "Solo grasa", "Queratinocitos y melanocitos", "Músculo y hueso"], 0, "Es un tejido conectivo diferenciado, también llamado corion."],
["¿De qué se compone la sustancia fundamental amorfa?", ["Agua, sales, proteínas plasmáticas y mucopolisacáridos", "Grasa y queratina", "Colágeno y melanina", "Sebo y feromonas"], 0, "Llena los espacios entre las fibras y las células de la dermis."],
["¿Qué da a la piel la estructura de la dermis?", ["Color", "Elasticidad y resistencia", "Olor", "Impermeabilidad"], 1, "Gracias a las fibras de colágeno y elastina."],
["¿De qué tejidos está formada la hipodermis?", ["Conectivo laxo y adiposo", "Nervioso y óseo", "Epitelial y cartilaginoso", "Muscular y linfático"], 0, "El laxo permite el desplazamiento de la piel y el adiposo acolcha y guarda energía."],
["¿Dónde está ausente la hipodermis?", ["En el lomo y el cuello", "En labios, párpados, oído externo y ano", "En las axilas y las ingles", "En la cola"], 1, "Falta alrededor de los orificios."],
["¿Cuáles son las dos capas de la hipodermis?", ["Estrato basal y estrato córneo", "Estrato adiposo y, más profundo, estrato fibroso", "Dermis y corion", "Primaria y secundaria"], 1, "El fibroso incluye el músculo cutáneo o panículo."],
["¿Para qué sirve el músculo cutáneo?", ["Para sacudir la piel, mover los bigotes y dar expresión a la cara", "Para erizar cada pelo", "Para producir sebo", "Para doblar las patas"], 0, "El que eriza el pelo es otro: el músculo erector."],
["¿Por qué debe preservarse el músculo cutáneo en cirugía?", ["Porque produce sudor", "Porque está muy relacionado con la circulación cutánea", "Porque sostiene los huesos", "Porque no cicatriza el pelo"], 1, "Debe preservarse todo lo posible."],
["¿De qué está formado el pelo?", ["De queratinocitos muertos", "De melanocitos vivos", "De colágeno", "De sebo"], 0, "Se produce en los folículos pilosos."],
["¿Qué son los pelos secundarios?", ["Los de cobertura", "El subpelo", "Los bigotes", "Las pestañas"], 1, "Primarios: de cobertura, protectores. Secundarios: subpelo."],
["En el perro, ¿qué acompaña al folículo primario?", ["Solo una glándula ecrina", "Glándula sebácea, glándula sudorípara y músculo erector", "El panículo y la grasa", "Nada"], 1, "Más dos folículos laterales secundarios."],
["¿Qué pueden llevar asociado los folículos secundarios?", ["Un músculo erector", "Una glándula sebácea", "Un corpúsculo de Pacini", "Una glándula ecrina"], 1, "Es lo único del equipo del primario que también pueden llevar."],
["¿Cómo es el control de las glándulas sebáceas?", ["Voluntario", "Hormonal", "Por el sol", "Mecánico"], 1, "El control es hormonal y su secreción, oleosa."],
["¿Qué glándulas sudoríparas son las más abundantes en el perro?", ["Las ecrinas", "Las apocrinas", "Las sebáceas", "Hay las mismas de cada tipo"], 1, "Apocrina: A de Abundante y de Aroma."],
["¿Cuál es la función principal de las glándulas apocrinas?", ["Enfriar el cuerpo", "La comunicación química con feromonas", "Hidratar las almohadillas", "Producir vitamina D"], 1, "Su olor ayuda al reconocimiento entre individuos."],
["¿Dónde se localizan principalmente las glándulas ecrinas en el perro?", ["En casi toda la piel", "En las almohadillas plantares", "En el conducto auditivo", "En la cola"], 1, "Ecrina: Escasa, y su sudor es más acuoso."],
["¿Qué papel tienen las glándulas sudoríparas en la termorregulación de perros y gatos?", ["Es su principal mecanismo", "No es significativo", "Solo actúan en verano", "Solo en cachorros"], 1, "Las ecrinas contribuyen ligeramente, pero el papel es muy limitado."],
["¿Cuáles son las glándulas especializadas?", ["Las del conducto auditivo externo, los sacos anales y la glándula de la cola", "Las sebáceas y las ecrinas", "Las mamas y las salivales", "Las lagrimales y las apocrinas"], 0, "Oído, ano y cola."],
];
