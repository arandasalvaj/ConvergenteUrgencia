/**
 * Utilidades de fecha para el sistema de estadísticas
 */

export const MONTH_NAMES_ES: readonly string[] = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
] as const;

/**
 * Obtiene el nombre del mes en español
 * @param month Número del mes (1-12)
 */
export function getMonthName(month: number): string {
  return MONTH_NAMES_ES[month - 1] || '';
}

/**
 * Verifica si se puede subir archivos para el mes seleccionado
 * Solo permite subir en el mes actual
 */
export function canUploadForMonth(selectedMonth: number): boolean {
  return selectedMonth === new Date().getMonth() + 1;
}

/**
 * Obtiene el mes actual (1-12)
 */
export function getCurrentMonth(): number {
  return new Date().getMonth() + 1;
}

/**
 * Obtiene el año actual
 */
export function getCurrentYear(): number {
  return new Date().getFullYear();
}
