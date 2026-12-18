import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../Services/employee-service';
import { Unless } from '../Directives/unless';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  imports: [FormsModule, Unless],
  selector: 'app-employee-form',
  styleUrl: './employee-form.css',
  templateUrl: './employee-form.html',
})
export class EmployeeForm {
  emp = {
    Name: "",
    email: "",
    Department: "",
    Designation: "",
    Status: "Active" as 'Active' | 'Inactive'
  }
  svc = inject(EmployeeService)
  private router = inject(Router)
  private route = inject(ActivatedRoute)

  addingEmployees() {
    var newEmployee: Employee = {
      ID: 0,
      Name : this.emp.Name,
      email : this.emp.email,
      Department : this.emp.Department,
      Designation : this.emp.Designation,
      Status : this.emp.Status
    };
    this.svc.add(newEmployee);
    this.emp = { Name: "", email: "", Department: "", Designation: "", Status: "Active" };
    this.router.navigate(['/employees']);                              
  }

  cancel() {
    this.router.navigate(['../employees'], { relativeTo: this.route });
  }
}
