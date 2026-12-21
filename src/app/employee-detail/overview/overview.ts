import { Component, inject, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Employee } from '../../models/employee.model';

@Component({
  imports: [NgIf, RouterLink],
  selector: 'app-overview',
  styleUrl: './overview.css',
  templateUrl: './overview.html',
})
export class Overview implements OnInit {
  private route = inject(ActivatedRoute)
  employee?: Employee

  ngOnInit() {
    this.route.parent?.data.subscribe(data => {
      this.employee = data['employee']
    })
  }
}
