import { Component, ChangeDetectionStrategy } from '@angular/core';
import { EMPLOYEES } from '../data/employee-data';
import { NgFor , NgClass , NgIf , NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee.model';

@Component({
  imports: [NgFor , NgClass , NgIf , NgStyle , FormsModule],
  changeDetection: ChangeDetectionStrategy.Default,
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  searchText = ""
  selectedDept = ""
  selectedStatus = ""
  employees=EMPLOYEES

  filteredEmployees() {
    console.log(this.filteredEmployees)
    return this.employees.filter(e =>
      e.Name.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedDept === "" || e.Department === this.selectedDept) 
    );
  }
  removeEmployee(emp:Employee){
    const index = this.employees.indexOf(emp);
    this.employees.splice(index,1);
  }
}
