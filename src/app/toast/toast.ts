import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { Subscription } from 'rxjs';
import { SelectionService } from '../Services/selection-service';

@Component({
  imports: [NgIf],
  selector: 'app-toast',
  styleUrl: './toast.css',
  templateUrl: './toast.html',
})
export class Toast implements OnInit, OnDestroy {
  private selection = inject(SelectionService)
  private cdr = inject(ChangeDetectorRef)
  message = ''
  private sub?: Subscription
  private timer?: ReturnType<typeof setTimeout>

  ngOnInit() {
    // plain Subject: only toasts sent while this is subscribed are shown, nothing is replayed
    this.sub = this.selection.toast$.subscribe(msg => {
      this.message = msg
      this.cdr.markForCheck()          // tell Angular to redraw (the app runs without zone.js)
      clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.message = ''
        this.cdr.markForCheck()
      }, 3000)
    })
  }
  ngOnDestroy() {
    this.sub?.unsubscribe()
    clearTimeout(this.timer)
  }
}
