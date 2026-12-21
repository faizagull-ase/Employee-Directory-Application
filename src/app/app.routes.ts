import { Routes } from '@angular/router';
import { EmployeeList } from './employee-list/employee-list';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeDetail } from './employee-detail/employee-detail';
import { Overview } from './employee-detail/overview/overview';
import { Activity } from './employee-detail/activity/activity';
import { adminGuard } from './guards/admin.guard';
import { employeeResolver } from './guards/employee.resolver';
import { About } from './about/about';
import { NotFound } from './not-found/not-found';
import { RxjsLab } from './rxjs-lab/rxjs-lab';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', redirectTo: 'employees', pathMatch: 'full' },
  { path: 'employees', component: EmployeeList, data: { title: 'Employees' } },
  {
    path: 'employees/:id',
    component: EmployeeDetail,
    resolve: { employee: employeeResolver },
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: 'overview', component: Overview },
      { path: 'activity', component: Activity },
    ],
  },
  { path: 'add', component: EmployeeForm, canActivate: [adminGuard] },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  {path:'rxjs-lab',component:RxjsLab
  },
  { path: '**', component: NotFound },

];
