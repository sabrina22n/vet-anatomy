/* =========================================================
   11. Oído
   - 2 láminas (oído completo; oído medio e interno de cerca)
     con js/lamina.js
   - Botón "Oreja erguida / caída": por qué el conducto en L
     acumula humedad
   - Ordena: camino del sonido y del equilibrio
   - Clasifica: las tres partes, cóclea o vestibular, otitis
   Los nombres tachados en los apuntes (cartílagos, músculo
   temporal, porciones del hueso…) no se preguntan.
   ========================================================= */
{
const { lamina, ordena, clasifica } = Anatomia;
const E = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
/* espiral de la cóclea: de fuera (ángulo a0) hacia el centro */
const caracol = (cx, cy, r, vueltas, a0) => {
  const n = Math.round(vueltas * 24);
  return 'M' + Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + i / 24 * 2 * Math.PI, q = r * (1 - .86 * i / n);
    return `${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`;
  }).join(' L');
};

/* ---------- 1. El oído completo ----------
   Solo tres colores: externo (ext), medio (med) e interno (int) */
lamina('oi-l-ear', {
  1: ["Pabellón auricular", "ext", "Oído externo", [556, 130], [430, 84, 'end'],
    "La oreja. Tiene forma de embudo: capta las ondas sonoras y las dirige hacia el interior. En perros y gatos es muy móvil, gracias a numerosos músculos, y cada oreja se mueve por separado.",
    "Es un embudo que se orienta hacia el sonido, como una antena.",
    [['f', "M474 238 Q438 160 486 88 Q528 38 604 18 Q654 78 640 144 Q618 208 546 238 Z"]]],
  2: ["Tramo vertical del conducto", "ext", "Oído externo", [504, 284], [548, 290, 'start'],
    "La primera parte del conducto (o meato) acústico externo: baja desde el pabellón. En el perro y el gato el conducto tiene forma de L.",
    "El palo largo de la L: primero se baja.",
    [['f', "M474 241 H546 Q532 284 530 330 H456 Q470 284 474 241 Z"]]],
  3: ["Tramo horizontal del conducto", "ext", "Oído externo", [370, 368], [392, 440, 'middle'],
    "La segunda parte del conducto acústico externo: gira hacia dentro y llega hasta el tímpano. En el codo de la L se acumulan suciedad y humedad, y eso favorece la otitis.",
    "El pie de la L: después se gira hacia dentro.",
    [['f', "M456 333 H530 Q528 396 466 396 H266 L278 342 H440 Q454 342 456 333 Z"]]],
  4: ["Tímpano", "med", "Oído medio · la frontera", [292, 330], [306, 306, 'start'],
    "O membrana timpánica. Separa el oído externo del oído medio. Recibe el sonido que llega por el conducto y lo pasa a los huesecillos.",
    "Es la piel de un tambor: el sonido la hace vibrar.",
    [['t', "M272 336 L258 402", 8]]],
  5: ["Huesecillos del oído", "med", "Oído medio", [222, 326], [222, 178, 'middle'],
    "Martillo, yunque y estribo. Forman una cadena que conduce el sonido desde el tímpano hasta la ventana oval del oído interno. Transmiten y amplifican las vibraciones.",
    "Martillo golpea, yunque recibe, estribo empuja.",
    [['t', "M258 366 L244 340 L222 346 L202 340", 7]]],
  6: ["Cavidad timpánica", "med", "Oído medio", [206, 440], [310, 500, 'start'],
    "Es la cavidad llena de aire del oído medio, dentro del hueso temporal. Ahí están los huesecillos.",
    "Medio = aire. Interno = líquido.",
    [['f', "M264 332 Q226 308 198 326 Q188 348 196 380 Q156 396 154 436 Q158 476 206 478 Q252 476 256 436 Q258 418 252 404 Z"]]],
  7: ["Bulla timpánica", "med", "Oído medio", [240, 488], [190, 526, 'middle'],
    "La envoltura redondeada de hueso que rodea por debajo a la cavidad timpánica. (Tus apuntes solo la señalan en las láminas.)",
    "Bulla = burbuja: una burbuja de hueso con aire dentro.",
    [['t', "M144 414 Q136 490 206 492 Q272 488 268 424", 9]]],
  8: ["Trompa auditiva", "med", "Oído medio", [82, 446], [66, 500, 'middle'],
    "O trompa de Eustaquio. Conecta el oído medio con la nasofaringe. Equilibra la presión a ambos lados del tímpano. También puede ser una vía de entrada de infecciones.",
    "Cuando se te destapan los oídos en un avión, es ella.",
    [['t', "M154 430 Q110 436 46 462", 13]]],
  9: ["Cóclea", "int", "Oído interno", [106, 340], [58, 312, 'end'],
    "Es la responsable de la audición. Forma parte del laberinto, que contiene líquido, y transforma el sonido en impulsos nerviosos.",
    "Cóclea = caracol. El caracol oye.",
    [['t', caracol(132, 354, 26, 2, -.6), 7]]],
  10: ["Aparato vestibular", "int", "Oído interno", [142, 270], [100, 222, 'middle'],
    "Encargado del equilibrio y la orientación espacial. Detecta los cambios de posición de la cabeza. Forma parte del laberinto.",
    "Tres aros, como el nivel de un albañil: te dice si estás recto.",
    [['f', E(176, 330, 16, 13)], ['t', "M168 322 Q136 268 172 262 Q202 266 180 320 M182 322 Q206 270 222 290 Q226 312 188 328 M164 328 Q124 318 128 296 Q142 284 166 322", 5]]],
}, 'La cabeza cortada: a la derecha, la oreja; a la izquierda, el interior del cráneo. El sonido entra por la derecha. <b>Verde</b> es externo, <b>azul</b> es medio y <b>morado</b> es interno.', [7, 6, 8, 1, 2, 3, 5, 4, 9, 10]);

