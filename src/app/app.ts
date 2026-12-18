import { Component, inject } from '@angular/core';
import { EmployeeService } from './Services/employee-service';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Header } from './header/header';
import { ViewEncapsulation } from '@angular/core';
import { Employee } from './models/employee.model';
import { NgIf } from '@angular/common';
@Component({
  imports: [Header, RouterOutlet, RouterLink, RouterLinkActive,NgIf],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  encapsulation:ViewEncapsulation.ShadowDom
})
export class App {
 
  protected svc = inject(EmployeeService)
  BtnCount:number = 0
  employees:Employee[]=[]
   constructor(){
    this.employees = this.svc.getAll();
    this.employees.length = this.BtnCount;
  }
 
}
