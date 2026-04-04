import { Injectable } from '@angular/core';

/**
 * Servicio de utilidades de colores para componentes con temas
 * Centraliza todas las funciones de mapeo de colores Tailwind
 * Usa mapeo explícito para compatibilidad con Tailwind CSS v4 JIT
 */
@Injectable({
  providedIn: 'root',
})
export class ColorUtilsService {
  // Mapeo explícito de colores de acento (bg-{color}-500)
  private readonly accentMap: Record<string, string> = {
    red: 'bg-red-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    pink: 'bg-pink-500',
    cyan: 'bg-cyan-500',
    teal: 'bg-teal-500',
    indigo: 'bg-indigo-500',
    yellow: 'bg-yellow-500',
    emerald: 'bg-emerald-500',
    rose: 'bg-rose-500',
    violet: 'bg-violet-500',
    amber: 'bg-amber-500',
    lime: 'bg-lime-500',
    sky: 'bg-sky-500',
    fuchsia: 'bg-fuchsia-500',
    gray: 'bg-gray-500',
  };

  // Mapeo explícito de fondos de icono (bg-{color}-500/20)
  private readonly iconBgMap: Record<string, string> = {
    red: 'bg-red-500/20',
    blue: 'bg-blue-500/20',
    green: 'bg-green-500/20',
    purple: 'bg-purple-500/20',
    orange: 'bg-orange-500/20',
    pink: 'bg-pink-500/20',
    cyan: 'bg-cyan-500/20',
    teal: 'bg-teal-500/20',
    indigo: 'bg-indigo-500/20',
    yellow: 'bg-yellow-500/20',
    emerald: 'bg-emerald-500/20',
    rose: 'bg-rose-500/20',
    violet: 'bg-violet-500/20',
    amber: 'bg-amber-500/20',
    lime: 'bg-lime-500/20',
    sky: 'bg-sky-500/20',
    fuchsia: 'bg-fuchsia-500/20',
    gray: 'bg-gray-500/20',
  };

  // Mapeo explícito de colores de texto de icono (text-{color}-600)
  private readonly iconColorMap: Record<string, string> = {
    red: 'text-red-600',
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    pink: 'text-pink-600',
    cyan: 'text-cyan-600',
    teal: 'text-teal-600',
    indigo: 'text-indigo-600',
    yellow: 'text-yellow-600',
    emerald: 'text-emerald-600',
    rose: 'text-rose-600',
    violet: 'text-violet-600',
    amber: 'text-amber-600',
    lime: 'text-lime-600',
    sky: 'text-sky-600',
    fuchsia: 'text-fuchsia-600',
    gray: 'text-gray-600',
  };

  // Mapeo explícito de gradientes
  private readonly gradientMap: Record<string, string> = {
    red: 'from-red-500 to-red-700',
    blue: 'from-blue-500 to-blue-700',
    green: 'from-green-500 to-green-700',
    purple: 'from-purple-500 to-purple-700',
    orange: 'from-orange-500 to-orange-700',
    pink: 'from-pink-500 to-pink-700',
    cyan: 'from-cyan-500 to-cyan-700',
    teal: 'from-teal-500 to-teal-700',
    indigo: 'from-indigo-500 to-indigo-700',
    yellow: 'from-yellow-500 to-yellow-700',
    emerald: 'from-emerald-500 to-emerald-700',
    rose: 'from-rose-500 to-rose-700',
    violet: 'from-violet-500 to-violet-700',
    amber: 'from-amber-500 to-amber-700',
    lime: 'from-lime-500 to-lime-700',
    sky: 'from-sky-500 to-sky-700',
    fuchsia: 'from-fuchsia-500 to-fuchsia-700',
    gray: 'from-gray-500 to-gray-700',
  };

  // Mapeo explícito de bordes (border-{color}-500)
  private readonly borderMap: Record<string, string> = {
    red: 'border-red-500',
    blue: 'border-blue-500',
    green: 'border-green-500',
    purple: 'border-purple-500',
    orange: 'border-orange-500',
    pink: 'border-pink-500',
    cyan: 'border-cyan-500',
    teal: 'border-teal-500',
    indigo: 'border-indigo-500',
    yellow: 'border-yellow-500',
    emerald: 'border-emerald-500',
    rose: 'border-rose-500',
    violet: 'border-violet-500',
    amber: 'border-amber-500',
    lime: 'border-lime-500',
    sky: 'border-sky-500',
    fuchsia: 'border-fuchsia-500',
    gray: 'border-gray-500',
  };

  /**
   * Clase de acento (barra superior de tarjetas)
   */
  getAccentClass(color: string): string {
    return this.accentMap[color] || 'bg-gray-500';
  }

  /**
   * Fondo del icono (semi-transparente)
   */
  getIconBgClass(color: string): string {
    return this.iconBgMap[color] || 'bg-gray-500/20';
  }

  /**
   * Color del texto del icono
   */
  getIconColorClass(color: string): string {
    return this.iconColorMap[color] || 'text-gray-600';
  }

  /**
   * Gradiente de color (from-to)
   */
  getGradientClass(color: string): string {
    return this.gradientMap[color] || 'from-gray-500 to-gray-700';
  }

  /**
   * Clase de borde superior
   */
  getBorderColorClass(color: string): string {
    return this.borderMap[color] || 'border-gray-500';
  }
}