/* ---------- 2. Oído medio e interno de cerca ---------- */
lamina('oi-l-med', {
  1: ["Tímpano", "tim", "Oído medio · la frontera", [566, 300], [590, 332, 'start'],
    "La membrana timpánica separa el oído externo del medio. Es el primer eslabón: pasa la vibración al martillo.",
    "Tímpano = tambor.",
    [['t', "M566 168 Q540 226 562 290", 10]]],
  2: ["Martillo", "mar", "Oído medio · huesecillo 1", [512, 140], [540, 66, 'middle'],
    "El primer huesecillo de la cadena, unido al tímpano.",
    "El martillo es el que golpea: va primero.",
    [['f', E(512, 140, 21, 20)], ['t', "M514 156 Q528 196 546 232", 13]]],
  3: ["Yunque", "yun", "Oído medio · huesecillo 2", [464, 146], [440, 66, 'middle'],
    "El segundo huesecillo, entre el martillo y el estribo.",
    "Sobre el yunque golpea el martillo: va en medio.",
    [['f', "M488 128 Q500 144 486 162 Q470 172 456 166 Q438 156 446 136 Q462 122 488 128 Z"], ['t', "M456 164 Q452 196 440 218", 11]]],
  4: ["Estribo", "est", "Oído medio · huesecillo 3", [410, 258], [446, 292, 'middle'],
    "El último huesecillo de la cadena. Llega hasta la ventana oval del oído interno.",
    "El estribo tiene forma de estribo de montar y pisa la ventana.",
    [['t', "M436 222 L424 222 Q402 194 374 198 M424 222 Q402 250 374 246 M374 196 V248", 8]]],
  5: ["Ventana oval", "ova", "La entrada al oído interno", [358, 178], [352, 66, 'middle'],
    "La puerta del oído interno. Aquí termina la cadena de huesecillos y aquí entrega el sonido.",
    "Medio e interno se tocan por una ventana.",
    [['f', E(358, 222, 7, 32)]]],
  6: ["Cóclea", "coc", "Oído interno · audición", [214, 296], [66, 330, 'middle'],
    "Responsable de la audición. Está llena de líquido y transforma el sonido en impulsos nerviosos que interpreta el cerebro.",
    "Cóclea = caracol. El caracol oye.",
    [['t', "M312 246 Q292 268 266 276", 17], ['t', caracol(214, 296, 56, 2.4, -.36), 13]]],
  7: ["Aparato vestibular", "ves", "Oído interno · equilibrio", [312, 222], [150, 120, 'middle'],
    "Encargado del equilibrio y la orientación espacial. Transforma los cambios de posición de la cabeza en impulsos nerviosos. Si falla: pérdida de equilibrio, cabeza inclinada o nistagmo.",
    "Vestibular = Vertical: te mantiene derecho.",
    [['f', E(312, 222, 36, 30)], ['t', "M304 196 Q246 92 296 88 Q340 92 316 194 M286 206 Q196 176 212 146 Q236 126 300 196 M322 196 Q350 122 334 112 Q300 110 308 194", 9]]],
  8: ["Cavidad timpánica", "cav", "Oído medio · llena de aire", [492, 300], [500, 374, 'middle'],
    "El oído medio es esta cavidad llena de aire, en el interior del hueso temporal. Aloja la cadena de huesecillos.",
    "Medio = aire. Interno = líquido.",
    [['f', "M558 170 Q534 100 456 100 Q386 104 370 160 L370 286 Q396 336 466 338 Q540 336 556 292 Q534 228 558 170 Z"]]],
  9: ["Trompa auditiva", "tro", "Oído medio · presión", [352, 372], [380, 408, 'start'],
    "O trompa de Eustaquio. Conecta el oído medio con la nasofaringe y equilibra la presión a ambos lados del tímpano. También puede dejar entrar infecciones.",
    "Un tubo de ventilación con un riesgo: si entra aire, también pueden entrar gérmenes.",
    [['t', "M410 326 Q370 372 286 398", 18]]],
}, 'La misma zona, ampliada. Los números del 1 al 6 siguen el camino del sonido: <b>tímpano, martillo, yunque, estribo, ventana oval y cóclea</b>.', [8, 9, 7, 6, 5, 4, 3, 2, 1]);

