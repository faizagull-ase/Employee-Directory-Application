import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { EmployeeList } from './employee-list/employee-list';
import { ViewEncapsulation } from '@angular/core';
@Component({
  imports: [Header,EmployeeList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  encapsulation:ViewEncapsulation.ShadowDom
})
export class App {

}
