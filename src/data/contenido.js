/**
 * Capa de datos del prototipo (separada del render).
 *
 * CONTENIDO real extraído de mexicoevalua.org (títulos, fechas, descripciones,
 * URLs y miniaturas). Las miniaturas se descargaron y optimizaron a webp en
 * /public/img. El layout sigue el mockup "Editorial Evidence" de Stitch.
 *
 * Los valores de los INDICADORES del mapa son ILUSTRATIVOS (ficticios) y están
 * etiquetados como tales en la interfaz. No son cifras oficiales.
 */

/* ----------------------- 7 Programas (chips de filtro) ----------------------- */
// nombre = etiqueta corta para el chip; nombreLargo / url = reales del sitio.
export const programas = [
  { id: "justicia", nombre: "Justicia", nombreLargo: "Justicia", url: "https://mexicoevalua.org/programas/justicia/", icono: "gavel", bg: "bg-blue-100", fg: "text-blue-900", etiqueta: "text-blue-700" },
  { id: "seguridad", nombre: "Seguridad", nombreLargo: "Seguridad", url: "https://mexicoevalua.org/programas/seguridad/", icono: "shield", bg: "bg-red-100", fg: "text-red-900", etiqueta: "text-red-700" },
  { id: "anticorrupcion", nombre: "Anticorrupción", nombreLargo: "Anticorrupción", url: "https://mexicoevalua.org/programas/anticorrupcion/", icono: "corporate_fare", bg: "bg-orange-100", fg: "text-orange-900", etiqueta: "text-orange-700" },
  { id: "gasto", nombre: "Gasto público", nombreLargo: "Gasto público", url: "https://mexicoevalua.org/programas/gasto-publico/", icono: "payments", bg: "bg-emerald-100", fg: "text-emerald-900", etiqueta: "text-emerald-700" },
  { id: "transparencia", nombre: "Transparencia", nombreLargo: "Transparencia en la justicia", url: "https://mexicoevalua.org/programas/transparencia-en-la-justicia/", icono: "balance", bg: "bg-cyan-100", fg: "text-cyan-900", etiqueta: "text-cyan-700" },
  { id: "competencia", nombre: "Competencia", nombreLargo: "Regulación y Competencia Económica", url: "https://mexicoevalua.org/programas/competencia-y-regulacion/", icono: "account_balance", bg: "bg-yellow-100", fg: "text-yellow-900", etiqueta: "text-yellow-700" },
  { id: "educacion", nombre: "Educación", nombreLargo: "Educación", url: "https://mexicoevalua.org/programas/educacion/", icono: "school", bg: "bg-indigo-100", fg: "text-indigo-900", etiqueta: "text-indigo-700" },
];

/* ----------------------- Investigaciones (reales, con miniatura y enlace) ----------------------- */
export const articulos = [
  { id: "radiografia-fiscalias", titulo: "Radiografía de las fiscalías en México: evaluar para fortalecer la procuración de justicia", fecha: "2026-06-10", programa: "justicia", destacado: true, img: "/img/art-fiscalias.webp", url: "https://mexicoevalua.org/radiografia-de-las-fiscalias-en-mexico-evaluar-para-fortalecer-la-procuracion-de-justicia/" },
  { id: "mas-alla-mundial", titulo: "Más allá del Mundial: Alternativas contra las violencias, mercados ilícitos y control criminal", fecha: "2026-06-09", programa: "seguridad", img: "/img/art-mundial.webp", url: "https://mexicoevalua.org/mas-alla-del-mundial-alternativas-contra-las-violencias-mercados-ilicitos-y-control-criminal/" },
  { id: "auditoria-fiscalizacion", titulo: "Breve auditoría al nuevo modelo de fiscalización", fecha: "2026-06-09", programa: "anticorrupcion", img: "/img/art-fiscalizacion.webp", url: "https://mexicoevalua.org/breve-auditoria-al-nuevo-modelo-de-fiscalizacion/" },
  { id: "romper-barreras-yucatan", titulo: "¡A romper barreras! Cómo detonar la inversión en México: Caso Yucatán", fecha: "2026-05-26", programa: "competencia", img: "/img/art-yucatan.webp", url: "https://mexicoevalua.org/a-romper-barreras-como-detonar-la-inversion-en-mexico-caso-yucatan/" },
  { id: "romper-barreras-nacional", titulo: "¡A romper barreras! Cómo detonar la inversión en México. Compilado nacional", fecha: "2026-04-29", programa: "competencia", img: "/img/art-inversion.webp", url: "https://mexicoevalua.org/a-romper-barreras-como-detonar-la-inversion-en-mexico/" },
];