/* ---------- Oreja erguida / caída ---------- */
{
  const box = document.getElementById('oi-oreja'), svg = box.querySelector('svg'), txt = box.querySelectorAll('[data-x]');
  box.querySelector('.seg').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    svg.classList.toggle('on', b.dataset.t === 'caida');
    txt.forEach(p => { p.hidden = p.dataset.x !== b.dataset.t; });
    box.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
}

/* ---------- Ordena ---------- */
ordena('oi', {
  sonido: { q: 'Entra un ladrido: ¿por dónde pasa primero?', items: [["Pabellón auricular", "pab"], ["Tramo vertical del conducto", "cve"], ["Tramo horizontal del conducto", "cho"], ["Tímpano", "tim"], ["Martillo", "mar"], ["Yunque", "yun"], ["Estribo", "est"], ["Ventana oval", "ova"], ["Cóclea", "coc"], ["Cerebro", "int"]] },
  equilibrio: { q: 'El perro gira la cabeza: ¿qué pasa primero?', items: [["Cambia la posición de la cabeza", "ves"], ["El aparato vestibular lo detecta", "ves"], ["Se transforma en impulsos nerviosos", "int"], ["El cerebro los interpreta", "int"]] },
});

/* ---------- Clasifica ---------- */
clasifica('oi-c-par', { e: ["Oído externo", "ext"], m: ["Oído medio", "med"], i: ["Oído interno", "int"] }, [
  ["Es la única parte visible en el animal vivo", "e", "Las otras dos están dentro del hueso temporal."],
  ["Pabellón auricular", "e", "Es la oreja."],
  ["Tiene un conducto en forma de L", "e", "Con un tramo vertical y otro horizontal."],
  ["Capta y dirige las ondas sonoras", "e", "Es la función del pabellón auricular."],
  ["Es una cavidad llena de aire", "m", "Medio = aire. Interno = líquido."],
  ["Martillo, yunque y estribo", "m", "Son los huesecillos del oído."],
  ["Transmite y amplifica las vibraciones", "m", "Es el altavoz del oído."],
  ["Se conecta con la nasofaringe", "m", "Por la trompa auditiva o de Eustaquio."],
  ["Bulla timpánica", "m", "En tus láminas va en azul: rodea la cavidad timpánica."],
  ["Contiene líquido en su interior", "i", "Es el laberinto: conductos y cavidades cerrados."],
  ["Laberinto", "i", "En él están la cóclea y el aparato vestibular."],
  ["Transforma estímulos mecánicos en impulsos nerviosos", "i", "Traduce el sonido y la posición de la cabeza al idioma del cerebro."],
  ["Cóclea y aparato vestibular", "i", "Audición y equilibrio."],
]);
clasifica('oi-c-int', { c: ["Cóclea", "coc"], v: ["Aparato vestibular", "ves"] }, [
  ["Audición", "c", "El caracol oye."],
  ["Equilibrio", "v", "Vestibular = Vertical."],
  ["Orientación espacial", "v", "Informa de la posición de la cabeza."],
  ["Transforma el sonido en impulsos nerviosos", "c", "El sonido le llega por la ventana oval."],
  ["Responde a los cambios de posición de la cabeza", "v", "Son el otro estímulo mecánico del oído interno."],
  ["Si falla, el animal inclina la cabeza", "v", "Es un problema de equilibrio."],
  ["Si falla, puede haber nistagmo", "v", "Movimientos anormales de los ojos."],
  ["Coordinación de los movimientos", "v", "El sistema vestibular mantiene orientación, equilibrio y coordinación."],
]);
clasifica('oi-c-oti', { c: ["Causa", "agu"], s: ["Signo frecuente", "ext"], g: ["Signo de caso grave", "oti"], t: ["Tratamiento", "int"] }, [
  ["Bacterias o levaduras", "c", "La I de VA CHIP: infecciones."],
  ["Ácaros", "c", "La P de VA CHIP: parásitos."],
  ["Una espiga", "c", "La C de VA CHIP: cuerpos extraños."],
  ["Alergia", "c", "La A de VA CHIP."],
  ["Mala ventilación del conducto", "c", "La V de VA CHIP."],
  ["Exceso de humedad", "c", "La H de VA CHIP."],
  ["Sacude la cabeza", "s", "Es de los que se ven a simple vista."],
  ["Se rasca las orejas", "s", "Es de los que se ven a simple vista."],
  ["Mal olor", "s", "Se nota al levantar la oreja."],
  ["Enrojecimiento y secreción", "s", "Se ven al levantar la oreja."],
  ["Pérdida de equilibrio", "g", "Indica afectación del oído medio o interno."],
  ["Cabeza inclinada", "g", "Indica afectación del oído medio o interno."],
  ["Limpieza del oído", "t", "Junto con medicamentos específicos según la causa."],
  ["Medicamentos específicos", "t", "Dependen de la causa: por eso hace falta un diagnóstico veterinario."],
]);
}

