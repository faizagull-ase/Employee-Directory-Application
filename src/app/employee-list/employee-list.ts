import { Component, ChangeDetectionStrategy, ChangeDetectorRef, ViewChild, ElementRef, AfterViewInit, OnInit, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../Services/employee-service';
import { NgFor, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee.model';
import { EmployeeListItem } from '../employee-list-item/employee-list-item';
import { Panel } from '../panel/panel';
import { SidePanel } from '../side-panel/side-panel';
import { delay, of, Subject, Subscription, switchMap, tap } from 'rxjs';
import { SelectionService } from '../Services/selection-service';
@Component({
  imports: [NgFor, NgIf, FormsModule, EmployeeListItem, Panel, SidePanel
  ],
  changeDetection: ChangeDetectionStrategy.Default,
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('searchBox') searchBox!: ElementRef<HTMLInputElement>
  @ViewChild(EmployeeListItem) firstCard?: EmployeeListItem
  title = ""
  searchText = ""
  selectedDept = ""
  selectedStatus = ""
  showList = true
  showPanel = false
  search = new Subject<string>();
  employees: Employee[] = []     
  results: Employee[] = [];   
  searchSub?: Subscription;
  protected svc = inject(EmployeeService)
  private route = inject(ActivatedRoute)
  private router = inject(Router)
  private selection = inject(SelectionService)
  private cdr = inject(ChangeDetectorRef)

  get filteredEmployees(): Employee[] {
    return this.results.filter(e =>
      this.selectedDept === "" || e.Department === this.selectedDept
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

    this.searchSub = this.search.pipe(
      tap(t => console.log('request started:', t)),
      switchMap(term =>
        of(this.employees.filter(e =>
          e.Name.toLowerCase().startsWith(term.toLowerCase())
        )).pipe(
          delay(500),
          tap(() => console.log('request finished:', term))
        )
      )
    ).subscribe(list => {
      this.results = list
      this.cdr.markForCheck()   
    });

    this.load()
  }

  load() {
    this.svc.getAll(this.selectedDept || undefined).subscribe(list => {
      this.employees = list
      this.results = list
      if (this.searchText) {
        this.search.next(this.searchText)
      }
      this.cdr.markForCheck()
    })
  }

  ngOnDestroy() {
    this.searchSub?.unsubscribe()
  }

  ngAfterViewInit() {
    this.searchBox.nativeElement.focus()
  }

  onSearch(value: string) {
    this.searchText = value
    this.search.next(value)
    this.updateFilter()
  }

  onDept(value: string) {
    this.selectedDept = value
    this.updateFilter()
    this.load() 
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
  deleteEmployee(id:number){
    const wasSelected = this.employees.find(e => e.ID === id)?.selected
    this.svc.delete(id).subscribe(() => {
      this.employees = this.employees.filter(e => e.ID !== id)
      this.selection.showToast('Employee deleted')
      if (wasSelected) {
        this.selection.select(null)
        this.showPanel = false
      }
      this.search.next(this.searchText)
      this.cdr.markForCheck()
    })
  }
  onSelect(emp: Employee, value: boolean) {
    this.employees.forEach(e => e.selected = false)
    emp.selected = value
    this.selection.select(value ? emp : null);
    this.showPanel = value   // the side panel opens when a card is selected
  }
  get selectedName() {
    return this.employees.find(e => e.selected)?.Name
  }
  changeStatus(id:number){
    this.svc.toggleStatus(id)
    this.search.next(this.searchText)
  }
}
