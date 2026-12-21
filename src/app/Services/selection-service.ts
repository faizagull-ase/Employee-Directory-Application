import { Injectable } from '@angular/core';
import { BehaviorSubject , Subject } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({providedIn:'root'})
export class SelectionService {
    private selectedSubject = new BehaviorSubject<Employee|null>(null);
    private toastSubject = new Subject<string>();
    selected$ = this.selectedSubject.asObservable();
    toast$ = this.toastSubject.asObservable();

    select(emp: Employee | null) {
        this.selectedSubject.next(emp);
    }
    showToast(msg:string){
        this.toastSubject.next(msg);
    }
}
