import { Component, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee.model';
import { Output } from '@angular/core';
@Component({
  imports: [FormsModule],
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
  @Output() saved = new EventEmitter<Employee>()

  addingEmployees() {
    var newEmployee: Employee = {
      ID: 0,
      Name : this.emp.Name,
      email : this.emp.email,
      Department : this.emp.Department,
      Designation : this.emp.Designation,
      Status : this.emp.Status
    };
    this.saved.emit(newEmployee);
    this.emp = { Name: "", email: "", Department: "", Designation: "", Status: "Active" };
  }
}
