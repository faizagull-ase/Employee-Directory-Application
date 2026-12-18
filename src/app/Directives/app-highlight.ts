import { Directive, ElementRef, HostBinding, HostListener } from '@angular/core';
import { Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class AppHighlight {

  @Input() appHighlight='lightblue';
  @HostBinding('style.backgroundColor')
  bg = ''

  @HostListener('mouseenter')
  ChangeBackground(){
    this.bg = this.appHighlight
  }
  @HostListener('mouseleave')
  ChangeBackgroundToDefault(){
    this.bg = ''
  }

}
