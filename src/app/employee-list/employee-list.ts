import { Component, ChangeDetectionStrategy } from '@angular/core';
import { EMPLOYEES } from '../data/employee-data';
import { NgFor, NgClass, NgIf, NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee.model';
import { EmployeeListItem } from '../employee-list-item/employee-list-item';
import { EmployeeForm } from '../employee-form/employee-form';

@Component({
  imports: [NgFor, NgClass, NgIf, NgStyle, FormsModule, EmployeeListItem , EmployeeForm],
  changeDetection: ChangeDetectionStrategy.Default,
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  searchText = ""
  selectedDept = ""
  selectedStatus = ""
  employees: Employee[] = [...EMPLOYEES]
  filteredEmployee: Employee[] = [...this.employees]

  filteredEmployees() {
    this.filteredEmployee = this.employees.filter(e =>
      e.Name.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedDept === "" || e.Department === this.selectedDept)
    );
  }
  addEmployee(emp: Employee) {
    const nextId = this.employees.length
      ? Math.max(...this.employees.map(e => e.ID)) + 1
      : 1
    this.employees = [...this.employees, { ...emp, ID: nextId }];
    this.filteredEmployees();
  }
}
