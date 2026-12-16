import { Component, EventEmitter, output } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Input , Output } from '@angular/core';
import { NgClass} from '@angular/common';
@Component({
  imports: [NgClass],
  selector: 'app-employee-list-item',
  styleUrl: './employee-list-item.css',
  templateUrl: './employee-list-item.html',
})
export class EmployeeListItem {
  @Input({required:true, alias:'empData'}) employee!:Employee
  @Output() deleted = new EventEmitter<number>()
  @Output('StatusChange') toggled = new EventEmitter<number>()
  deleteEmployee(){  
     this.deleted.emit(this.employee.ID)
  }
 ToggleStatus(){
    this.toggled.emit(this.employee.ID)
 }
}
