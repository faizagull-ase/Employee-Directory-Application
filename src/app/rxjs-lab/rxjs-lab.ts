import { ChangeDetectorRef, Component, OnInit, OnDestroy, inject } from '@angular/core';
import { catchError, filter, from, interval, map, mergeMap, Observable, of, Subscription, tap } from 'rxjs';
import { NgFor } from '@angular/common';
import { EmployeeService } from '../Services/employee-service';
@Component({
  imports: [NgFor],
  selector: 'app-rxjs-lab',
  styleUrl: './rxjs-lab.css',
  templateUrl: './rxjs-lab.html',
})
export class RxjsLab implements OnInit, OnDestroy {
  values: number[] = [];
  errorMsg: string = '';
  completed: boolean = false;
  counter!: Subscription;
  count: number = 0;
  svc = inject(EmployeeService)
  private cdr = inject(ChangeDetectorRef)
  displayNames: string[] = [];

  values3: number[] = [];
  errorMsg3 = '';
  completed3 = false;

  numbers = new Observable<number>(
    subscriber => {
      for (let i = 1; i <= 5; i++) {
        subscriber.next(i)
      }
      subscriber.complete();
    }
  );
  numbers2 = new Observable<number>(
    subscriber => {
      subscriber.next(1);
      subscriber.next(2);
      subscriber.next(3);
      subscriber.error(new Error("Error occured"));
    }
  );

  ngOnInit() {
    this.numbers.subscribe({
      next: value => this.values.push(value),
      complete: () => this.completed = true,
      error: e => this.errorMsg = String(e)
    }
    );


    this.counter = interval(1000).subscribe(s => {
      this.count = s + 1;
      console.log('tick', this.count);
    });
    this.numbers2.pipe(
      catchError(err => {
        this.errorMsg3 = err.message;
        return of(-900);
      })
    ).subscribe({
      next: v => this.values3.push(v),
      complete: () => { this.completed3 = true; console.log("Observable 3 has been completed") }
    });

    this.svc.getAll().pipe(
      mergeMap(list => from(list)),
      tap(e => console.log("source:", e.Name, e.Status)),

      filter(e => e.Status === "Active"),
      tap(e => console.log("after filter:", e.Name)),
      map(e=>`${e.Name}`),
      tap(n => console.log("after map:", n))

    ).subscribe(n => { this.displayNames.push(n); this.cdr.markForCheck() });
  }
  ngOnDestroy() {
    this.counter?.unsubscribe();
  }
}
