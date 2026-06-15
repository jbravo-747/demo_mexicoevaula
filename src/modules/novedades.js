/**
 * Utilidades para resaltar contenido reciente.
 * En un sitio que publica constantemente, "lo nuevo" se calcula contra la fecha
 * actual: cualquier artículo dentro de la ventana DIAS_NOVEDAD recibe el badge.
 */
export const DIAS_NOVEDAD = 21;
const MS_DIA = 86400000;

export function diasDesde(fechaISO, hoy = new Date()) {
  return Math.floor((hoy - new Date(fechaISO + "T00:00:00")) / MS_DIA);
}
export function esNuevo(fechaISO, hoy = new Date()) {
  const d = diasDesde(fechaISO, hoy);
  return d >= 0 && d <= DIAS_NOVEDAD;
}
export function formatoFecha(fechaISO) {
  return new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long", year: "numeric" })
    .format(new Date(fechaISO + "T00:00:00"));
}
export function ordenarPorFecha(items) {
  return [...items].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}
