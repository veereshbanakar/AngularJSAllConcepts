import { subscribe } from 'diagnostics_channel';
import { CommonModule } from '@angular/common';
import { SharedDataService } from './../shared-data.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{

    dummydata:any;
    eligibility:boolean ;
    apidata:any;
  constructor(private _shared:SharedDataService){
     this.dummydata=this._shared.userdata;
      this.eligibility=this._shared.isEligibleForSubscription();
  }
  ngOnInit(): void {
    this.getData(); 
  }

  getData(){
     this._shared.getuserdata().subscribe(res=>{
        this.apidata=res;
     }

     )
  }

  // userdata={
  //    id:1,
  //    name:"jhon",
  //    email:"jhon@gmail.com",
  // }
}
