import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { catchError, map, of, switchMap, timer } from 'rxjs';
import { EmployeeService } from '../Services/employee-service';

export const COMPANY_DOMAIN = '@technosoft.com';

// Task 11: rejects digits in the name -> { hasDigits: true }
export const noDigitsValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  return /\d/.test(control.value ?? '') ? { hasDigits: true } : null;
};

// Task 11: email must end with the company domain -> { wrongDomain: { required: ... } }
export const companyEmailValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value: string = control.value ?? '';
  if (!value) return null;   // 'required' reports an empty value
  return value.toLowerCase().endsWith(COMPANY_DOMAIN) ? null : { wrongDomain: { required: COMPANY_DOMAIN } };
};

// Task 11, cross-field (on the FormGroup): designation is required when a department is chosen
export const designationRequiredValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const department = group.get('department')?.value;
  const designation = group.get('designation')?.value;
  return department && !designation ? { designationRequired: true } : null;
};

// Task 12: async, asks the API whether the email already exists -> { emailTaken: true }
export function emailTakenValidator(svc: EmployeeService): AsyncValidatorFn {
  return (control: AbstractControl) => {
    const value: string = control.value ?? '';
    if (!value) return of(null);
    // timer = wait 400 ms after the last keystroke; switchMap cancels a pending check when typing continues
    return timer(400).pipe(
      switchMap(() => svc.emailExists(value)),
      map(exists => (exists ? { emailTaken: true } : null)),
      catchError(() => of(null))   // if the API is down, do not block the form
    );
  };
}
