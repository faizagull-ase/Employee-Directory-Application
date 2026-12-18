import { Component, ChangeDetectionStrategy, ViewChild, ElementRef, AfterViewInit, SimpleChanges } from '@angular/core';
import { EMPLOYEES } from '../data/employee-data';
import { NgFor, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee.model';
import { EmployeeListItem } from '../employee-list-item/employee-list-item';
import { EmployeeForm } from '../employee-form/employee-form';
import { Panel } from '../panel/panel';
import { Unless } from '../Directives/unless';
@Component({
  imports: [NgFor, NgIf, FormsModule, EmployeeListItem , EmployeeForm,Panel,Unless
  ],
  changeDetection: ChangeDetectionStrategy.Default,
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements AfterViewInit{
  @ViewChild('searchBox') searchBox!: ElementRef<HTMLInputElement>
  @ViewChild(EmployeeListItem) firstCard?: EmployeeListItem
  searchText = ""
  selectedDept = ""
  selectedStatus = ""
  ShowList = true
  employees: Employee[] = [...EMPLOYEES]
  filteredEmployee: Employee[] = [...this.employees]
  locked = true;


  ngAfterViewInit() {
    this.searchBox.nativeElement.focus()
  }
  highlightFirst() {
    this.firstCard?.highlight()
  }
  filteredEmployees() {
    this.filteredEmployee = this.employees.filter(e =>
      e.Name.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedDept === "" || e.Department === this.selectedDept)
    );
  }
  addEmployee(emp: Employee) {
    const nextId = this.employees.length+1
    this.employees = [...this.employees, { ...emp, ID: nextId }];
    this.filteredEmployees();
  }
  deleteEmployees(id:number){
    this.employees = this.employees.filter(e=>e.ID !== id);
    this.filteredEmployees();
  }
  onSelect(emp: Employee, value: boolean) {
    this.employees.forEach(e => e.selected = false)
    emp.selected = value
  }
  get selectedName() {
    return this.employees.find(e => e.selected)?.Name
  }
  StatusChanging(id:number){
    this.employees = this.employees.map(e => e.ID === id ? {...e, Status: e.Status === 'Active' ? 'Inactive' : 'Active'} : e)
    this.filteredEmployees();
  }
}
