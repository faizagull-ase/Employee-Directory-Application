import { Component } from '@angular/core';
import { EMPLOYEES } from '../data/employee-data';
import { NgFor , NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [NgFor , NgClass , FormsModule],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  searchText = ""
  selectedDept = ""
  employees=EMPLOYEES

  get filteredEmployees() {
    return this.employees.filter(e =>
      e.Name.includes(this.searchText) &&
      (this.selectedDept === "" || e.Department === this.selectedDept)
    );
  }
}
