import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../Services/employee-service';

export const employeeResolver: ResolveFn<Employee> = (route) => {
  const svc = inject(EmployeeService)
  const router = inject(Router)

  // GET /employees/:id; if it fails (e.g. 404) redirect to not-found
  return svc.getByID(Number(route.paramMap.get('id'))).pipe(
    catchError(() => of(new RedirectCommand(router.parseUrl('/not-found'))))
  )
}
