import "./style.css";
import { programas, articulos, micrositios, proyectos, indicadores, heroSlides, contadores } from "./data/contenido.js";
import { initContadores } from "./modules/counter.js";
import { initCarruseles } from "./modules/carousel.js";
import { initHeroCarrusel } from "./modules/heroCarousel.js";
import { initFiltros } from "./modules/filtros.js";
import { esNuevo, formatoFecha, ordenarPorFecha } from "./modules/novedades.js";
import { initReveal, initNavScroll, initBarras, initMenuMovil, initNewsletter, initScrollSpy } from "./modules/ui.js";

const $ = (s) => document.querySelector(s);
const prog = (id) => programas.find((p) => p.id === id);
const nombrePrograma = (id) => prog(id)?.nombre || "General";
const etiquetaPrograma = (id) => prog(id)?.etiqueta || "text-secondary-strong";

/* ---- Hero: carrusel principal de destacados (full-bleed) ----
 * El primer slide se renderiza estático en index.html (para que el LCP no
 * dependa de JS); aquí solo se añaden los slides restantes. El template debe
 * coincidir con el del HTML estático. */
function slideHero(s) {
  return `
    <article class="hero-slide" aria-roledescription="diapositiva" aria-label="${s.badge}" aria-hidden="true">
      <div class="absolute inset-0 overflow-hidden">
        <img src="${s.img}" alt="" aria-hidden="true" width="${s.w}" height="${s.h}" decoding="async" class="hero-img h-full w-full object-cover object-[78%_50%]" />
        <div class="hero-scrim absolute inset-0"></div>
      </div>
      <div class="relative flex h-full items-center px-4 sm:px-margin-mobile lg:px-margin-desktop">
        <div class="contenedor">
          <div class="hero-content max-w-2xl text-white">
            <span class="inline-block rounded-full ${s.badgeBg} px-4 py-1.5 font-label-md text-caption uppercase tracking-widest text-white">${s.badge}</span>
            <h2 class="mt-6 font-display-lg text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">${s.pre}<span class="text-secondary">${s.coral}</span>${s.post}</h2>
            <p class="mt-5 max-w-xl font-body-lg text-white/85">${s.bajada}</p>
            <div class="mt-8 flex flex-wrap gap-4">
              <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="coral-btn flex items-center gap-2 rounded-xl px-8 py-4 font-label-md text-label-md">
                Ver reporte <span class="material-symbols-outlined" aria-hidden="true">trending_flat</span><span class="sr-only">(abre en nueva pestaña)</span>
              </a>
              <a href="#datos" class="flex items-center gap-2 rounded-xl px-6 py-4 font-label-md text-label-md text-white/90 transition hover:text-white focus-visible:ring-2 focus-visible:ring-white">Metodología</a>
            </div>
          </div>
        </div>
      </div>
    </article>`;
}

function renderHero() {
  const track = $("[data-hero-track]");
  if (!track) return;
  const estaticos = track.querySelectorAll(".hero-slide").length;
  track.insertAdjacentHTML("beforeend", heroSlides.slice(estaticos).map(slideHero).join(""));
}

/* ---- Franja de impacto: contadores animados ---- */
function renderContadores() {
  const cont = $("#contadores");
  if (!cont) return;
  cont.innerHTML = contadores
    .map(
      (c) => `
    <div class="text-center">
      <span class="block font-display-lg text-4xl font-bold tabular-nums text-white sm:text-5xl"
            data-contador="${c.valor}" data-sufijo="${c.sufijo}">0</span>
      <span class="mt-2 block font-caption text-white/80">${c.etiqueta}</span>
    </div>`
    )
    .join("");
}

