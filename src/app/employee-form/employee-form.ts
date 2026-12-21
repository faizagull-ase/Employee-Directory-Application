import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { JsonPipe, NgFor, NgIf } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../Services/employee-service';
import { Unless } from '../Directives/unless';
import { ActivatedRoute, Router } from '@angular/router';
import {
  companyEmailValidator,
  designationRequiredValidator,
  emailTakenValidator,
  noDigitsValidator,
} from '../validators/custom-validators';

@Component({
  imports: [ReactiveFormsModule, NgIf, NgFor, JsonPipe, Unless],
  selector: 'app-employee-form',
  styleUrl: './employee-form.css',
  templateUrl: './employee-form.html',
})
export class EmployeeForm {
  svc = inject(EmployeeService)
  private router = inject(Router)
  private route = inject(ActivatedRoute)
  private fb = inject(FormBuilder)
  private cdr = inject(ChangeDetectorRef)
  private destroyRef = inject(DestroyRef)

  submitted: unknown = null   // the payload of the last submit, shown under the form

  // Task 13: a FormArray of skill controls, each with its own required validator
  skills = this.fb.array<FormControl<string>>([])

  // Task 10: FormBuilder, FormGroup, FormControl and the built-in validators
  form: FormGroup = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(3), noDigitsValidator]],
      email: [
        '',
        [Validators.required, Validators.email, companyEmailValidator],
        [emailTakenValidator(this.svc)],   // Task 12: async validator
      ],
      department: ['', [Validators.pattern(/^[A-Za-z ]*$/)]],
      designation: [''],
      status: ['Active', Validators.required],
      skills: this.skills,
    },
    { validators: designationRequiredValidator }   // Task 11: cross-field validator
  )

  constructor() {
    // the app runs without zone.js: redraw when the async validator finishes ("Checking..." -> result)
    this.form.statusChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.cdr.markForCheck())
  }

  get name() { return this.form.get('name')! }
  get email() { return this.form.get('email')! }
  get department() { return this.form.get('department')! }
  get designation() { return this.form.get('designation')! }

  // Task 13
  addSkill() {
    this.skills.push(this.fb.nonNullable.control('', Validators.required))
  }
  removeSkill(index: number) {
    this.skills.removeAt(index)
  }

  addingEmployees() {
    if (this.form.invalid || this.form.pending) return
    const value = this.form.value
    const newEmployee: Employee = {
      ID: 0,
      Name: value.name,
      email: value.email,
      Department: value.department,
      Designation: value.designation,
      Status: value.status,
      skills: value.skills,   // an array of strings
    };
    this.submitted = newEmployee
    console.log('Submitting employee:', newEmployee)
    this.svc.add(newEmployee);
    this.router.navigate(['/employees']);
  }

  cancel() {
    this.router.navigate(['../employees'], { relativeTo: this.route });
  }
}
