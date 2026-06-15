/**
 * Comportamientos de interfaz: revelado al scroll, navbar con glassmorphism,
 * barras animadas del monitor, menú móvil y formulario de newsletter (demo).
 */

/** Revelado al hacer scroll (.reveal -> .active). */
export function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const obs = new IntersectionObserver(
    (entradas, o) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("active");
          o.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  els.forEach((el) => obs.observe(el));
}

/** Navbar: encoge y aplica blur tras hacer scroll. */
export function initNavScroll() {
  const nav = document.getElementById("main-nav");
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 80) {
      nav.classList.add("nav-scrolled", "shadow-lg");
      nav.classList.remove("h-20", "shadow-sm");
    } else {
      nav.classList.add("h-20", "shadow-sm");
      nav.classList.remove("nav-scrolled", "shadow-lg");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/** Anima las barras del monitor cuando entran al viewport. */
export function initBarras() {
  const barras = document.querySelectorAll("[data-barra]");
  if (!barras.length) return;
  const obs = new IntersectionObserver(
    (entradas, o) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.width = e.target.dataset.barra + "%";
        o.unobserve(e.target);
      });
    },
    { threshold: 0.5 }
  );
  barras.forEach((b) => obs.observe(b));
}

/** Scroll-spy: marca el enlace de nav de la sección visible con aria-current. */
export function initScrollSpy() {
  const enlaces = Array.from(document.querySelectorAll('nav[aria-label="Navegación principal"] a[href^="#"]'));
  if (!enlaces.length) return;
  const porId = new Map();
  enlaces.forEach((a) => {
    const id = a.getAttribute("href").slice(1);
    const sec = document.getElementById(id);
    if (sec) porId.set(sec, a);
  });
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        enlaces.forEach((a) => a.removeAttribute("aria-current"));
        const a = porId.get(e.target);
        if (a) a.setAttribute("aria-current", "page");
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  porId.forEach((_, sec) => obs.observe(sec));
}

/** Menú móvil. */
export function initMenuMovil() {
  const btn = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu-movil");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    const abierto = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!abierto));
    menu.classList.toggle("hidden", abierto);
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", "false");
      menu.classList.add("hidden");
    })
  );
}

/** Newsletter (demo sin backend). */
export function initNewsletter() {
  const form = document.getElementById("form-newsletter");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const aviso = document.getElementById("newsletter-aviso");
    if (aviso)
      aviso.textContent =
        "¡Gracias! Este es un demo: la suscripción no se envía a ningún servidor.";
    form.reset();
  });
}
