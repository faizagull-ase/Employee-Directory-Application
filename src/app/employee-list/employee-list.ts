import { Component, ChangeDetectionStrategy, ViewChild, ElementRef, AfterViewInit, OnInit, SimpleChanges, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../Services/employee-service';
import { NgFor, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee.model';
import { EmployeeListItem } from '../employee-list-item/employee-list-item';
import { Panel } from '../panel/panel';

@Component({
  imports: [NgFor, NgIf, FormsModule, EmployeeListItem , Panel 
  ],
  changeDetection: ChangeDetectionStrategy.Default,
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit, AfterViewInit{
  @ViewChild('searchBox') searchBox!: ElementRef<HTMLInputElement>
  @ViewChild(EmployeeListItem) firstCard?: EmployeeListItem
  title = ""
  searchText = ""
  selectedDept = ""
  selectedStatus = ""
  ShowList = true
  protected svc = inject(EmployeeService)
  private route = inject(ActivatedRoute)
  private router = inject(Router)

  get employees(): Employee[] {
    return this.svc.getAll()
  }
  get filteredEmployee(): Employee[] {
    return this.employees.filter(e =>
      e.Name.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedDept === "" || e.Department === this.selectedDept)
    );
  }


  ngOnInit() {
    this.route.data.subscribe(data => {
      this.title = data['title']
    })
    this.route.queryParamMap.subscribe(params => {
      this.searchText = params.get('q') ?? ''
      this.selectedDept = params.get('dept') ?? ''
    })
  }

  ngAfterViewInit() {
    this.searchBox.nativeElement.focus()
  }

  onSearch(value: string) {
    this.searchText = value
    this.updateFilter()
  }

  onDept(value: string) {
    this.selectedDept = value
    this.updateFilter()
  }

  clearSearch() {
    this.onSearch('')
    this.searchBox.nativeElement.focus()
  }

  private updateFilter() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: this.searchText || null, dept: this.selectedDept || null }
    })
  }
  highlightFirst() {
    this.firstCard?.highlight()
  }
  deleteEmployees(id:number){
    this.svc.delete(id)
  }
  onSelect(emp: Employee, value: boolean) {
    this.employees.forEach(e => e.selected = false)
    emp.selected = value
  }
  get selectedName() {
    return this.employees.find(e => e.selected)?.Name
  }
  StatusChanging(id:number){
    this.svc.toggleStatus(id)
  }
}
