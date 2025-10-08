import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directive',
  imports: [NgIf,FormsModule],
  templateUrl: './directive.component.html',
  styleUrl: './directive.component.css'
})
export class DirectiveComponent {

  pw:string="";
  cpw:string="";
  isshow:boolean=false;

  show(){
     this.isshow=true;
  }
  hide(){
     this.isshow=false;
  }

}
