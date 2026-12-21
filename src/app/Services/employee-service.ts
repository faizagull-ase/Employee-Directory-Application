import { inject, Injectable, Service } from '@angular/core';
import { Employee } from "../models/employee.model"
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable , map } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  locked = false
  isAdmin = false
  httpService = inject(HttpClient)
  private url = 'http://localhost:3000/employees'

  EMPLOYEES: Employee[] = [
    {
      ID: 1,
      Name: "faiza",
      email: "faiza@gmail.com",
      Department: "HR",
      Designation: "Teacher",
      Status: "Active"
    },
    {
      ID: 2,
      Name: "Ali",
      email: "ALi@gmail.com",
      Department: "Engineering",
      Designation: "Teacher2",
      Status: "Active"
    },
    {
      ID: 3,
      Name: "Ahmad",
      email: "Ahmad@gmail.com",
      Department: "Design",
      Designation: "Teacher3",
      Status: "Active"
    },
    {
      ID: 4,
      Name: "zeeshan",
      email: "zeeshan@gmail.com",
      Department: "QA",
      Designation: "Teacher4",
      Status: "Active"
    }
  ]
  private toModel(api: any): Employee {
  return {
    ID: api.id,
    Name: api.name,
    email: api.email,
    Department: api.department,
    Designation: api.designation,
    Status: api.status?.toLowerCase() === 'active' ? 'Active' : 'Inactive',
  };
}
  getAll(department?:string): Observable<Employee[]> {
    let params = new HttpParams();
    if(department)
      { 
        params = params.set('department',department);
      }
    const headers = new HttpHeaders(
      {
        'X-Client':'employee-directory'
      }
    );
    return this.httpService.get<Employee[]>(this.url,{params,headers}).pipe(
      map(e=>e.map(e=>this.toModel(e)))
    )
  }

  getByID(id: number): Observable<Employee> {
    return this.httpService.get<Employee>(`${this.url}/${id}`).pipe(
      map(e=>this.toModel(e))
    )
  }

  // GET /employees?email=...  (used by the async email validator)
  emailExists(email: string): Observable<boolean> {
    const params = new HttpParams().set('email', email);
    return this.httpService.get<any[]>(this.url, { params }).pipe(
      map(list => list.length > 0)
    )
  }

  add(employee: Employee) {
    const nextId = Math.max(0, ...this.EMPLOYEES.map(e => e.ID)) + 1
    this.EMPLOYEES = [...this.EMPLOYEES, { ...employee, ID: nextId }]
  }

  delete(id: number): Observable<void> {
    return this.httpService.delete<void>(`${this.url}/${id}`)
  }
  toggleStatus(id: number): void {
    const employee = this.EMPLOYEES.find(emp => emp.ID === id);
    if (employee) {
      employee.Status = employee.Status === 'Active' ? 'Inactive' : 'Active'
    }
  }
}
