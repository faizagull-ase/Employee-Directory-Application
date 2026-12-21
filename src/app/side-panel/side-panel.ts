import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { SelectionService } from '../Services/selection-service';
import { Subscription } from 'rxjs';
import { Employee } from '../models/employee.model';

@Component({
  imports: [NgIf],
  selector: 'app-side-panel',
  styleUrl: './side-panel.css',
  templateUrl: './side-panel.html',
})
export class SidePanel implements OnInit, OnDestroy {
  private sub?: Subscription
  employee: Employee | null = null;
  private selection = inject(SelectionService)

  ngOnInit() {
    this.sub = this.selection.selected$.subscribe(e => this.employee = e);
  }
  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
