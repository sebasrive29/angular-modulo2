import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Validador personalizado y parametrizable - requisito 7
// Recibe un parámetro: la longitud mínima requerida sin espacios al inicio/fin
export function sinEspaciosExtremos(longitudMinima: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor: string = control.value || '';

    // Verificamos si tiene espacios al inicio o al final
    if (valor !== valor.trim()) {
      return { tieneEspaciosExtremos: true };
    }

    // Verificamos la longitud mínima después del trim
    if (valor.trim().length < longitudMinima) {
      return { longitudInsuficiente: { requerido: longitudMinima, actual: valor.trim().length } };
    }

    return null; // Sin errores
  };
}
