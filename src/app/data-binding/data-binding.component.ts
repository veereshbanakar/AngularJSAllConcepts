import { Component } from '@angular/core';
import { FormsModule} from '@angular/forms';
import { SharedDataService } from '../shared-data.service';
@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {
  dummydata:any;
  eligibility:boolean;
  constructor(private _shared:SharedDataService){
     this.dummydata=this._shared.userdata;
     this.eligibility=this._shared.isEligibleForSubscription();
  }

  name:String="angulor";
  version:number=19;
  image:String="https://imgs.search.brave.com/7y_GAJu3K5P4rGTyBp35IZUD1-3vtgqRx3aBXCCi4zQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y3JlYXRlLnZpc3Rh/LmNvbS9hcGkvbWVk/aWEvc21hbGwvNDk4/NDQzODgwL3N0b2Nr/LXBob3RvLXZpZXct/dG9wLWVudHJhbmNl/LWdhdGUtZm9ydC1y/YWluLXRpa29uYS1m/b3J0LXB1bmUtbWFo/YXJhc2h0cmE";

  random="";
 onSave(){
   alert("on save function called successfully..")
 }

 onChange(){
   alert("country has changed");
 }

}
