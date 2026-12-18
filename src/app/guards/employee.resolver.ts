import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../Services/employee-service';

export const employeeResolver: ResolveFn<Employee> = (route) => {
  const svc = inject(EmployeeService)
  const router = inject(Router)

  const employee = svc.getByID(Number(route.paramMap.get('id')))
  if (employee) {
    return employee
  }
  return new RedirectCommand(router.parseUrl('/not-found'))
}