/* ---- Programas: fila de íconos que además son chips de filtro ---- */
function renderProgramas() {
  $("#programas-track").innerHTML = programas
    .map(
      (p) => `
    <button type="button" data-chip="${p.id}" aria-pressed="false"
      class="group flex w-[84px] shrink-0 flex-col items-center gap-3 rounded-xl p-2 focus-visible:ring-2 focus-visible:ring-primary sm:w-[104px]"
      aria-label="Filtrar por ${p.nombre}">
      <span class="chip-icono grid h-16 w-16 place-items-center rounded-full ${p.bg} ${p.fg} shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 sm:h-20 sm:w-20">
        <span class="material-symbols-outlined text-2xl sm:text-3xl" aria-hidden="true">${p.icono}</span>
      </span>
      <span class="text-center font-label-md text-label-md leading-tight text-primary transition-colors group-hover:text-secondary-strong">${p.nombre}</span>
    </button>`
    )
    .join("");
}

/* ---- Investigaciones: destacada + lista lateral, con badge "Nuevo" ---- */
const badge = (f) =>
  esNuevo(f) ? '<span class="badge-nuevo">● Nuevo</span>' : "";

function renderInvestigaciones() {
  const orden = ordenarPorFecha(articulos);
  const dest = orden.find((a) => a.destacado) || orden[0];
  const resto = orden.filter((a) => a.id !== dest.id).slice(0, 4);

  $("#investig-featured").innerHTML = `
    <article class="group cursor-pointer programa-card" data-programa="${dest.programa}">
      <a href="${dest.url}" target="_blank" rel="noopener noreferrer" class="block" aria-label="${dest.titulo} (abre en mexicoevalua.org)">
        <div class="relative mb-6 aspect-video overflow-hidden rounded-xl editorial-shadow">
          <img src="${dest.img}" alt="Imagen ilustrativa: ${dest.titulo}" width="800" height="450" loading="lazy"
               class="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <div class="absolute left-4 top-4 flex items-center gap-2">
            <span class="rounded-full bg-primary px-4 py-1.5 font-label-md text-caption uppercase tracking-wide text-white">${nombrePrograma(dest.programa)}</span>
            ${badge(dest.fecha)}
          </div>
        </div>
        <p class="mb-2 font-label-md uppercase text-outline">${formatoFecha(dest.fecha)}</p>
        <h3 class="font-display-lg text-3xl leading-tight text-primary transition-colors group-hover:text-secondary-strong">${dest.titulo}</h3>
      </a>
    </article>`;

  $("#investig-side").innerHTML = resto
    .map(
      (a) => `
    <article class="group flex cursor-pointer gap-6 programa-card" data-programa="${a.programa}">
      <a href="${a.url}" target="_blank" rel="noopener noreferrer" class="flex gap-6" aria-label="${a.titulo} (abre en mexicoevalua.org)">
        <div class="h-28 w-40 flex-shrink-0 overflow-hidden rounded-xl editorial-shadow">
          <img src="${a.img}" alt="Imagen ilustrativa: ${a.titulo}" width="800" height="533" loading="lazy"
               class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div>
          <div class="mb-1 flex items-center gap-2">
            <span class="font-label-md text-caption uppercase ${etiquetaPrograma(a.programa)}">${nombrePrograma(a.programa)}</span>
            ${badge(a.fecha)}
          </div>
          <h4 class="mb-1 font-semibold text-body-lg text-primary transition-colors group-hover:text-secondary-strong">${a.titulo}</h4>
          <p class="font-caption text-outline">${formatoFecha(a.fecha)}</p>
        </div>
      </a>
    </article>`
    )
    .join("");
}

/* ---- Micrositios: slides del carrusel ---- */
function renderMicrositios() {
  $("#micrositios-track").innerHTML = micrositios
    .map(
      (m) => `
    <div class="w-full shrink-0 px-3 sm:w-1/2 lg:w-1/4" data-programa="${m.programa}">
      <article class="programa-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-outline-variant bg-white editorial-shadow transition-all hover:border-secondary">
        <div class="h-44 overflow-hidden">
          <img src="${m.img}" alt="Imagen ilustrativa del micrositio ${m.nombre}" width="800" height="533" loading="lazy"
               class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        </div>
        <div class="flex flex-1 flex-col p-6">
          <h3 class="mb-3 font-headline-sm text-primary">${m.nombre}</h3>
          <p class="mb-6 flex-1 font-caption text-on-surface-variant">${m.descripcion}</p>
          <a href="${m.url}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 font-label-md text-primary group/link" aria-label="Explorar el micrositio ${m.nombre} (abre en nueva pestaña)">
            Explorar datos
            <span class="material-symbols-outlined transition-transform group-hover/link:translate-x-2" aria-hidden="true">east</span>
          </a>
        </div>
      </article>
    </div>`
    )
    .join("");
}