/* ----------------------- Micrositios de datos (reales, con banner y enlace) ----------------------- */
export const micrositios = [
  { id: "data-justicia", nombre: "Data Justicia", programa: "justicia", url: "https://datajusticia.mexicoevalua.org/", descripcion: "Plataforma interactiva para evaluar el desempeño del sistema de justicia penal en México.", img: "/img/micro-data-justicia.webp" },
  { id: "numeros-erario", nombre: "Números de Erario", programa: "gasto", url: "https://numerosdeerario.mexicoevalua.org/", descripcion: "Indicadores que presentan de forma amigable la evolución del presupuesto público.", img: "/img/micro-numeros-erario.webp" },
  { id: "red-justicia", nombre: "Red Justicia", programa: "justicia", url: "https://redjusticia.mexicoevalua.org/", descripcion: "Hub de inteligencia local con evaluaciones, alianzas y datos sobre justicia penal.", img: "/img/micro-red-justicia.webp" },
  { id: "policia-desprotegida", nombre: "Policía Desprotegida", programa: "seguridad", url: "https://policiadesprotegida.mexicoevalua.org/", descripcion: "Radiografía de las condiciones laborales de las policías municipales del país.", img: "/img/micro-policia.webp" },
  { id: "aprender-parejo", nombre: "Aprender Parejo", programa: "educacion", url: "https://aprenderparejo.mx/", descripcion: "Propuestas para la recuperación educativa a partir de la experiencia en las escuelas.", img: "/img/micro-aprender-parejo.webp" },
  { id: "justicia-digital", nombre: "Justicia Digital", programa: "justicia", url: "https://justiciadigital.mexicoevalua.org/", descripcion: "Herramientas digitales que están mejorando la impartición de justicia.", img: "/img/micro-justicia-digital.webp" },
];

/* ----------------------- Proyectos destacados (reales) ----------------------- */
export const proyectos = [
  { id: "romper-barreras", nombre: "¡A romper barreras!", bajada: "Cómo detonar la inversión en México", programa: "competencia", destacado: true, url: "https://mexicoevalua.org/nearshoring-a-romper-barreras/", img: "/img/proy-romper-barreras.webp" },
  { id: "violencia-pacificacion", nombre: "De la Violencia a la Pacificación", bajada: "Análisis mensual de datos delictivos por entidad", programa: "seguridad", url: "https://mexicoevalua.org/violencia-y-pacificacion/", img: "/img/proy-violencia.webp" },
  { id: "el-sextante", nombre: "El Sextante", bajada: "Los ángulos de la transición energética", programa: "competencia", url: "https://mexicoevalua.org/el-sextante/", img: "/img/proy-sextante.webp" },
];

