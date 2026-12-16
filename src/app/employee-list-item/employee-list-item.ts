import { Component, EventEmitter, output, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Input , Output } from '@angular/core';
import { NgClass} from '@angular/common';

@Component({
  imports: [NgClass],
  selector: 'app-employee-list-item',
  styleUrl: './employee-list-item.css',
  templateUrl: './employee-list-item.html',
  encapsulation:ViewEncapsulation.ShadowDom
})
export class EmployeeListItem {
  @Input({required:true, alias:'empData'}) employee!:Employee
  @Output() deleted = new EventEmitter<number>()
  @Output('StatusChange') toggled = new EventEmitter<number>()
  highlighted = false

  constructor(private cdr: ChangeDetectorRef) {}

  highlight() {
    this.highlighted = true
    this.cdr.markForCheck()
    setTimeout(() => {
      this.highlighted = false
      this.cdr.markForCheck()
    }, 1500)
  }
  deleteEmployee(){
     this.deleted.emit(this.employee.ID)
  }
 ToggleStatus(){
    this.toggled.emit(this.employee.ID)
 }
}
