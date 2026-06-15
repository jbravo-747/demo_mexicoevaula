/**
 * Carrusel principal del hero (full-bleed).
 *
 * - Crossfade entre slides + Ken Burns sutil en la imagen + entrada escalonada
 *   del contenido (todo vía clase .activa; los tiempos están en CSS).
 * - Autoplay pausable (hover/foco), teclado (← →), swipe (Pointer Events).
 * - Dots y controles accesibles; región aria-live anuncia el slide actual.
 * - Respeta prefers-reduced-motion (sin autoplay; transiciones instantáneas).
 */
const prefiereReducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initHeroCarrusel() {
  const raiz = document.getElementById("hero-carrusel");
  if (!raiz) return;
  const slides = Array.from(raiz.querySelectorAll(".hero-slide"));
  if (slides.length === 0) return;

  const dotsCont = raiz.querySelector("[data-hero-dots]");
  const btnPrev = raiz.querySelector("[data-hero-prev]");
  const btnNext = raiz.querySelector("[data-hero-next]");
  const estado = raiz.querySelector("[data-hero-status]");
  const intervalo = 6500;
  let i = 0;
  let timer = null;

  // Dots
  const dots = slides.map((_, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "grid h-6 w-6 place-items-center rounded-full";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", `Ir al destacado ${idx + 1} de ${slides.length}`);
    b.innerHTML = '<span class="block h-2.5 w-2.5 rounded-full bg-white/40 transition-all"></span>';
    b.addEventListener("click", () => {
      ir(idx);
      reiniciar();
    });
    dotsCont?.appendChild(b);
    return b;
  });

  function ir(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, idx) => {
      const activa = idx === i;
      s.classList.toggle("activa", activa);
      s.setAttribute("aria-hidden", activa ? "false" : "true");
      s.querySelectorAll("a,button").forEach((el) => (el.tabIndex = activa ? 0 : -1));
    });
    dots.forEach((d, idx) => {
      const activa = idx === i;
      d.setAttribute("aria-selected", String(activa));
      const p = d.firstElementChild;
      p.classList.toggle("w-6", activa);
      p.classList.toggle("bg-white", activa);
      p.classList.toggle("w-2.5", !activa);
      p.classList.toggle("bg-white/40", !activa);
    });
    if (estado) {
      const t = slides[i].querySelector("h1, h2");
      estado.textContent = `Destacado ${i + 1} de ${slides.length}: ${t ? t.textContent.trim() : ""}`;
    }
  }

  const siguiente = () => ir(i + 1);
  const anterior = () => ir(i - 1);

  function iniciar() {
    if (prefiereReducir) return;
    parar();
    timer = setInterval(siguiente, intervalo);
  }
  function parar() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  const reiniciar = () => {
    parar();
    iniciar();
  };

  btnPrev?.addEventListener("click", () => {
    anterior();
    reiniciar();
  });
  btnNext?.addEventListener("click", () => {
    siguiente();
    reiniciar();
  });
  raiz.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); anterior(); reiniciar(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); siguiente(); reiniciar(); }
  });

  // Swipe / arrastre
  let x0 = null;
  raiz.addEventListener("pointerdown", (e) => (x0 = e.clientX));
  raiz.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 50) {
      dx < 0 ? siguiente() : anterior();
      reiniciar();
    }
    x0 = null;
  });

  // Pausa al interactuar
  raiz.addEventListener("mouseenter", parar);
  raiz.addEventListener("mouseleave", iniciar);
  raiz.addEventListener("focusin", parar);
  raiz.addEventListener("focusout", iniciar);

  ir(0);
  iniciar();
}
