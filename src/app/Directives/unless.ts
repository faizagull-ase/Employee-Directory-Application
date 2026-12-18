import { Directive, OnChanges } from '@angular/core';
import { TemplateRef,ViewContainerRef , Input } from '@angular/core';
@Directive({
  selector: '[appUnless]',
})
export class Unless implements OnChanges {
  @Input() appUnless = false;
  constructor( private tr:TemplateRef<unknown>,private vcr:ViewContainerRef)
{}
  ngOnChanges(){
    if(!this.appUnless){
      this.vcr.createEmbeddedView(this.tr)
    }
    else {
    this.vcr.clear();
    }
  }
}
