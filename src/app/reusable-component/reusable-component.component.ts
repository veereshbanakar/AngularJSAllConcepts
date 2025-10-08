import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-reusable-component',
  imports: [],
  templateUrl: './reusable-component.component.html',
  styleUrl: './reusable-component.component.css'
})
export class ReusableComponentComponent {

  @Input() childproperty:string="well to learning "
}
