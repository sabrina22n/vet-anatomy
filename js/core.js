/* =========================================================
   Núcleo: espacio de nombres compartido por todos los scripts.
   Se carga primero. Cada tema (js/temas/*.js) lo usa para
   registrar sus preguntas y reutilizar las utilidades.
   ========================================================= */
window.Anatomia = {
  /* Preguntas de cada test, por id de tema: Anatomia.preguntas.esqueleto = [...] */
  preguntas: {},

  /* Baraja una copia del array (Fisher-Yates) */
  shuffle(a) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  /* Normaliza una respuesta escrita: minúsculas, sin tildes ni artículos */
  norm(s) {
    return s.toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zñ ]/g, ' ')
      .replace(/\b(el|la|los|las|del|de)\b/g, ' ')
      .replace(/\s+/g, ' ').trim();
  },
};
