import { Component, EventEmitter, output, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Input , Output } from '@angular/core';
import { NgClass, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { OnChanges,OnInit,OnDestroy,SimpleChanges } from '@angular/core';
import { DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked } from '@angular/core';
import { AppHighlight } from '../Directives/app-highlight';
import { Tip } from '../Directives/tip';
import { RouterLink } from '@angular/router';

@Component({
  imports: [NgClass,NgSwitch,NgSwitchCase,NgSwitchDefault,AppHighlight,Tip,RouterLink],
  selector: 'app-employee-list-item',
  styleUrl: './employee-list-item.css',
  templateUrl: './employee-list-item.html',
  encapsulation:ViewEncapsulation.None
})
export class EmployeeListItem implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input({required:true, alias:'empData'}) employee!:Employee
  @Input() selected?: boolean
  @Output() selectedChange = new EventEmitter<boolean>()
  @Output() deleted = new EventEmitter<number>()
  @Output('StatusChange') toggled = new EventEmitter<number>()
  highlighted = false
  HoveredColor:string = 'pink'

  constructor(private cdr: ChangeDetectorRef) {}

  highlight() {
    this.highlighted = true
    this.cdr.markForCheck()
    setTimeout(() => {
      this.highlighted = false
      this.cdr.markForCheck()
    }, 1500)
  }
  toggleSelect(){
    this.selectedChange.emit(!this.selected)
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
  ngDoCheck(){
    console.log(`[DoCheck] : ${this.employee.Name}`)
  }
  ngAfterContentInit(){
    console.log(`[AfterContentInit] : ${this.employee.Name}`)
  }
  ngAfterContentChecked(){
    console.log(`[AfterContentChecked] : ${this.employee.Name}`)
  }
  ngAfterViewInit(){
    console.log(`[AfterViewInit] : ${this.employee.Name}`)
  }
  ngAfterViewChecked(){
    console.log(`[AfterViewChecked] : ${this.employee.Name}`)
  }
  ngOnDestroy(): void {
    console.log(`[Ondestroy]: ${this.employee.Name}`)
  }
}
