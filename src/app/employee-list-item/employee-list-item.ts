import { Component, EventEmitter, output, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Input , Output } from '@angular/core';
import { NgClass} from '@angular/common';
import { OnChanges,OnInit,OnDestroy,SimpleChanges } from '@angular/core';

@Component({
  imports: [NgClass],
  selector: 'app-employee-list-item',
  styleUrl: './employee-list-item.css',
  templateUrl: './employee-list-item.html',
  encapsulation:ViewEncapsulation.ShadowDom
})
export class EmployeeListItem implements OnChanges, OnInit ,OnDestroy {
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
  ngOnChanges(changes:SimpleChanges){
    console.log(`[OnChanges] : ${this.employee.Name}`,changes)
  }
  ngOnInit(){
    console.log(`[Oninit] : ${this.employee.Name}`)
  }
  ngOnDestroy(): void {
    console.log(`[Ondestroy]: ${this.employee.Name}`)
  }
}
