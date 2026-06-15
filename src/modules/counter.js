/**
 * Contador animado: cuenta hacia arriba al entrar en viewport.
 * Respeta prefers-reduced-motion (muestra el valor final sin animar).
 */
const prefiereReducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animar(el, destino, sufijo, duracion = 1800) {
  if (prefiereReducir) {
    el.textContent = destino.toLocaleString("es-MX") + sufijo;
    return;
  }
  let inicio = null;
  const paso = (ahora) => {
    if (inicio === null) inicio = ahora;
    const t = Math.min((ahora - inicio) / duracion, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(destino * eased).toLocaleString("es-MX") + sufijo;
    if (t < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

export function initContadores(selector = "[data-contador]") {
  const nodos = document.querySelectorAll(selector);
  if (!nodos.length) return;
  const obs = new IntersectionObserver(
    (entradas, o) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        animar(e.target, Number(e.target.dataset.contador), e.target.dataset.sufijo || "");
        o.unobserve(e.target);
      });
    },
    { threshold: 0.4 }
  );
  nodos.forEach((n) => obs.observe(n));
}
