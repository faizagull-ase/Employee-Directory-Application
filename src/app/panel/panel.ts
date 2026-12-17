import { Component, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-panel',
  styleUrl: './panel.css',
  templateUrl: './panel.html',
})
export class Panel implements DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked {
  // TEMPORARY logs: remove ngDoCheck, ngAfterContentChecked and ngAfterViewChecked once the order is recorded
  ngDoCheck() {
    console.log('[Panel] DoCheck')
  }
  ngAfterContentInit() {
    console.log('[Panel] AfterContentInit')
  }
  ngAfterContentChecked() {
    console.log('[Panel] AfterContentChecked')
  }
  ngAfterViewInit() {
    console.log('[Panel] AfterViewInit')
  }
  ngAfterViewChecked() {
    console.log('[Panel] AfterViewChecked')
  }
}
