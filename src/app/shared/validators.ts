import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Factory that returns a ValidatorFn which ensures the password does not contain
 * the value of another field on the same FormGroup (default: 'username').
 *
 * Usage: passwordDoesNotContainField('username')
 */
/**
 * Generic factory: ensure the value of `sourceField` does not contain the value of `compareField`.
 * Returns a ValidatorFn that sets an error using `errorKey` when the rule is violated.
 */
export function fieldDoesNotContainField(
  sourceField: string,
  compareField: string,
  errorKey?: string
): ValidatorFn {
  const key = errorKey ?? `${sourceField}Contains${compareField.charAt(0).toUpperCase() + compareField.slice(1)}`;

  return (group: AbstractControl): ValidationErrors | null => {
    const sourceValue = String(group.get(sourceField)?.value ?? '');
    const compareValue = String(group.get(compareField)?.value ?? '');

    if (!sourceValue || !compareValue) return null;

    return sourceValue.includes(compareValue) ? { [key]: { source: sourceField, compare: compareField } } : null;
  };
}

/**
 * Control-level validator factory. Ensures the control's value (source) does not contain
 * the value of `compareField` on the same parent FormGroup.
 */
export function fieldDoesNotContainControl(compareField: string, errorKey?: string): ValidatorFn {
  const key = errorKey ?? `contains${compareField.charAt(0).toUpperCase() + compareField.slice(1)}`;

  return (control: AbstractControl): ValidationErrors | null => {
    const parent = control.parent;
    if (!parent) return null;

    const sourceValue = String(control.value ?? '');
    const compareValue = String(parent.get(compareField)?.value ?? '');

    if (!sourceValue || !compareValue) return null;

    return sourceValue.includes(compareValue) ? { [key]: { compare: compareField } } : null;
  };
}