/* ---- Proyectos destacados: 1 principal + 2 secundarios ---- */
function renderProyectos() {
  const cont = $("#proyectos-grid");
  if (!cont) return;
  const principal = proyectos.find((p) => p.destacado) || proyectos[0];
  const otros = proyectos.filter((p) => p.id !== principal.id);

  // Los banners reales ya traen el título incrustado: no se repite. Solo chip + CTA.
  const tarjeta = (p, grande) => `
    <a href="${p.url}" target="_blank" rel="noopener noreferrer"
       class="programa-card group relative block overflow-hidden rounded-xl editorial-shadow ${grande ? "lg:col-span-2" : ""}"
       data-programa="${p.programa}" aria-label="${p.nombre}: ${p.bajada} (abre en mexicoevalua.org)">
      <div class="${grande ? "aspect-[21/9]" : "aspect-video"} overflow-hidden bg-primary">
        <img src="${p.img}" alt="${p.nombre}: ${p.bajada}" loading="lazy" decoding="async"
             class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div class="absolute left-0 top-0 p-5">
        <span class="rounded-full bg-primary/85 px-3 py-1 font-label-md text-caption uppercase tracking-wide text-white backdrop-blur-sm">${nombrePrograma(p.programa)}</span>
      </div>
      <div class="absolute inset-x-0 bottom-0 flex items-end justify-end bg-gradient-to-t from-primary/45 to-transparent p-5">
        <span class="inline-flex items-center gap-2 rounded-xl bg-white/95 px-4 py-2 font-label-md text-secondary-strong opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          Ver proyecto <span class="material-symbols-outlined" aria-hidden="true">east</span>
        </span>
      </div>
    </a>`;

  cont.innerHTML = tarjeta(principal, true) + otros.map((p) => tarjeta(p, false)).join("");
}

/* ---- Visualizador: conmutar indicador desde los botones ---- */
function initVisualizador(mapaApi) {
  if (!mapaApi) return;
  const botones = Array.from(document.querySelectorAll("[data-indicador]"));
  botones.forEach((b) =>
    b.addEventListener("click", () => {
      const ind = indicadores[b.dataset.indicador];
      mapaApi.setIndicador(ind);
      botones.forEach((x) => {
        const activo = x === b;
        x.setAttribute("aria-checked", String(activo));
        x.classList.toggle("bg-white/20", activo);
        x.classList.toggle("ring-2", activo);
        x.classList.toggle("ring-secondary", activo);
      });
    })
  );
}

async function init() {
  renderHero();
  renderContadores();
  renderProgramas();
  renderInvestigaciones();
  renderMicrositios();
  renderProyectos();

  initHeroCarrusel();
  initContadores();
  initBarras();
  initCarruseles();
  initFiltros();
  initReveal();
  initNavScroll();
  initScrollSpy();
  initMenuMovil();
  initNewsletter();

  // Mapa: carga diferida de d3 al acercarse la sección (fuera del bundle crítico).
  const secDatos = document.getElementById("datos");
  if (secDatos) {
    const io = new IntersectionObserver(
      async (entradas, obs) => {
        if (!entradas[0].isIntersecting) return;
        obs.disconnect();
        const { initMapa } = await import("./modules/choropleth.js");
        const mapaApi = await initMapa("mapa-mexico", indicadores.derecho);
        initVisualizador(mapaApi);
      },
      { rootMargin: "300px" }
    );
    io.observe(secDatos);
  }

  const anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", init);
