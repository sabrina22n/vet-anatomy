/* =========================================================
   Tablas apilables (.stack): en móvil cada fila se convierte
   en una ficha. Copia el encabezado de cada columna en
   data-l para mostrarlo como etiqueta (ver base.css).
   ========================================================= */
document.querySelectorAll('table.stack').forEach(table => {
  const head = table.rows[0].cells;
  for (const row of table.querySelectorAll('tbody tr')) {
    let col = 0;
    for (const cell of row.cells) {
      cell.dataset.l = head[col]?.textContent ?? '';
      col += cell.colSpan;
    }
  }
});
