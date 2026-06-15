/**
 * Mapa coroplético de México (d3-geo) para el "Visualizador de Indicadores".
 *
 * - GeoJSON real de 32 entidades servido localmente.
 * - Escala coral secuencial (on-brand) que lee bien sobre el panel navy.
 * - Tooltip al hover y al foco por teclado; cada estado es focusable.
 * - Leyenda por tramos. Permite conmutar entre indicadores (setIndicador).
 *
 * Los VALORES son ilustrativos (ficticios), etiquetados como tales en la UI.
 */
import { geoMercator, geoPath } from "d3-geo";
import { scaleThreshold } from "d3-scale";
import { select } from "d3-selection";

const COLORES = ["#fcdcd6", "#f7b3a8", "#f08a7b", "#ea6253", "#e84a3f", "#c5372b"];
const CORTES = [40, 50, 60, 70, 80];
const SIN_DATO = "#9aa6b8";

export async function initMapa(contenedorId, indicadorInicial) {
  const cont = document.getElementById(contenedorId);
  if (!cont) return null;

  let geo;
  try {
    geo = await (await fetch("/geojson/mexico-estados.json")).json();
  } catch {
    cont.innerHTML = '<p class="p-6 text-center text-white/80">No se pudo cargar el mapa.</p>';
    return null;
  }

  const ANCHO = 960, ALTO = 560;
  const escala = scaleThreshold().domain(CORTES).range(COLORES);
  const proyeccion = geoMercator().fitSize([ANCHO, ALTO], geo);
  const path = geoPath(proyeccion);

  const svg = select(cont)
    .append("svg")
    .attr("viewBox", `0 0 ${ANCHO} ${ALTO}`)
    .attr("class", "h-auto w-full")
    .attr("role", "group");

  const tooltip = select(cont)
    .append("div")
    .attr("class", "mapa-tooltip")
    .attr("role", "status")
    .attr("aria-live", "polite");

  let indicador = indicadorInicial;
  const colorDe = (n) => {
    const v = indicador.valores[n];
    return v == null ? SIN_DATO : escala(v);
  };

  const mostrar = (evento, d) => {
    const n = d.properties.name;
    const v = indicador.valores[n];
    tooltip
      .html(`<strong>${n}</strong><br>${v == null ? "Sin dato" : v + " " + indicador.unidad}`)
      .classed("visible", true);
    mover(evento);
  };
  const mover = (evento) => {
    const r = cont.getBoundingClientRect();
    const x = (evento.clientX ?? r.left + r.width / 2) - r.left;
    const y = (evento.clientY ?? r.top) - r.top;
    tooltip.style("left", `${x + 14}px`).style("top", `${y + 14}px`);
  };
  const ocultar = () => tooltip.classed("visible", false);

  const paths = svg
    .append("g")
    .selectAll("path")
    .data(geo.features)
    .join("path")
    .attr("d", path)
    .attr("class", "mapa-estado")
    .attr("fill", (d) => colorDe(d.properties.name))
    .attr("tabindex", 0)
    .attr("role", "img")
    .on("mousemove", mostrar)
    .on("mouseenter", mostrar)
    .on("mouseleave", ocultar)
    .on("focus", function (e, d) {
      const [cx, cy] = path.centroid(d);
      mostrar({ clientX: null, clientY: null }, d);
      const r = cont.getBoundingClientRect();
      const f = r.width / ANCHO;
      tooltip.style("left", `${cx * f + 14}px`).style("top", `${cy * f + 14}px`);
    })
    .on("blur", ocultar);

  const aplicarEtiquetas = () => {
    paths.attr("aria-label", (d) => {
      const v = indicador.valores[d.properties.name];
      return `${d.properties.name}: ${v == null ? "sin dato" : v + " " + indicador.unidad}, ${indicador.titulo}`;
    });
  };

  const leyenda = () => {
    const ul = document.getElementById("mapa-leyenda");
    if (!ul) return;
    ul.innerHTML = "";
    for (let i = 0; i < COLORES.length; i++) {
      const desde = i === 0 ? 0 : CORTES[i - 1];
      const hasta = i < CORTES.length ? CORTES[i] : 100;
      const li = document.createElement("li");
      li.className = "flex items-center gap-2 text-caption text-white/80";
      li.innerHTML = `<span class="inline-block h-3.5 w-3.5 rounded-sm" style="background:${COLORES[i]}"></span>${desde}–${hasta}`;
      ul.appendChild(li);
    }
  };

  function setIndicador(nuevo) {
    indicador = nuevo;
    // El cambio de fill se anima vía CSS (.mapa-estado { transition: fill }).
    paths.attr("fill", (d) => colorDe(d.properties.name));
    aplicarEtiquetas();
    const t = document.getElementById("mapa-titulo");
    if (t) t.textContent = indicador.titulo;
  }

  aplicarEtiquetas();
  leyenda();
  return { setIndicador };
}
