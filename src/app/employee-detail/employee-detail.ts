import { Component, inject, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Employee } from '../models/employee.model';
@Component({
  imports: [NgIf, RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-employee-detail',
  styleUrl: './employee-detail.css',
  templateUrl: './employee-detail.html',
})
export class EmployeeDetail implements OnInit {
  private route = inject(ActivatedRoute)
  employee?: Employee | undefined

  // ngOnInit() {
  //   const id = Number(this.route.snapshot.paramMap.get('id'))
  //   this.employee = this.svc.getByID(id)
  // }

  ngOnInit() {
    this.route.data.subscribe(data => {
      this.employee = data['employee']
    })
  }

}
