/**
 * Filtro por programa. Los chips (íconos de programa) resaltan el contenido
 * con data-programa coincidente y atenúan el resto. Volver a pulsar limpia.
 * Accesible: botones con aria-pressed + anuncio aria-live.
 */
export function initFiltros() {
  const chips = Array.from(document.querySelectorAll("[data-chip]"));
  if (!chips.length) return;
  const filtrables = Array.from(document.querySelectorAll("[data-programa]"));
  const aviso = document.getElementById("filtro-aviso");
  let activo = null;

  function aplicar(programa) {
    let visibles = 0;
    filtrables.forEach((el) => {
      const coincide = !programa || el.dataset.programa === programa;
      el.classList.toggle("filtrado-oculto", !coincide);
      el.classList.toggle("filtrado-activo", Boolean(programa) && coincide);
      if (coincide) visibles++;
      el.querySelectorAll("a,button").forEach((c) => (c.tabIndex = coincide ? 0 : -1));
    });
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.chip === programa)));
    if (aviso) {
      aviso.textContent = programa
        ? `Mostrando ${visibles} elementos del programa seleccionado.`
        : "Filtro limpiado: mostrando todo el contenido.";
    }
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      activo = activo === chip.dataset.chip ? null : chip.dataset.chip;
      aplicar(activo);
    })
  );
}
