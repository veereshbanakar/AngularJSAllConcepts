import { ChangeDetectionStrategy, Component, effect } from '@angular/core';
import { signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.css',
   changeDetection:ChangeDetectionStrategy.OnPush
})
export class SignalsComponent {

  counter=signal(0);
 constructor(){
  this.counter.set(5);
  // setTimeout(() => {
  //   this.counter.set(30);
  //   console.log(this.counter);
    
  //  }, 1000);
  
  
  
 }

 onClick(){
   this.counter.update(initialVAlue=> initialVAlue+1);
   
 }

 



}