/* ---------- Test: [pregunta, opciones, índice correcto, explicación] ---------- */
Anatomia.preguntas.oido = [
["¿Cómo se denomina correctamente el oído?", ["Órgano timpánico", "Órgano vestíbulo-coclear", "Órgano auricular", "Órgano temporal"], 1, "Vestíbulo = equilibrio; coclear = audición."],
["¿En qué dos funciones interviene el oído?", ["Audición y equilibrio", "Audición y olfato", "Equilibrio y visión", "Audición y termorregulación"], 0, "Las dos se localizan en el oído interno."],
["¿En qué parte del oído se localizan la audición y el equilibrio?", ["En el pabellón auricular", "En el oído externo", "En el oído medio", "En el oído interno"], 3, "En la cóclea y el aparato vestibular."],
["¿Cuál es la única parte del oído visible en el animal vivo?", ["El oído interno", "El oído medio", "El oído externo", "El laberinto"], 2, "El medio y el interno están protegidos dentro del hueso temporal."],
["¿Qué partes forman el oído externo?", ["Pabellón auricular y conducto auditivo externo", "Tímpano y huesecillos", "Cóclea y aparato vestibular", "Bulla y trompa auditiva"], 0, "La oreja y el conducto (o meato) acústico externo."],
["¿Dentro de qué hueso están el oído medio y el interno?", ["Frontal", "Mandíbula", "Temporal", "Parietal"], 2, "El hueso temporal del cráneo los protege."],
["¿Qué forma tiene el pabellón auricular?", ["De caracol", "De embudo", "De L", "De estribo"], 1, "Un embudo que capta el sonido. La L es el conducto."],
["¿Cuál es la función principal del pabellón auricular?", ["Amplificar las vibraciones", "Captar y dirigir las ondas sonoras hacia el interior", "Equilibrar la presión", "Transformar el sonido en impulsos nerviosos"], 1, "Capta y dirige. Amplificar es cosa del oído medio."],
["¿Por qué es tan móvil el pabellón auricular de perros y gatos?", ["Porque contiene líquido", "Por la trompa auditiva", "Porque no tiene piel", "Por la acción de numerosos músculos"], 3, "Los músculos lo orientan hacia la fuente del sonido."],
["¿Qué ventaja da mover cada oreja de forma independiente?", ["Localizar con precisión los sonidos", "Ventilar el oído medio", "Mantener el equilibrio", "Evitar los ácaros"], 0, "Facilita la localización precisa de distintos estímulos sonoros."],
["¿Qué forma tiene el conducto auditivo externo del perro y el gato?", ["Recta", "De espiral", "De L", "De U"], 2, "Un tramo vertical y otro horizontal."],
["¿Qué favorece la forma en L del conducto?", ["Un oído más limpio", "La acumulación de suciedad y humedad", "La pérdida de audición", "El paso de aire a la nasofaringe"], 1, "Por eso son propensos a la otitis."],
["¿Qué perros son más propensos a la otitis por la forma de sus orejas?", ["Los de orejas erguidas", "Los de orejas pequeñas", "Los de orejas caídas", "Los de pelo corto"], 2, "En ellos se acumulan más la suciedad y la humedad."],
["¿Qué separa el oído externo del oído medio?", ["La ventana oval", "La membrana timpánica", "La cóclea", "La trompa auditiva"], 1, "El tímpano. La ventana oval está entre el medio y el interno."],
["¿De qué está llena la cavidad del oído medio?", ["De líquido", "De sangre", "De grasa", "De aire"], 3, "Medio = aire. Interno = líquido."],
["¿Cuáles son los huesecillos del oído?", ["Martillo, yunque y estribo", "Bulla, cóclea y tímpano", "Temporal, frontal y occipital", "Martillo, laberinto y estribo"], 0, "MA·YU·ES, en el orden en que pasa el sonido."],
["¿Cuál es el orden de los huesecillos desde el tímpano?", ["Estribo, yunque, martillo", "Yunque, martillo, estribo", "Martillo, estribo, yunque", "Martillo, yunque, estribo"], 3, "El martillo golpea, el yunque recibe y el estribo empuja la ventana."],
["¿Entre qué dos puntos conduce el sonido la cadena de huesecillos?", ["Del pabellón al tímpano", "Del tímpano a la ventana oval", "De la cóclea al cerebro", "De la nasofaringe al tímpano"], 1, "La ventana oval ya es del oído interno."],
["¿Cuál es la función principal del oído medio?", ["Captar el sonido", "Mantener el equilibrio", "Transmitir y amplificar las vibraciones sonoras", "Producir impulsos nerviosos"], 2, "Capta el externo, amplifica el medio y traduce el interno."],
["¿Con qué conecta la trompa auditiva el oído medio?", ["Con la nasofaringe", "Con el esófago", "Con el cerebro", "Con el oído externo"], 0, "También se llama trompa de Eustaquio."],
["¿Para qué sirve la trompa de Eustaquio?", ["Para amplificar el sonido", "Para equilibrar la presión a ambos lados del tímpano", "Para producir cera", "Para mover la oreja"], 1, "Permite que la presión sea igual a los dos lados."],
["¿Qué riesgo tiene la trompa auditiva?", ["Se rompe con los ruidos", "Acumula espigas", "Puede ser una vía de entrada de infecciones", "Deja escapar el líquido del laberinto"], 2, "Comunica el oído medio con la nasofaringe."],
["¿Qué hace el oído interno?", ["Capta las ondas sonoras", "Transforma los estímulos mecánicos en impulsos nerviosos", "Equilibra la presión", "Amplifica las vibraciones"], 1, "El cerebro interpreta después esos impulsos."],
["¿Qué dos tipos de estímulos mecánicos transforma el oído interno?", ["El sonido y los cambios de posición de la cabeza", "La luz y el sonido", "El tacto y la temperatura", "El olor y la presión"], 0, "Uno para oír y otro para el equilibrio."],
["¿Qué es el laberinto?", ["El conducto auditivo en L", "La cadena de huesecillos", "Un sistema cerrado de conductos y cavidades membranosas con líquido", "Los pliegues del pabellón"], 2, "Forma el oído interno. Incluye la cóclea y el aparato vestibular."],
["¿De qué es responsable la cóclea?", ["Del equilibrio", "De la presión", "Del movimiento de la oreja", "De la audición"], 3, "Cóclea = caracol. El caracol oye."],
["¿De qué se encarga el aparato vestibular?", ["De la audición", "Del equilibrio y la orientación espacial", "De captar el sonido", "De drenar el oído medio"], 1, "Vestibular = Vertical."],
["¿Qué signos puede provocar una alteración del oído interno?", ["Pérdida de equilibrio, cabeza inclinada o nistagmo", "Tos y estornudos", "Cojera de una pata", "Pérdida de pelo en la cola"], 0, "Son signos del equilibrio alterado."],
["¿Qué es el nistagmo?", ["Inclinación de la cabeza", "Inflamación del oído", "Movimientos anormales de los ojos", "Rascado de las orejas"], 2, "Aparece con alteraciones del oído interno."],
["Comparados con los humanos, ¿qué frecuencias pueden percibir el perro y el gato?", ["Las mismas", "Mucho más altas", "Solo las más bajas", "Menos en general"], 1, "Su oído es muy sensible y tiene una gran capacidad auditiva."],
["¿Qué es la otitis?", ["La rotura del tímpano", "La pérdida de audición", "La inflamación del oído", "Un parásito del oído"], 2, "Muy frecuente en perros y también presente en gatos."],
["¿Qué tipo de otitis es la más común?", ["La externa", "La media", "La interna", "Las tres por igual"], 0, "El conducto en L acumula suciedad y humedad."],
["¿Cuál de estas NO es una causa habitual de otitis en tus apuntes?", ["Los ácaros", "Las alergias", "Las espigas", "La falta de vitamina D"], 3, "VA CHIP: ventilación mala, alergias, cuerpos extraños, humedad, infecciones y parásitos."],
["¿Qué microorganismos suelen infectar el oído en la otitis?", ["Solo virus", "Bacterias o levaduras", "Solo ácaros", "Priones"], 1, "Los ácaros también causan otitis, pero son parásitos."],
["¿Qué cuerpo extraño típico puede causar otitis?", ["Una espiga", "Un cálculo", "Un cordón", "Una bola de pelo"], 0, "La C de VA CHIP."],
["¿Cuáles son signos frecuentes de otitis?", ["Vómitos y diarrea", "Sacudidas de cabeza, rascado, enrojecimiento, mal olor, secreción y dolor", "Fiebre y tos", "Cojera y atrofia"], 1, "Se ven, se huelen y duelen."],
["Un perro con otitis empieza a perder el equilibrio. ¿Qué sugiere?", ["Que está mejorando", "Que solo está afectado el pabellón", "Que está afectado el oído medio o interno", "Que tiene una alergia"], 2, "Pérdida de equilibrio e inclinación de la cabeza aparecen en los casos más graves."],
["¿De qué depende el tratamiento de la otitis?", ["De la raza", "De la causa", "De la edad", "Del tamaño de la oreja"], 1, "Incluye limpieza del oído y medicamentos específicos."],
["¿Por qué es importante un diagnóstico veterinario adecuado en la otitis?", ["Para evitar complicaciones y recurrencias", "Porque siempre hay que operar", "Porque es contagiosa para las personas", "Para medir la audición"], 0, "Sin tratar la causa, puede volver o complicarse."],
];
