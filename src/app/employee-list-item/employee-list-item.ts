import { Component } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Input } from '@angular/core';
import { NgFor , NgIf , NgClass} from '@angular/common';
@Component({
  imports: [NgFor,NgIf,NgClass],
  selector: 'app-employee-list-item',
  styleUrl: './employee-list-item.css',
  templateUrl: './employee-list-item.html',
})
export class EmployeeListItem {
  @Input({required:true}) employee!:Employee 
}
