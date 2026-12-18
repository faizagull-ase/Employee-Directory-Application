import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { EmployeeService } from '../Services/employee-service';

export const adminGuard: CanActivateFn = () => {
  const svc = inject(EmployeeService)
  const router = inject(Router)

  if (svc.isAdmin) {
    return true
  }
  return router.createUrlTree(['/employees'])
}
