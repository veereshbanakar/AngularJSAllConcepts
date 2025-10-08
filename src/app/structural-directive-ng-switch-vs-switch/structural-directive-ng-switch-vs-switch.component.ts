import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SelectControlValueAccessor } from '@angular/forms';
import { PRIMARY_OUTLET } from '@angular/router';

@Component({
  selector: 'app-structural-directive-ng-switch-vs-switch',
  imports: [CommonModule],
  templateUrl: './structural-directive-ng-switch-vs-switch.component.html',
  styleUrl: './structural-directive-ng-switch-vs-switch.component.css'
})
export class StructuralDirectiveNgSwitchVsSwitchComponent {
grade:number=0;

set(x:number){
  this.grade=x;
   
}

}
