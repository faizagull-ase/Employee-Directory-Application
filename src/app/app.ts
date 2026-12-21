import { Component, inject } from '@angular/core';
import { EmployeeService } from './Services/employee-service';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Header } from './header/header';
import { Toast } from './toast/toast';
import { ViewEncapsulation } from '@angular/core';
import { NgIf } from '@angular/common';
@Component({
  imports: [Header, RouterOutlet, RouterLink, RouterLinkActive,NgIf,Toast],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  encapsulation:ViewEncapsulation.ShadowDom
})
export class App {
 
  protected svc = inject(EmployeeService)
  BtnCount:number = 0
}
