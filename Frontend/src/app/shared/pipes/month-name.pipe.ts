import { Pipe, PipeTransform } from '@angular/core';
import { MONTH_NAMES_ES } from '../utils/date.utils';

/**
 * Pipe para convertir número de mes a nombre en español
 * Uso: {{ 1 | monthName }} => "Enero"
 */
@Pipe({
  name: 'monthName',
  standalone: true,
})
export class MonthNamePipe implements PipeTransform {
  transform(month: number): string {
    if (month < 1 || month > 12) {
      return '';
    }
    return MONTH_NAMES_ES[month - 1];
  }
}
