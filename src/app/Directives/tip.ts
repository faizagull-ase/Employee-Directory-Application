import { Directive, ElementRef, HostListener, Input, OnDestroy, Renderer2 } from '@angular/core';
@Directive({
  selector: '[appTip]',
})
export class Tip implements OnDestroy {
  @Input() tipText = ''
  private tip : HTMLElement | null = null
  constructor(private el:ElementRef,private ren:Renderer2){}

  @HostListener('mouseenter')
  OnMouseEnter(){
    this.tip = this.ren.createElement('span');
    const text = this.ren.createText(this.tipText)
    this.ren.appendChild(this.tip,text);
    this.ren.setStyle(this.tip,'background','white');
    this.ren.setStyle(this.tip,'color','black');
    this.ren.setStyle(this.tip,'font-size','12px');
    this.ren.setStyle(this.tip,'line-height','1');
    this.ren.setStyle(this.tip,'padding','2px 6px');                 
    this.ren.setStyle(this.tip,'position','absolute');
    this.ren.setStyle(this.tip,'bottom','100%');                          
    this.ren.setStyle(this.el.nativeElement,'position','relative');  
    this.ren.appendChild(this.el.nativeElement,this.tip);
  }

  @HostListener('mouseleave')
  OnMouseLeave(){
    if (!this.tip) return;
    this.ren.removeChild(this.el.nativeElement,this.tip)
    this.tip = null
  }
  ngOnDestroy(){
    this.OnMouseLeave()
  }
}
