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
  }
  ngAfterContentInit() {
  }
  ngAfterContentChecked() {
  }
  ngAfterViewInit() {
  }
  ngAfterViewChecked() {
  }
}