/* ----------------------- Hero: slides del carrusel principal (destacados) ----------------------- */
// El título resalta una palabra clave en coral (pre + coral + post).
export const heroSlides = [
  {
    id: "violencia",
    badge: "Seguridad ciudadana",
    badgeBg: "bg-emerald-700",
    programa: "seguridad",
    pre: "De la ",
    coral: "Violencia",
    post: " a la Pacificación.",
    bajada:
      "Monitoreamos mensualmente la tasa de homicidios dolosos y otros indicadores de violencia letal para identificar focos de atención prioritaria.",
    img: "/img/proy-violencia.webp",
    w: 900, h: 399,
    url: "https://mexicoevalua.org/violencia-y-pacificacion/",
  },
  {
    id: "fiscalias",
    badge: "Sistema de justicia",
    badgeBg: "bg-blue-700",
    programa: "justicia",
    pre: "Radiografía de las ",
    coral: "fiscalías",
    post: " en México.",
    bajada:
      "Evaluar para fortalecer la procuración de justicia: un diagnóstico integral del desempeño de las fiscalías estatales y la federal.",
    img: "/img/art-fiscalias.webp",
    w: 800, h: 420,
    url: "https://mexicoevalua.org/radiografia-de-las-fiscalias-en-mexico-evaluar-para-fortalecer-la-procuracion-de-justicia/",
  },
  {
    id: "nearshoring",
    badge: "Competencia económica",
    badgeBg: "bg-orange-700",
    programa: "competencia",
    pre: "¡A romper ",
    coral: "barreras",
    post: "! Detonar la inversión.",
    bajada:
      "Cómo detonar la inversión en México: los obstáculos y las palancas para aprovechar el nearshoring en las entidades del país.",
    img: "/img/proy-romper-barreras.webp",
    w: 900, h: 234,
    url: "https://mexicoevalua.org/nearshoring-a-romper-barreras/",
  },
];

/* ----------------------- Franja de impacto (contadores animados) ----------------------- */
export const contadores = [
  { valor: 18, sufijo: "", etiqueta: "años incidiendo en la agenda nacional" },
  { valor: 500, sufijo: "+", etiqueta: "investigaciones publicadas" },
  { valor: 6, sufijo: "", etiqueta: "micrositios de datos abiertos" },
  { valor: 32, sufijo: "", etiqueta: "entidades monitoreadas" },
];

/* ----------------------- Monitor (barras animadas, opcional) ----------------------- */
export const heroBarras = [
  { etiqueta: "Salud", valor: 72, color: "bg-secondary" },
  { etiqueta: "Infraestructura", valor: 45, color: "bg-primary" },
  { etiqueta: "Educación", valor: 30, color: "bg-outline-variant" },
];

/* ----------------------- Indicadores del mapa (ILUSTRATIVOS) ----------------------- */
export const indicadores = {
  derecho: {
    id: "derecho",
    titulo: "Índice de Estado de Derecho",
    unidad: "puntos (0–100)",
    valores: {
      Aguascalientes: 72, "Baja California": 64, "Baja California Sur": 58, Campeche: 49,
      Chiapas: 38, Chihuahua: 66, "Ciudad de México": 81, Coahuila: 69, Colima: 55,
      Durango: 52, Guanajuato: 74, Guerrero: 34, Hidalgo: 51, Jalisco: 77, México: 62,
      Michoacán: 45, Morelos: 47, Nayarit: 50, "Nuevo León": 79, Oaxaca: 36, Puebla: 57,
      Querétaro: 76, "Quintana Roo": 60, "San Luis Potosí": 63, Sinaloa: 54, Sonora: 65,
      Tabasco: 43, Tamaulipas: 48, Tlaxcala: 53, Veracruz: 41, Yucatán: 84, Zacatecas: 46,
    },
  },
  fiscalias: {
    id: "fiscalias",
    titulo: "Eficiencia de Fiscalías",
    unidad: "puntos (0–100)",
    valores: {
      Aguascalientes: 61, "Baja California": 49, "Baja California Sur": 67, Campeche: 40,
      Chiapas: 29, Chihuahua: 58, "Ciudad de México": 70, Coahuila: 63, Colima: 44,
      Durango: 47, Guanajuato: 55, Guerrero: 26, Hidalgo: 42, Jalisco: 64, México: 51,
      Michoacán: 38, Morelos: 35, Nayarit: 43, "Nuevo León": 72, Oaxaca: 31, Puebla: 48,
      Querétaro: 69, "Quintana Roo": 52, "San Luis Potosí": 56, Sinaloa: 45, Sonora: 59,
      Tabasco: 33, Tamaulipas: 39, Tlaxcala: 46, Veracruz: 34, Yucatán: 78, Zacatecas: 37,
    },
  },
};
