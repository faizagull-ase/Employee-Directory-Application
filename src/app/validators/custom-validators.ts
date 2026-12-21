import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { catchError, map, of, switchMap, timer } from 'rxjs';
import { EmployeeService } from '../Services/employee-service';

export const COMPANY_DOMAIN = '@technosoft.com';

export const noDigitsValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  return /\d/.test(control.value ?? '') ? { hasDigits: true } : null;
};

export const companyEmailValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value: string = control.value ?? '';
  if (!value) return null;
  return value.toLowerCase().endsWith(COMPANY_DOMAIN) ? null : { wrongDomain: { required: COMPANY_DOMAIN } };
};

export const designationRequiredValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const department = group.get('department')?.value;
  const designation = group.get('designation')?.value;
  return department && !designation ? { designationRequired: true } : null;
};

export function emailTakenValidator(svc: EmployeeService): AsyncValidatorFn {
  return (control: AbstractControl) => {
    const value: string = control.value ?? '';
    if (!value) return of(null);
    return timer(400).pipe(
      switchMap(() => svc.emailExists(value)),
      map(exists => (exists ? { emailTaken: true } : null)),
      catchError(() => of(null))
    );
  };
}
