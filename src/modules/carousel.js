/**
 * Carrusel accesible y táctil para los micrositios.
 * - Teclado: flechas ← → cuando el carrusel tiene foco.
 * - Swipe / arrastre con Pointer Events.
 * - Botones anterior/siguiente y puntos (área táctil ≥ 24px).
 * - itemsPorVista responsivo (1 / 2 / 4).
 * - Respeta prefers-reduced-motion.
 */
const prefiereReducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

class Carrusel {
  constructor(raiz) {
    this.raiz = raiz;
    this.track = raiz.querySelector("[data-track]");
    this.slides = Array.from(this.track.children);
    this.btnPrev = raiz.querySelector("[data-prev]");
    this.btnNext = raiz.querySelector("[data-next]");
    this.dotsCont = raiz.querySelector("[data-dots]");
    this.indice = 0;
    this.itemsPorVista = this._items();
    this._dots();
    this._eventos();
    this.ir(0);
  }

  _items() {
    const w = window.innerWidth;
    const max = Number(this.raiz.dataset.itemsLg || 4);
    if (w >= 1024) return max;
    if (w >= 640) return Math.min(2, max);
    return 1;
  }
  get maxIndice() {
    return Math.max(0, this.slides.length - this.itemsPorVista);
  }

  _dots() {
    if (!this.dotsCont) return;
    this.dotsCont.innerHTML = "";
    this.dots = [];
    for (let i = 0; i <= this.maxIndice; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "grid h-6 w-6 place-items-center rounded-full";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", `Ir al grupo ${i + 1} de ${this.maxIndice + 1}`);
      b.innerHTML = '<span class="block h-2.5 w-2.5 rounded-full bg-surface-variant transition-all"></span>';
      b.addEventListener("click", () => this.ir(i));
      this.dotsCont.appendChild(b);
      this.dots.push(b);
    }
  }

  _eventos() {
    this.btnPrev?.addEventListener("click", () => this.anterior());
    this.btnNext?.addEventListener("click", () => this.siguiente());
    this.raiz.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); this.anterior(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); this.siguiente(); }
    });
    let x0 = null;
    this.track.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
    this.track.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 50) dx < 0 ? this.siguiente() : this.anterior();
      x0 = null;
    });
    window.addEventListener("resize", () => {
      const n = this._items();
      if (n !== this.itemsPorVista) {
        this.itemsPorVista = n;
        this._dots();
        this.ir(Math.min(this.indice, this.maxIndice));
      }
    });
  }

  ir(i) {
    this.indice = Math.max(0, Math.min(i, this.maxIndice));
    this.track.style.transform = `translateX(-${(this.indice * 100) / this.itemsPorVista}%)`;
    this.track.style.transition = prefiereReducir ? "none" : "transform 0.5s cubic-bezier(0.4,0,0.2,1)";
    this.slides.forEach((s, idx) => {
      const visible = idx >= this.indice && idx < this.indice + this.itemsPorVista;
      s.setAttribute("aria-hidden", visible ? "false" : "true");
      s.querySelectorAll("a,button").forEach((el) => (el.tabIndex = visible ? 0 : -1));
    });
    this.dots?.forEach((d, idx) => {
      const activo = idx === this.indice;
      d.setAttribute("aria-selected", String(activo));
      const p = d.firstElementChild;
      p.classList.toggle("w-6", activo);
      p.classList.toggle("bg-secondary", activo);
      p.classList.toggle("w-2.5", !activo);
      p.classList.toggle("bg-surface-variant", !activo);
    });
    if (this.btnPrev) this.btnPrev.disabled = this.indice === 0;
    if (this.btnNext) this.btnNext.disabled = this.indice === this.maxIndice;
  }
  siguiente() { this.ir(this.indice >= this.maxIndice ? 0 : this.indice + 1); }
  anterior() { this.ir(this.indice <= 0 ? this.maxIndice : this.indice - 1); }
}

export function initCarruseles() {
  document.querySelectorAll("[data-carrusel]").forEach((r) => new Carrusel(r));
}
