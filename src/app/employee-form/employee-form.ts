import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EMPLOYEES } from '../data/employee-data';
import { Employee } from '../models/employee.model';

@Component({
  imports: [FormsModule],
  selector: 'app-employee-form',
  styleUrl: './employee-form.css',
  templateUrl: './employee-form.html',
})
export class EmployeeForm {
  employees = EMPLOYEES
  emp = {
    Name: "",
    email: "",
    Department: "",
    Designation: "",
    Status: "Active" as 'Active' | 'Inactive'
  }

  addingEmployees() {
    var newEmployee: Employee = {
      ID: this.employees.length + 1,
      Name : this.emp.Name,
      email : this.emp.email,
      Department : this.emp.Department,
      Designation : this.emp.Designation,
      Status : this.emp.Status
    };
    this.employees.push(newEmployee);
    this.emp = { Name: "", email: "", Department: "", Designation: "", Status: "Active" };
  }
}
