import { Component, inject, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../Services/employee-service';

@Component({
  imports: [NgIf, RouterLink],
  selector: 'app-overview',
  styleUrl: './overview.css',
  templateUrl: './overview.html',
})
export class Overview implements OnInit {
  private route = inject(ActivatedRoute)
  private svc = inject(EmployeeService)
  employee?: Employee

  ngOnInit() {
    this.route.parent?.paramMap.subscribe(params => {
      this.employee = this.svc.getByID(Number(params.get('id')))
    })
  }
}
